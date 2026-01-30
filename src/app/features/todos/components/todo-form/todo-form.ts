import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../../../core/services/todo.service';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoFormComponent {
  /**
   * Holds the current value of the input field.
   * Bound to the input using ngModel.
   */
  todoTitle = '';

  /**
   * Injects the TodoService to add new todos.
   */
  constructor(private todoService: TodoService) {}

  /**
   * Checks whether the entered title is valid.
   * Prevents empty or whitespace-only todos.
   */
  isValidTitle(): boolean {
    return this.todoTitle.trim().length > 0;
  }

  /**
   * Adds a new todo using the service.
   * Clears the input after successful creation.
   */
  addTodo(): void {
    if (!this.isValidTitle()) {
      return;
    }

    this.todoService.addTodo(this.todoTitle);
    this.todoTitle = '';
  }
}
