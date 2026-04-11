import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { BehaviorSubject, combineLatest, filter, map, switchMap, of, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Sample {
  private baseUrl = 'http://localhost:3000';
  message = 'test';
  msg = signal('joe');
  messageSubject$ = new BehaviorSubject<string>('');
  messageObserver$ = this.messageSubject$.asObservable();

  private httpClient = inject(HttpClient);

  userObj$ = new BehaviorSubject<{ name: string; role: string } | undefined>(undefined);

  accessUser$ = this.userObj$.asObservable();

  getMessage() {
    return this.message;
  }

  setMessage(newMsg: string) {
    this.message = newMsg;
  }

  setMessageSubject(data: string) {
    this.messageSubject$.next(data);
  }

  set() {
    const user = {};
    localStorage.setItem('myData', JSON.stringify(user));
  }

  getItem() {
    const data = localStorage.getItem('myData');
    if (data) {
      return JSON.parse(data);
    } else {
      return null;
    }
    localStorage.clear();
    localStorage.removeItem('myKey');
  }

  getProducts(page: number, pageSize: number, search: string) {
    //search query parameter
    const filters = new HttpParams({
      fromObject: {
        search,
        page,
        pageSize,
      },
    });
    const authHeaders = new HttpHeaders({
      Authorization: `Bearer ${'token'}`,
    });

    return this.httpClient.get(`${this.baseUrl}/products`, {
      params: filters,
      headers: authHeaders,
    });
  }
  //product/:id
}
