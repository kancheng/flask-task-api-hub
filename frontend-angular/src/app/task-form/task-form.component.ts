import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Category } from '../models';
import { CategoryService } from '../services/category.service';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css',
})
export class TaskFormComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tasksApi = inject(TaskService);
  private readonly categoriesApi = inject(CategoryService);

  categories: Category[] = [];
  error = '';
  msg = '';
  isEdit = false;
  editId: number | null = null;

  form = {
    title: '',
    description: '',
    category_id: '',
    priority: 'medium',
    status: 'pending',
    due_date: '',
  };

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.isEdit = !!idParam;
    this.editId = idParam ? Number(idParam) : null;

    if (this.isEdit && this.editId) {
      forkJoin({
        categories: this.categoriesApi.list(),
        task: this.tasksApi.get(this.editId),
      }).subscribe({
        next: ({ categories, task }) => {
          this.categories = categories;
          this.form = {
            title: task.title || '',
            description: task.description || '',
            category_id:
              task.category_id != null ? String(task.category_id) : '',
            priority: task.priority || 'medium',
            status: task.status || 'pending',
            due_date: task.due_date || '',
          };
          this.error = '';
        },
        error: (e: Error) => {
          this.error = e.message || String(e);
        },
      });
    } else {
      this.categoriesApi.list().subscribe({
        next: (c) => {
          this.categories = c;
          this.error = '';
        },
        error: (e: Error) => {
          this.error = e.message || String(e);
        },
      });
    }
  }

  submit(): void {
    this.error = '';
    this.msg = '';
    const body: Record<string, unknown> = {
      title: this.form.title.trim(),
      description: this.form.description.trim() || null,
      category_id: this.form.category_id
        ? Number(this.form.category_id)
        : null,
      priority: this.form.priority,
      status: this.form.status,
      due_date: this.form.due_date || null,
    };

    const req =
      this.isEdit && this.editId
        ? this.tasksApi.update(this.editId, body)
        : this.tasksApi.create(body);

    req.subscribe({
      next: () => {
        this.msg = this.isEdit ? '已更新' : '已建立';
        setTimeout(() => this.router.navigate(['/tasks']), 600);
      },
      error: (e: Error) => {
        this.error = e.message || String(e);
      },
    });
  }
}
