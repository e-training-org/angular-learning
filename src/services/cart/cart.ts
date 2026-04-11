import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  cartItem$ = new BehaviorSubject<Array<{ product: string; quantity: number }>>([
    { product: '', quantity: 0 },
  ]);
}
