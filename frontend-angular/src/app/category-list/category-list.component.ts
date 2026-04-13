import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Category } from '../models';
import { CategoryService } from '../services/category.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css',
})
export class CategoryListComponent implements OnInit {
  private readonly api = inject(CategoryService);

  list: Category[] = [];
  error = '';
  msg = '';
  editing: number | null = null;
  newName = '';
  editName = '';

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.error = '';
    this.api.list().subscribe({
      next: (rows) => {
        this.list = rows;
      },
      error: (e: Error) => {
        this.error = e.message || String(e);
      },
    });
  }

  add(): void {
    const name = this.newName.trim();
    if (!name) return;
    this.msg = '';
    this.error = '';
    this.api.create(name).subscribe({
      next: () => {
        this.newName = '';
        this.msg = '已新增分類';
        this.load();
      },
      error: (e: Error) => {
        this.error = e.message || String(e);
      },
    });
  }

  startEdit(c: Category): void {
    this.editing = c.id;
    this.editName = c.name;
  }

  saveEdit(id: number): void {
    const name = this.editName.trim();
    if (!name) return;
    this.msg = '';
    this.error = '';
    this.api.update(id, name).subscribe({
      next: () => {
        this.editing = null;
        this.msg = '已更新';
        this.load();
      },
      error: (e: Error) => {
        this.error = e.message || String(e);
      },
    });
  }

  remove(id: number): void {
    if (!confirm('確定刪除此分類？（關聯任務的 category 會設為空）')) return;
    this.msg = '';
    this.error = '';
    this.api.delete(id).subscribe({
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
