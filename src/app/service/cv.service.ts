import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {ProfileName, ApiResponse, CvData} from '../model/cv.model';
import {AuthService} from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private api = 'http://localhost:3000/api';

  constructor(private http: HttpClient, private auth: AuthService) {}

  getCv(): Observable<CvData> {
    return this.http.get<ApiResponse<CvData>>(
      `${this.api}/cv`,
      { headers: this.auth.authHeaders() }
    ).pipe(
      map(res => res.data),
      catchError(this.handleError)
    );
  }

  updateCv(data: Partial<CvData>): Observable<CvData> {
    return this.http.post<ApiResponse<CvData>>(
      `${this.api}/cv`,
      data,
      { headers: this.auth.authHeaders() }
    ).pipe(
      map(res => res.data),
      catchError(this.handleError)
    );
  }

  // GET: отримати ім'я (legacy — зворотна сумісність)
  getName(): Observable<ProfileName> {
    return this.http.get<ApiResponse<ProfileName>>(
      `${this.api}/name`,
      { headers: this.auth.authHeaders() }
    ).pipe(
      map(res => res.data),
      catchError(this.handleError)
    );
  }

  // POST: зберегти ім'я (legacy — зворотна сумісність)
  saveName(data: ProfileName): Observable<ProfileName> {
    return this.http.post<ApiResponse<ProfileName>>(
      `${this.api}/name`,
      data,
      { headers: this.auth.authHeaders() }
    ).pipe(
      map(res => res.data),
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'Невідома помилка';
    if (error.status === 0) {
      message = '❌ Сервер недоступний. Запустіть: cd server && node server.js';
    } else if (error.status === 401) {
      message = '❌ Не авторизовано. Увійдіть в акаунт';
    } else if (error.status === 400) {
      message = `❌ Некоректні дані: ${error.error?.message || ''}`;
    } else if (error.status === 500) {
      message = `❌ Помилка сервера: ${error.error?.message || ''}`;
    } else {
      message = `❌ Помилка ${error.status}: ${error.message}`;
    }
    return throwError(() => new Error(message));
  }
}
