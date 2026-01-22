import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  products = [];

  ngOnInit(): void {
    this.test();
  }

  test() {
    this.activatedRoute.data.subscribe((args) => {
      console.log(args);
    });
  }
}
