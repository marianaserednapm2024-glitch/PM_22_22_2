const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

if (!fs.existsSync(DATA_FILE)) {
  const initial = {
    users: [],
    cvData: {}
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
  console.log('data.json створено');
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

function getToken(req) {
  const auth = req.headers['authorization'] || '';
  return auth.startsWith('Bearer ') ? auth.slice(7) : null;
}

function getUserByToken(token) {
  if (!token) return null;
  const data = readData();
  return data.users.find(u => u.token === token) || null;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(JSON.parse(body)); }
      catch { reject(new Error('Invalid JSON')); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  cors(res);
  const { method, url } = req;
  console.log(`[${new Date().toISOString()}] ${method} ${url}`);

  if (method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (method === 'POST' && url === '/api/register') {
    try {
      const { firstName, lastName, email, password } = await readBody(req);

      if (!firstName || !lastName || !email || !password) {
        return json(res, 400, { success: false, message: "Усі поля обов'язкові" });
      }

      const data = readData();

      if (data.users.find(u => u.email === email)) {
        return json(res, 400, { success: false, message: 'Email вже зареєстровано' });
      }

      const token = generateToken();
      const newUser = { id: Date.now().toString(), firstName, lastName, email, password, token };
      data.users.push(newUser);

      data.cvData[newUser.id] = {
        name: { firstName, lastName },
        about: '',
        contacts: { phone: '', emailContact: '', location: '', linkedin: '' }
      };

      writeData(data);
      json(res, 201, {
        success: true,
        token,
        user: { id: newUser.id, firstName, lastName, email }
      });
    } catch (e) {
      json(res, 500, { success: false, message: 'Помилка реєстрації' });
    }
    return;
  }

  if (method === 'POST' && url === '/api/login') {
    try {
      const { email, password } = await readBody(req);
      const data = readData();
      const user = data.users.find(u => u.email === email && u.password === password);

      if (!user) {
        return json(res, 401, { success: false, message: 'Невірний email або пароль' });
      }

      user.token = generateToken();
      writeData(data);

      json(res, 200, {
        success: true,
        token: user.token,
        user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email }
      });
    } catch {
      json(res, 500, { success: false, message: 'Помилка входу' });
    }
    return;
  }

  if (method === 'POST' && url === '/api/logout') {
    const token = getToken(req);
    const data = readData();
    const user = data.users.find(u => u.token === token);
    if (user) {
      user.token = null;
      writeData(data);
    }
    json(res, 200, { success: true, message: 'Вийшли з системи' });
    return;
  }

  if (method === 'GET' && url === '/api/cv') {
    const user = getUserByToken(getToken(req));
    if (!user) return json(res, 401, { success: false, message: 'Не авторизовано' });

    const data = readData();
    const cv = data.cvData[user.id] || {};
    json(res, 200, { success: true, data: cv });
    return;
  }

  if (method === 'POST' && url === '/api/cv') {
    const user = getUserByToken(getToken(req));
    if (!user) return json(res, 401, { success: false, message: 'Не авторизовано' });

    try {
      const body = await readBody(req);
      const data = readData();

      if (!data.cvData[user.id]) data.cvData[user.id] = {};

      data.cvData[user.id] = {
        ...data.cvData[user.id],
        ...body
      };

      writeData(data);
      json(res, 200, { success: true, data: data.cvData[user.id] });
    } catch {
      json(res, 500, { success: false, message: 'Помилка збереження' });
    }
    return;
  }

  if (method === 'GET' && url === '/api/name') {
    const user = getUserByToken(getToken(req));
    if (!user) return json(res, 401, { success: false, message: 'Не авторизовано' });

    const data = readData();
    json(res, 200, { success: true, data: data.cvData[user.id]?.name || {} });
    return;
  }

  if (method === 'POST' && url === '/api/name') {
    const user = getUserByToken(getToken(req));
    if (!user) return json(res, 401, { success: false, message: 'Не авторизовано' });

    try {
      const { firstName, lastName } = await readBody(req);
      if (!firstName || !lastName) {
        return json(res, 400, { success: false, message: "firstName та lastName обов'язкові" });
      }

      const data = readData();
      if (!data.cvData[user.id]) data.cvData[user.id] = {};
      data.cvData[user.id].name = { firstName, lastName };
      writeData(data);

      json(res, 200, { success: true, data: { firstName, lastName } });
    } catch {
      json(res, 500, { success: false, message: 'Помилка запису' });
    }
    return;
  }

  json(res, 404, { success: false, message: 'Маршрут не знайдено' });
});

server.listen(PORT, () => {
  console.log(`\nСервер → http://localhost:${PORT}`);
  console.log('Маршрути:');
  console.log('  POST /api/register  — реєстрація');
  console.log('  POST /api/login     — вхід');
  console.log('  POST /api/logout    — вихід');
  console.log('  GET  /api/cv        — отримати CV (токен)');
  console.log('  POST /api/cv        — оновити CV (токен)');
  console.log('  GET  /api/name      — ім\'я (legacy)');
  console.log('  POST /api/name      — оновити ім\'я (legacy)');
});
