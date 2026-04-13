import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { TaskService } from '../services/task.service';
import { TaskStats } from '../models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  private readonly tasks = inject(TaskService);
  stats: TaskStats | null = null;
  error = '';

  ngOnInit(): void {
    this.tasks.stats().subscribe({
      next: (s) => {
        this.stats = s;
        this.error = '';
      },
      error: (e: Error) => {
        this.error = e.message || String(e);
      },
    });
  }
}
