// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('ngrx-todo');
// }


import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import * as TodoActions from './todo/todo.actions';
import { selectAllTodos, selectPendingTodos } from './todo/todo.selectors';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Observable } from 'rxjs';
import { Todo } from './todo/todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf],
  template: `
    <h1>📝 Lista de Tarefas (NgRx)</h1>

    <button (click)="carregar()">Carregar Todos</button>
    <button (click)="mostrarPendentes()">Mostrar Pendentes</button>
    <button (click)="mostrarTodos()">Mostrar Todos</button>

    <ul>
      <li *ngFor="let todo of todos$ | async">
        <span [style.textDecoration]="todo.completed ? 'line-through' : 'none'">
          {{ todo.title }}
        </span>

        <button (click)="toggle(todo.id)">
          ✔️
        </button>
      </li>
    </ul>

    <p *ngIf="(todos$ | async)?.length === 0">
      Nenhuma tarefa encontrada
    </p>
  `
})
export class App {

  todos$!: Observable<Todo[]>; // 👈 tipagem correta

  constructor(private store: Store) {
    this.todos$ = this.store.select(selectAllTodos); // 👈 MOVIDO PRA CÁ
  }

  carregar() {
    this.store.dispatch(TodoActions.loadTodos());
  }

  mostrarPendentes() {
    this.todos$ = this.store.select(selectPendingTodos);
  }

  mostrarTodos() {
    this.todos$ = this.store.select(selectAllTodos);
  }

  toggle(id: number) {
    this.store.dispatch(TodoActions.toggleTodoComplete({ id }));
  }
}