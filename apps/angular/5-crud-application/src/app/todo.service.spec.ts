import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { Todo } from './todo.model';
import { TodoService } from './todo.service';

describe('TodoService', () => {
  let service: TodoService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), TodoService],
    });
    service = TestBed.inject(TodoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getTodos', () => {
    it('should fetch todos from the API', () => {
      const mockTodos: Todo[] = [
        { id: 1, userId: 1, title: 'Todo 1', completed: false },
        { id: 2, userId: 1, title: 'Todo 2', completed: true },
      ];

      service.getTodos().subscribe((todos) => {
        expect(todos).toEqual(mockTodos);
      });

      const req = httpMock.expectOne(
        'https://jsonplaceholder.typicode.com/todos'
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockTodos);
    });

    it('should handle empty response', () => {
      service.getTodos().subscribe((todos) => {
        expect(todos).toEqual([]);
      });

      const req = httpMock.expectOne(
        'https://jsonplaceholder.typicode.com/todos'
      );
      req.flush([]);
    });
  });

  describe('updateTodo', () => {
    it('should update a todo and return the updated todo', () => {
      const todoToUpdate: Todo = {
        id: 1,
        userId: 1,
        title: 'Updated Todo',
        completed: true,
      };
      const updatedTodo: Todo = { ...todoToUpdate };

      service.updateTodo(todoToUpdate).subscribe((result) => {
        expect(result).toEqual(updatedTodo);
      });

      const req = httpMock.expectOne(
        'https://jsonplaceholder.typicode.com/todos/1'
      );
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toBe(JSON.stringify(todoToUpdate));
      expect(req.request.headers.get('Content-type')).toBe(
        'application/json; charset=UTF-8'
      );
      req.flush(updatedTodo);
    });
  });

  describe('deleteTodo', () => {
    it('should delete a todo by id', () => {
      const todoId = 1;

      service.deleteTodo(todoId).subscribe((result) => {
        expect(result).toBeUndefined();
      });

      const req = httpMock.expectOne(
        `https://jsonplaceholder.typicode.com/todos/${todoId}`
      );
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});
