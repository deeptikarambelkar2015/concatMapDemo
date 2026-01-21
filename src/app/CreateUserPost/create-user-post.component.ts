import { Component } from '@angular/core';
import { concatMap } from 'rxjs/operators';
import { UserPostService } from '../user-post.service';

@Component({
  selector: 'app-create-user-post',
  standalone: false,
  templateUrl: './create-user-post.component.html',
  styleUrl: './create-user-post.component.css'
})
export class CreateUserPostComponent {

  // UI model
  user = {
    firstName: '',
    lastName: '',
    age: null
  };

  post = {
    title: '',
    body: ''
  };

  status = '';
  isLoading = false;

  constructor(private userPostService: UserPostService) {}

  submit() {
    this.isLoading = true;
    this.status = 'Creating user...';

    this.userPostService.createUser(this.user).pipe(

      // MUST wait for userId
      concatMap(createdUser => {
        console.log("====CREATED USER========");
        console.log(JSON.stringify(createdUser));
        this.status = `User created (ID: ${createdUser.id}). Creating post...`;

        return this.userPostService.createPost({
          title: this.post.title,
          body: this.post.body,
          userId : 1 //hard coding for fake api
          // this should be the code when using a real api
          // userId: createdUser.id
        });
      })

    ).subscribe({
      next: createdPost => {
        this.status = `Post created successfully (Post ID: ${createdPost.id})`;
        this.isLoading = false;
      },
      error: () => {
        this.status = 'Something went wrong';
        this.isLoading = false;
      }
    });
  }
}

