import { Component, input, output } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TodoItem } from '../todo.model';

@Component({
  selector: 'app-todo-item',
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="todo-item">
      <span class="todo-title">{{ todo().title }}</span>
      <button (click)="onUpdate()" [disabled]="todo().loading">Update</button>
      <button (click)="onDelete()" [disabled]="todo().loading">Delete</button>
      @if (todo().loading) {
        <mat-spinner diameter="16" />
      }
      @if (todo().error) {
        <span class="item-error">{{ todo().error }}</span>
      }
    </div>
  `,
  styles: [
    `
      .todo-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 0;
        border-bottom: 1px solid #eee;
      }
      .todo-title {
        flex: 1;
        min-width: 200px;
      }
      button {
        padding: 4px 12px;
        cursor: pointer;
      }
      button:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }
      .item-error {
        color: red;
        font-size: 12px;
      }
    `,
  ],
})
export class TodoItemComponent {
  todo = input.required<TodoItem>();

  update = output<TodoItem>();
  delete = output<number>();

  onUpdate(): void {
    this.update.emit(this.todo());
  }

  onDelete(): void {
    this.delete.emit(this.todo().id);
  }
}
