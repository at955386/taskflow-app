/**
 * TaskFlow — Angular Component
 * Task Filter & Search Module
 * 
 * Framework: Angular 17+
 * Module: TaskFilterModule
 */

// ============================================
// task-filter.component.ts
// ============================================

import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterOptions {
  status: string;
  priority: string;
  searchQuery: string;
  sortBy: string;
}

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="filter-container">
      <div class="filter-header">
        <h3 class="filter-title">🔍 Filter Tasks</h3>
        <button class="reset-btn" (click)="resetFilters()">Reset</button>
      </div>

      <!-- Search Input -->
      <div class="filter-group">
        <label class="filter-label">Search</label>
        <input
          type="text"
          class="filter-input"
          placeholder="Search by title, description..."
          [(ngModel)]="filters.searchQuery"
          (ngModelChange)="onFilterChange()"
        />
      </div>

      <!-- Status Filter -->
      <div class="filter-group">
        <label class="filter-label">Status</label>
        <div class="filter-chips">
          <button
            *ngFor="let status of statusOptions"
            class="chip"
            [class.active]="filters.status === status.value"
            (click)="setStatus(status.value)"
          >
            {{ status.icon }} {{ status.label }}
          </button>
        </div>
      </div>

      <!-- Priority Filter -->
      <div class="filter-group">
        <label class="filter-label">Priority</label>
        <div class="filter-chips">
          <button
            *ngFor="let priority of priorityOptions"
            class="chip"
            [class.active]="filters.priority === priority.value"
            [style.borderColor]="filters.priority === priority.value ? priority.color : ''"
            (click)="setPriority(priority.value)"
          >
            {{ priority.icon }} {{ priority.label }}
          </button>
        </div>
      </div>

      <!-- Sort -->
      <div class="filter-group">
        <label class="filter-label">Sort By</label>
        <select class="filter-select" [(ngModel)]="filters.sortBy" (ngModelChange)="onFilterChange()">
          <option value="createdAt">Date Created</option>
          <option value="due">Due Date</option>
          <option value="priority">Priority</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>

      <!-- Active Filter Count -->
      <div class="active-count" *ngIf="activeFilterCount > 0">
        {{ activeFilterCount }} filter(s) active
        <span class="total-badge">Showing {{ resultCount }} tasks</span>
      </div>
    </div>
  `,
  styles: [`
    .filter-container {
      background: #13131f;
      border: 1px solid rgba(124,58,237,0.2);
      border-radius: 16px;
      padding: 20px;
      font-family: 'DM Sans', sans-serif;
    }

    .filter-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .filter-title {
      font-family: 'Syne', sans-serif;
      font-size: 1.1rem;
      font-weight: 700;
      color: #e2e8f0;
    }

    .reset-btn {
      background: rgba(239,68,68,0.1);
      border: 1px solid rgba(239,68,68,0.3);
      color: #f87171;
      padding: 5px 12px;
      border-radius: 8px;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .reset-btn:hover { background: rgba(239,68,68,0.2); }

    .filter-group { margin-bottom: 16px; }

    .filter-label {
      display: block;
      font-size: 0.78rem;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }

    .filter-input, .filter-select {
      width: 100%;
      background: #1a1a2e;
      border: 1px solid rgba(124,58,237,0.2);
      border-radius: 10px;
      padding: 10px 14px;
      color: #e2e8f0;
      font-size: 0.88rem;
      outline: none;
      transition: border-color 0.2s;
    }

    .filter-input:focus, .filter-select:focus { border-color: #a855f7; }

    .filter-chips { display: flex; flex-wrap: wrap; gap: 8px; }

    .chip {
      background: #1a1a2e;
      border: 1px solid rgba(124,58,237,0.2);
      color: #94a3b8;
      padding: 6px 12px;
      border-radius: 100px;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .chip:hover { border-color: #a855f7; color: #e2e8f0; }
    .chip.active { background: rgba(124,58,237,0.2); color: #a855f7; border-color: #a855f7; }

    .active-count {
      margin-top: 16px;
      padding: 10px 14px;
      background: rgba(124,58,237,0.1);
      border: 1px solid rgba(124,58,237,0.2);
      border-radius: 10px;
      font-size: 0.82rem;
      color: #94a3b8;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .total-badge {
      color: #a855f7;
      font-weight: 600;
    }
  `]
})
export class TaskFilterComponent implements OnInit {
  @Input() resultCount: number = 0;
  @Output() filterChanged = new EventEmitter<FilterOptions>();

  filters: FilterOptions = {
    status: 'all',
    priority: 'all',
    searchQuery: '',
    sortBy: 'createdAt'
  };

  statusOptions = [
    { value: 'all', label: 'All', icon: '🔘' },
    { value: 'pending', label: 'Pending', icon: '🕐' },
    { value: 'in-progress', label: 'Active', icon: '⚡' },
    { value: 'completed', label: 'Done', icon: '✅' }
  ];

  priorityOptions = [
    { value: 'all', label: 'All', icon: '⚪', color: '#94a3b8' },
    { value: 'high', label: 'High', icon: '🔴', color: '#ef4444' },
    { value: 'medium', label: 'Medium', icon: '🟡', color: '#f59e0b' },
    { value: 'low', label: 'Low', icon: '🟢', color: '#10b981' }
  ];

  get activeFilterCount(): number {
    let count = 0;
    if (this.filters.status !== 'all') count++;
    if (this.filters.priority !== 'all') count++;
    if (this.filters.searchQuery) count++;
    return count;
  }

  ngOnInit() { this.onFilterChange(); }

  setStatus(value: string) {
    this.filters.status = value;
    this.onFilterChange();
  }

  setPriority(value: string) {
    this.filters.priority = value;
    this.onFilterChange();
  }

  resetFilters() {
    this.filters = { status: 'all', priority: 'all', searchQuery: '', sortBy: 'createdAt' };
    this.onFilterChange();
  }

  onFilterChange() {
    this.filterChanged.emit({ ...this.filters });
  }
}

// ============================================
// task.service.ts — Angular Service
// ============================================

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  desc?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
  due?: string;
  category?: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>(this.loadFromStorage());
  tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  private loadFromStorage(): Task[] {
    try {
      return JSON.parse(localStorage.getItem('taskflow-tasks') || '[]');
    } catch { return []; }
  }

  private saveToStorage(tasks: Task[]) {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
  }

  getTasks(): Task[] {
    return this.tasksSubject.value;
  }

  addTask(task: Omit<Task, 'id' | 'createdAt'>): void {
    const tasks = this.getTasks();
    const newTask: Task = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    const updated = [newTask, ...tasks];
    this.tasksSubject.next(updated);
    this.saveToStorage(updated);
  }

  updateTask(id: number, updates: Partial<Task>): void {
    const tasks = this.getTasks().map(t => t.id === id ? { ...t, ...updates } : t);
    this.tasksSubject.next(tasks);
    this.saveToStorage(tasks);
  }

  deleteTask(id: number): void {
    const tasks = this.getTasks().filter(t => t.id !== id);
    this.tasksSubject.next(tasks);
    this.saveToStorage(tasks);
  }

  toggleComplete(id: number): void {
    const task = this.getTasks().find(t => t.id === id);
    if (task) {
      this.updateTask(id, { status: task.status === 'completed' ? 'pending' : 'completed' });
    }
  }

  getStats() {
    const tasks = this.getTasks();
    return {
      total: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
      highPriority: tasks.filter(t => t.priority === 'high').length,
    };
  }
}
