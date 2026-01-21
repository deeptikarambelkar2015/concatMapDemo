// user-post.service.ts
import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './config/api-config.token';
import { ApiConfig } from './config/api-config.model';

@Injectable({ providedIn: 'root' })
export class UserPostService {

  constructor(private http: HttpClient, @Inject(API_CONFIG) private api: ApiConfig ) {}

  createUser(user: any): Observable<any> {
    return this.http.post(
        `${this.api.baseUrl}${this.api.users}/add`,
         user);
  }

createPost(post: any) : Observable<any>{
  return this.http.post(
    `${this.api.baseUrl}${this.api.posts}/add`,
    post,
    {
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
}

}
