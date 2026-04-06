import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {ProfileName, ApiResponse} from '../model/cv.model';

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private apiUrl = 'http://localhost:3000/api/name';

  constructor(private http: HttpClient) {}

  // GET: отримати ім'я та прізвище
  getName(): Observable<ProfileName> {
    return this.http.get<ApiResponse<ProfileName>>(this.apiUrl).pipe(
      map(res => res.data),
      catchError(this.handleError)
    );
  }

  // POST: зберегти ім'я та прізвище
  saveName(data: ProfileName): Observable<ProfileName> {
    return this.http.post<ApiResponse<ProfileName>>(this.apiUrl, data).pipe(
      map(res => res.data),
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'Невідома помилка';
    if (error.status === 0) {
      message = '❌ Сервер недоступний. Запустіть: cd server && node server.js';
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
