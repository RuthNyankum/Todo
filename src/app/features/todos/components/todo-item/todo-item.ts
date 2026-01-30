import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../../../core/interfaces/todo.interface';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItemComponent {
  /**
   * The todo item to display.
   */
  @Input({ required: true }) todo!: Todo;

  /**
   * Notifies the parent when the todo is toggled.
   */
  @Output() toggle = new EventEmitter<number>();

  /**
   * Notifies the parent when the todo should be removed.
   */
  @Output() delete = new EventEmitter<number>();

  /**
   * User toggled this todo's completion state.
   */
  onToggle(): void {
    this.toggle.emit(this.todo.id);
  }

  /**
   * User requested to delete this todo.
   */
  onDelete(): void {
    this.delete.emit(this.todo.id);
  }
}
