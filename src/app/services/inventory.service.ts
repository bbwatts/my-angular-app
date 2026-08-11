import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { InventoryObject, InventoryObjectPayload } from '../models/inventory-object';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private readonly apiBase = 'https://api.restful-api.dev/objects';

  constructor(private http: HttpClient) {}

  getObjects() {
    return this.http.get<InventoryObject[]>(this.apiBase).pipe(catchError(this.handleError));
  }

  getObject(id: string) {
    return this.http
      .get<InventoryObject>(`${this.apiBase}/${id}`)
      .pipe(catchError(this.handleError));
  }

  createObject(payload: InventoryObjectPayload) {
    return this.http
      .post<InventoryObject>(this.apiBase, payload)
      .pipe(catchError(this.handleError));
  }

  updateObject(id: string, payload: InventoryObjectPayload) {
    return this.http
      .put<InventoryObject>(`${this.apiBase}/${id}`, payload)
      .pipe(catchError(this.handleError));
  }

  patchObject(id: string, payload: Partial<InventoryObjectPayload>) {
    return this.http
      .patch<InventoryObject>(`${this.apiBase}/${id}`, payload)
      .pipe(catchError(this.handleError));
  }

  deleteObject(id: string) {
    return this.http.delete<void>(`${this.apiBase}/${id}`).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    const message = error.error?.message || error.statusText || 'Network error';
    return throwError(() => new Error(message));
  }
}
