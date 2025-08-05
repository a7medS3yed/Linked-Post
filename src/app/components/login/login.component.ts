import { Component } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

   loadding = false;
  errorMassage = '';

  constructor(private readonly _UserService: UserService, private readonly _Router: Router) {}

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  login(data: FormGroup) {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loadding = true;
    this._UserService.signIn(data.value).subscribe({
      next: (response) => {

        this.loadding = false;

        // Store the token in localStorage
          const token = response.token;
          localStorage.setItem('socialToken', token);

        this._Router.navigate(['/home']);
      },
      error: (error) => {
        this.loadding = false;
        this.errorMassage = error.error.message || 'An error occurred during login. Please try again.';
      }
    });
  }

 

}
