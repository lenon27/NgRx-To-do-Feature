import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay } from 'rxjs';
import { Todo } from './todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  constructor(private http: HttpClient) {}

  getTodos(): Observable<Todo[]> {
    // MOCK (simulando API)
    const todos: Todo[] = [
      { id: 1, title: 'Estudar Angular', completed: false },
      { id: 2, title: 'Aprender NgRx', completed: false },
      { id: 3, title: 'Fazer teste', completed: true }
    ];

    return of(todos).pipe(delay(1000));
  }
}