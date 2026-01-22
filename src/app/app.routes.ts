import { Routes } from '@angular/router';
import { Home } from '../components/home/home';
import { Products } from '../components/products/products';
import { Contact } from '../components/contact/contact';
import { Unauthorized } from '../components/unauthorized/unauthorized';
import { authGuard } from '../guards/auth-guard';
import { Product } from '../components/product/product';
import { ContactExtra } from '../components/contact-extra/contact-extra';
import { ContactForm } from '../components/contact-form/contact-form';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  { path: 'products', component: Products },
  {
    path: 'product/:id',
    component: Product,
    data: {
      extra: 'stuff',
    },
  },
  {
    path: 'contact',
    component: Contact,
    children: [
      { path: '', component: ContactExtra },
      { path: 'form', component: ContactForm, data: { breadcrumb: 'contact' } },
    ],
  },
  { path: 'unauthorized', component: Unauthorized },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
