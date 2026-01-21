import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { CreateUserPostComponent } from './CreateUserPost/create-user-post.component';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { LoggingInterceptor } from './logging.interceptor';
import { API_CONFIG } from './config/api-config.token';
import { environment } from '../environments/environment';

@NgModule({
  declarations: [
    AppComponent,
    CreateUserPostComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoggingInterceptor,
      multi: true
    },
    {
      provide: API_CONFIG,
      useValue: environment.api
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
