import { ChangeDetectorRef, Component, Inject, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Sample } from '../../services/sample';
import { Observable, Subject, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  sampleService = inject(Sample);
  productId = 0;
  destroy$ = new Subject<void>();
  products: Array<any> = [];
  selectedProduct = signal({ name: '', category: '', price: 0 });
  route = inject(ActivatedRoute);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  user = {
    name: '',
    age: 0,
  };
  ngOnInit(): void {
    this.productId = +this.route.snapshot.paramMap.get('id')!;
    //this.getAllProducts();
    this.route.data.subscribe((rec) => console.log(rec));
  }

  getAllProducts() {
    this.sampleService
      .getProducts()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.selectedProduct.set(data[0]);
          console.log(this.selectedProduct);
          //this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error fetching products', err);
        },
      });
  }

  submit() {
    console.log(this.user);
  }
}
