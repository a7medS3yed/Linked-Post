import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { finalize } from 'rxjs';
import { FlagService } from '../services/flag.service';


export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
   let _NgxSpinnerService = inject(NgxSpinnerService)
   let _TestService = inject(FlagService)
  

  _NgxSpinnerService.show();
  
  return next(req).pipe(
    finalize(() =>{
      if(_TestService.flag){

        _NgxSpinnerService.hide();
      }
    })
  );
};
