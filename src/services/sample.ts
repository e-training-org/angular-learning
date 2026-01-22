import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Sample {
  private baseUrl = 'http://localhost:3000';
  message = 'test';
  msg = signal('joe');
  messageSubject$ = new BehaviorSubject<string>('test message');
  messageObserver$ = this.messageSubject$.asObservable();

  private httpClient = inject(HttpClient);

  getMessage() {
    return this.message;
  }

  setMessage(newMsg: string) {
    this.message = newMsg;
  }

  setMessageSubject(data: string) {
    this.messageSubject$.next(data);
  }

  getProducts() {
    return this.httpClient.get(`${this.baseUrl}/products`);
  }
  //product/:id
}
