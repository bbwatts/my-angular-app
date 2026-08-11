import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, throwError } from 'rxjs';

export interface SavedItem {
  id: string;
  itemId?: string;
  itemName: string;
  userEmail: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class BackendService {
  private readonly apiBase = 'http://localhost:3333/api';

  constructor(private http: HttpClient) {}

  getSavedItems(userEmail: string) {
    const params = new HttpParams().set('userEmail', userEmail);
    return this.http
      .get<SavedItem[]>(`${this.apiBase}/saved-items`, { params })
      .pipe(catchError(this.handleError));
  }

  saveFavorite(item: { itemId?: string; itemName: string; userEmail: string }) {
    return this.http
      .post<SavedItem>(`${this.apiBase}/saved-items`, item)
      .pipe(catchError(this.handleError));
  }

  getUser(email: string) {
    return this.http
      .get<{
        id: string;
        name: string;
        email: string;
        createdAt: string;
      }>(`${this.apiBase}/users/${encodeURIComponent(email)}`)
      .pipe(catchError(this.handleError));
  }

  createUser(payload: { name: string; email: string }) {
    return this.http
      .post<{
        id: string;
        name: string;
        email: string;
        createdAt: string;
      }>(`${this.apiBase}/users`, payload)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    const message = error.error?.message || error.statusText || 'Backend connection failed';
    return throwError(() => new Error(message));
  }
}
