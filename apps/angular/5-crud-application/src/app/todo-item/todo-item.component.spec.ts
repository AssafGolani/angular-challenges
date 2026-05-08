import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoItemComponent } from './todo-item.component';
import { TodoItem } from '../todo.model';

describe('TodoItemComponent', () => {
  let component: TodoItemComponent;
  let fixture: ComponentFixture<TodoItemComponent>;

  const mockTodo: TodoItem = {
    id: 1,
    userId: 1,
    title: 'Test Todo',
    completed: false,
    loading: false,
    error: null,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoItemComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('todo', mockTodo);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the todo title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Test Todo');
  });

  it('should emit update event when Update button is clicked', () => {
    const updateSpy = jest.spyOn(component.update, 'emit');

    const updateButton = fixture.nativeElement.querySelector(
      'button:first-of-type',
    ) as HTMLButtonElement;
    updateButton.click();

    expect(updateSpy).toHaveBeenCalledWith(mockTodo);
  });

  it('should emit delete event with todo id when Delete button is clicked', () => {
    const deleteSpy = jest.spyOn(component.delete, 'emit');

    const deleteButton = fixture.nativeElement.querySelector(
      'button:last-of-type',
    ) as HTMLButtonElement;
    deleteButton.click();

    expect(deleteSpy).toHaveBeenCalledWith(1);
  });

  it('should disable buttons when todo is loading', () => {
    fixture.componentRef.setInput('todo', { ...mockTodo, loading: true });
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;

    buttons.forEach((button) => {
      expect(button.disabled).toBe(true);
    });
  });

  it('should enable buttons when todo is not loading', () => {
    fixture.componentRef.setInput('todo', { ...mockTodo, loading: false });
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;

    buttons.forEach((button) => {
      expect(button.disabled).toBe(false);
    });
  });

  it('should display error message when todo has an error', () => {
    fixture.componentRef.setInput('todo', {
      ...mockTodo,
      error: 'Failed to update',
    });
    fixture.detectChanges();

    const errorEl = fixture.nativeElement.querySelector('.item-error');
    expect(errorEl).toBeTruthy();
    expect(errorEl.textContent).toContain('Failed to update');
  });

  it('should not display error message when todo has no error', () => {
    fixture.componentRef.setInput('todo', { ...mockTodo, error: null });
    fixture.detectChanges();

    const errorEl = fixture.nativeElement.querySelector('.item-error');
    expect(errorEl).toBeNull();
  });
});
