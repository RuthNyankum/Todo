import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoFormComponent } from '../../components/todo-form/todo-form';
import { TodoService } from '../../../../core/services/todo.service';
import { TodoListComponent } from '../../components/todo-list/todo-list';

@Component({
  selector: 'app-todos-page',
  standalone: true,
  imports: [CommonModule, TodoFormComponent, TodoListComponent],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.css',
})
export class TodosPageComponent {
  /**
   * Exposes the TodoService to the template.
   * Acts as the single source of truth for todos and filters.
   */
  constructor(public todoService: TodoService) {}

  /**
   * Updates the current filter (all | active | completed).
   * Triggered when a stats item is clicked.
   */
  setFilter(filter: 'all' | 'active' | 'completed'): void {
    this.todoService.setFilter(filter);
  }

  /**
   * Handles toggle events from the TodoList component.
   * Delegates the logic to the TodoService.
   */
  handleToggle(id: number): void {
    this.todoService.toggleTodo(id);
  }

  /**
   * Handles delete events from the TodoList component.
   * Delegates the logic to the TodoService.
   */
  handleDelete(id: number): void {
    this.todoService.deleteTodo(id);
  }
}
