import { Component, computed, inject, Input, OnDestroy, OnInit, signal } from '@angular/core';
//import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';
import { FormsModule } from '@angular/forms';
import { Sample } from '../../services/sample';
import { Subject, takeUntil } from 'rxjs';
import { Router } from '@angular/router';
//import { Button } from '../button/button';

@Component({
  selector: 'app-products',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit, OnDestroy {
  protected readonly title = signal('intro');
  @Input() passedCount = 0;
  userName = '';
  private destroy$ = new Subject<void>();
  message = '';
  constructor(private sampleService: Sample, private router: Router) {}
  ngOnInit(): void {
    // this.sampleService.messageObserver$.pipe(takeUntil(this.destroy$)).subscribe((data) => {
    //   this.message = data;
    // });
    //this.message = this.sampleService.msg();
  }

  navTitle = '';
  updateTitle() {
    console.log('i was clicked');
    this.navTitle = 'Updated Products Section';
  }
  isActive = true;
  style = {
    color: 'red',
    backgroundColor: 'yellow',
  };

  getValue(e: any) {
    console.log('value from input', e.target.value);
    this.navTitle = e.target.value;
  }

  // message() {
  //   this.userName = this.sampleService.getMessage();
  // }

  viewProduct() {
    const id = 1;
    this.router.navigate(['/product', id], {
      queryParams: {
        category: 'Shoes',
      },
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
