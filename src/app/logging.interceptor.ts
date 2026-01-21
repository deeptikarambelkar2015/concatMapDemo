import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements HttpInterceptor {

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    console.log('HTTP REQUEST');
    console.log('URL:', req.url);
    console.log('Method:', req.method);
    console.log('Headers:', req.headers.keys());
    console.log('Body:', req.body);

    return next.handle(req).pipe(
      tap({
          error: (error: HttpErrorResponse) => {
          console.error('HTTP ERROR');
          console.error('Status:', error.status);
          console.error('URL:', error.url);
          console.error('Message:', error.message);
          console.error('Error Body:', error.error);
        }
      })
    );
  }
}
