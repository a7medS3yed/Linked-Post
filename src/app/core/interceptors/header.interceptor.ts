import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
   const platformId = inject(PLATFORM_ID);

  if (isPlatformBrowser(platformId)) {
    if (localStorage.getItem('socialToken') !== null) {
      let headers: any = { token: `${localStorage.getItem('socialToken')}` };
      
      
      let updatesReq = req.clone({
        setHeaders: headers

      });

      return next(updatesReq);
    } else {
      // If token is not present, just forward the request
      return next(req);
    }
  } else {
    return next(req);
  }
};
