import { Component, Input, signal } from '@angular/core';
import { Navbar } from '../components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { timeAgo } from '../utility';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Navbar, CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('intro');
  name = '';
  @Input() titleData = 'My Application';
  clicked(e: any) {
    console.log('my child is calling', e);
  }
  selectedCurrency = 'NGN';
  price!: number;
  product = {
    name: 'versace',
    price: 50,
  };
  today = new Date();
  allProducts = [
    { name: 'product1', price: 10 },
    { name: 'product2', price: 20 },
  ];
  canShowFooter = false;
  canViewNav = true;
  isActive = false;
  loggedInUser = '';
  appComponentCountData = 500;

  get productValid() {
    // for (let i = 0; i < this.allProducts.length; i++) {}
    // return this.product && this.product?.name && this.product?.price > 0;
    return null;
  }

  getActiveClass() {
    if (this.loggedInUser === 'Admin') {
      return 'active';
    } else {
      return 'inactive';
    }
  }

  getCurrentTime() {
    console.log('called');
    return new Date().toLocaleTimeString();
  }

  modifyDate(date: Date) {
    return timeAgo(date);
  }

  nop() {}

  submit() {
    const data = timeAgo(new Date());
    return data;
  }
}
