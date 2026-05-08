import { computed, inject } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { randText } from '@ngneat/falso';
import { catchError, finalize, of, pipe, tap } from 'rxjs';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { switchMap } from 'rxjs';
import { Todo, TodoItem } from './todo.model';
import { TodoService } from './todo.service';

interface TodoState {
  todos: TodoItem[];
  loading: boolean;
}

const initialState: TodoState = {
  todos: [],
  loading: false,
};

function toTodoItem(todo: Todo): TodoItem {
  return { ...todo, loading: false, error: null };
}

function patchTodoItem(
  todos: TodoItem[],
  id: number,
  patch: Partial<TodoItem>,
): TodoItem[] {
  return todos.map((t) => (t.id === id ? { ...t, ...patch } : t));
}

export const TodoStore = signalStore(
  withState(initialState),

  withComputed(({ todos }) => ({
    todoCount: computed(() => todos().length),
  })),

  withMethods((store, todoService = inject(TodoService)) => ({
    loadAll: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true })),
        switchMap(() =>
          todoService.getTodos().pipe(
            tap((todos) =>
              patchState(store, {
                todos: todos.map(toTodoItem),
                loading: false,
              }),
            ),
            catchError(() => {
              patchState(store, { loading: false });
              return of(null);
            }),
          ),
        ),
      ),
    ),

    updateTodo(todo: TodoItem): void {
      patchState(store, {
        todos: patchTodoItem(store.todos(), todo.id, {
          loading: true,
          error: null,
        }),
      });

      const updatedTodo: Todo = { ...todo, title: randText() };

      todoService
        .updateTodo(updatedTodo)
        .pipe(
          catchError(() => {
            patchState(store, {
              todos: patchTodoItem(store.todos(), todo.id, {
                loading: false,
                error: 'Failed to update',
              }),
            });
            return of(null);
          }),
          finalize(() => {
            patchState(store, {
              todos: patchTodoItem(store.todos(), todo.id, { loading: false }),
            });
          }),
        )
        .subscribe((result) => {
          if (result) {
            patchState(store, {
              todos: patchTodoItem(store.todos(), todo.id, {
                ...result,
                loading: false,
                error: null,
              }),
            });
          }
        });
    },

    deleteTodo(id: number): void {
      patchState(store, {
        todos: patchTodoItem(store.todos(), id, {
          loading: true,
          error: null,
        }),
      });

      todoService
        .deleteTodo(id)
        .pipe(
          catchError(() => {
            patchState(store, {
              todos: patchTodoItem(store.todos(), id, {
                loading: false,
                error: 'Failed to delete',
              }),
            });
            return of(null);
          }),
        )
        .subscribe((result) => {
          if (result !== null) {
            patchState(store, {
              todos: store.todos().filter((t) => t.id !== id),
            });
          }
        });
    },
  })),

  withHooks({
    onInit(store) {
      store.loadAll();
    },
  }),
);
