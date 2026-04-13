import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, Category } from '../models';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBase}/categories`;

  list(): Observable<Category[]> {
    return this.http.get<ApiResponse<Category[]>>(this.base).pipe(
      map((r) => {
        if (r.success === false || r.data === undefined) {
          throw new Error(r.message || 'Request failed');
        }
        return r.data;
      })
    );
  }

  create(name: string): Observable<Category> {
    return this.http.post<ApiResponse<Category>>(this.base, { name }).pipe(
      map((r) => {
        if (r.success === false || r.data === undefined) {
          throw new Error(r.message || 'Request failed');
        }
        return r.data;
      })
    );
  }

  update(id: number, name: string): Observable<Category> {
    return this.http.put<ApiResponse<Category>>(`${this.base}/${id}`, { name }).pipe(
      map((r) => {
        if (r.success === false || r.data === undefined) {
          throw new Error(r.message || 'Request failed');
        }
        return r.data;
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<ApiResponse<unknown>>(`${this.base}/${id}`).pipe(
      map((r) => {
        if (r.success === false) {
          throw new Error(r.message || 'Request failed');
        }
      })
    );
  }
}
