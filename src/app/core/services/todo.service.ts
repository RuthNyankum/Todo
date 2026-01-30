import { Injectable, signal, computed } from '@angular/core';
import { Todo } from '../interfaces/todo.interface';

type TodoFilter = 'all' | 'active' | 'completed';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  /**
   * Internal state managed with Angular Signals.
   * Kept private to prevent direct mutation outside the service.
   */
  private todosSignal = signal<Todo[]>([]);
  private nextIdSignal = signal<number>(1);
  private filterSignal = signal<TodoFilter>('all');

  /**
   * Public, read-only access to state and derived values.
   * Consumers can react to changes but cannot modify state directly.
   */
  todos = this.todosSignal.asReadonly();
  totalTodos = computed(() => this.todosSignal().length);
  completedTodos = computed(() => this.todosSignal().filter((todo) => todo.completed).length);
  activeTodos = computed(() => this.todosSignal().filter((todo) => !todo.completed).length);

  /**
   * Adds a new todo to the list.
   * Input is validated here to keep components lightweight.
   */
  addTodo(title: string): void {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      console.warn('Cannot add todo: Title is required');
      return;
    }

    const newTodo: Todo = {
      id: this.nextIdSignal(),
      title: trimmedTitle,
      completed: false,
    };

    this.todosSignal.update((todos) => [...todos, newTodo]);
    this.nextIdSignal.update((id) => id + 1);
  }

  /**
   * Toggles the completion state of a todo.
   * Guards against invalid IDs to avoid silent failures.
   */
  toggleTodo(id: number): void {
    const todoExists = this.todosSignal().some((todo) => todo.id === id);
    if (!todoExists) {
      console.warn(`Cannot toggle todo: Todo with id ${id} not found`);
      return;
    }

    this.todosSignal.update((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    );
  }

  /**
   * Removes a todo from the list by ID.
   * Validation is handled here to keep callers simple.
   */
  deleteTodo(id: number): void {
    const todoExists = this.todosSignal().some((todo) => todo.id === id);
    if (!todoExists) {
      console.warn(`Cannot delete todo: Todo with id ${id} not found`);
      return;
    }

    this.todosSignal.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  /**
   * Returns a single todo by ID.
   * Useful for detail views or future edits.
   */
  getTodoById(id: number): Todo | undefined {
    return this.todosSignal().find((todo) => todo.id === id);
  }

  /**
   * Returns todos based on the active filter.
   * This keeps filtering logic centralized and reactive.
   */
  filteredTodos = computed(() => {
    const filter = this.filterSignal();
    const todos = this.todosSignal();

    if (filter === 'active') {
      return todos.filter((todo) => !todo.completed);
    }

    if (filter === 'completed') {
      return todos.filter((todo) => todo.completed);
    }

    return todos; // all
  });

  /**
   * Updates the current todo filter.
   */
  setFilter(filter: TodoFilter): void {
    this.filterSignal.set(filter);
  }
}
