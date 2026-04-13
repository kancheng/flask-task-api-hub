import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, Task, TaskStats } from '../models';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBase}/tasks`;

  private unwrap<T>(obs: Observable<ApiResponse<T>>): Observable<T> {
    return obs.pipe(
      map((r) => {
        if (r.success === false || r.data === undefined) {
          throw new Error(r.message || 'Request failed');
        }
        return r.data;
      })
    );
  }

  stats(): Observable<TaskStats> {
    return this.unwrap(this.http.get<ApiResponse<TaskStats>>(`${this.base}/stats`));
  }

  list(filters: {
    status?: string;
    priority?: string;
    category_id?: string;
  }): Observable<Task[]> {
    let params = new HttpParams();
    if (filters.status) params = params.set('status', filters.status);
    if (filters.priority) params = params.set('priority', filters.priority);
    if (filters.category_id) params = params.set('category_id', filters.category_id);
    return this.unwrap(
      this.http.get<ApiResponse<Task[]>>(this.base, { params })
    );
  }

  get(id: number | string): Observable<Task> {
    return this.unwrap(this.http.get<ApiResponse<Task>>(`${this.base}/${id}`));
  }

  create(body: Record<string, unknown>): Observable<Task> {
    return this.unwrap(
      this.http.post<ApiResponse<Task>>(this.base, body)
    );
  }

  update(id: number | string, body: Record<string, unknown>): Observable<Task> {
    return this.unwrap(
      this.http.put<ApiResponse<Task>>(`${this.base}/${id}`, body)
    );
  }

  delete(id: number | string): Observable<void> {
    return this.http
      .delete<ApiResponse<unknown>>(`${this.base}/${id}`)
      .pipe(
        map((r) => {
          if (r.success === false) {
            throw new Error(r.message || 'Request failed');
          }
        })
      );
  }
}
