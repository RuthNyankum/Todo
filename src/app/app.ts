import { Component, signal } from '@angular/core';
import { TodosPageComponent } from './features/todos/pages/todo-page/todo-page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodosPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('myTodo');
}
