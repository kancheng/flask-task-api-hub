import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Category, Task } from '../models';
import { CategoryService } from '../services/category.service';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css',
})
export class TaskListComponent implements OnInit {
  private readonly tasksApi = inject(TaskService);
  private readonly categoriesApi = inject(CategoryService);

  tasks: Task[] = [];
  categories: Category[] = [];
  filterStatus = '';
  filterPriority = '';
  filterCategoryId = '';
  error = '';
  msg = '';

  readonly labels: Record<string, string> = {
    low: '低',
    medium: '中',
    high: '高',
    pending: '待處理',
    in_progress: '進行中',
    completed: '已完成',
  };

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.error = '';
    forkJoin({
      tasks: this.tasksApi.list({
        status: this.filterStatus || undefined,
        priority: this.filterPriority || undefined,
        category_id: this.filterCategoryId || undefined,
      }),
      categories: this.categoriesApi.list(),
    }).subscribe({
      next: ({ tasks, categories }) => {
        this.tasks = tasks;
        this.categories = categories;
      },
      error: (e: Error) => {
        this.error = e.message || String(e);
      },
    });
  }

  remove(id: number): void {
    if (!confirm('確定刪除此任務？')) return;
    this.msg = '';
    this.error = '';
    this.tasksApi.delete(id).subscribe({
      next: () => {
        this.msg = '已刪除';
        this.load();
      },
      error: (e: Error) => {
        this.error = e.message || String(e);
      },
    });
  }
}
