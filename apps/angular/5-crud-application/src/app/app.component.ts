import { Component, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TodoItem } from './todo.model';
import { TodoItemComponent } from './todo-item/todo-item.component';
import { TodoStore } from './todo.store';

@Component({
  imports: [MatProgressSpinnerModule, TodoItemComponent],
  selector: 'app-root',
  providers: [TodoStore],
  template: `
    @if (store.loading()) {
      <mat-spinner diameter="40" />
    }

    @for (todo of store.todos(); track todo.id) {
      <app-todo-item
        [todo]="todo"
        (update)="onUpdate($event)"
        (delete)="onDelete($event)"
      />
    }
  `,
})
export class AppComponent {
  protected readonly store = inject(TodoStore);

  onUpdate(todo: TodoItem): void {
    this.store.updateTodo(todo);
  }

  onDelete(id: number): void {
    this.store.deleteTodo(id);
  }
}
