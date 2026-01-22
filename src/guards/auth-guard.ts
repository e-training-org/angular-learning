import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const isAuthenticated = false;
  if (isAuthenticated) {
    return true;
  }
  return router.navigate(['/unauthorized']);
};
