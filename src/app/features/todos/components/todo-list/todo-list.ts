import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../../../core/interfaces/todo.interface';
import { TodoItemComponent } from '../todo-item/todo-item';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoListComponent {
  /**
   * Todos to be displayed in the list.
   */
  @Input({ required: true }) todos: Todo[] = [];

  /**
   * Notifies the parent when a todo is toggled.
   */
  @Output() toggle = new EventEmitter<number>();

  /**
   * Notifies the parent when a todo should be removed.
   */
  @Output() delete = new EventEmitter<number>();

  /**
   * A todo's completion state was changed.
   * This simply passes the event upward.
   */
  onToggle(id: number): void {
    this.toggle.emit(id);
  }

  /**
   * A todo was marked for deletion.
   * The actual removal is handled by the parent.
   */
  onDelete(id: number): void {
    this.delete.emit(id);
  }
}
