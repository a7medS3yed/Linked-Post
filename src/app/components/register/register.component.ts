import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from "@angular/forms";
import { UserService } from "../../core/services/user.service";
import { Router } from "@angular/router";
import { Component } from "@angular/core";

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  loadding = false;
  errorMassage = '';

  constructor(private readonly _UserService: UserService, private readonly _Router: Router) {}

  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    rePassword: new FormControl('', [Validators.required]),
    dateOfBirth: new FormControl('', [Validators.required]),
    gender: new FormControl('male', [Validators.required]),
  }, { validators: this.confirmPassword });

  confirmPassword(form: AbstractControl): ValidationErrors | null {
    const password = form.get('password')?.value;
    const rePassword = form.get('rePassword')?.value;
    return password && rePassword && password !== rePassword ? { mismatch: true } : null;
  }

  signUp(data: FormGroup) {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loadding = true;
    this._UserService.signUp(data.value).subscribe({
      next: (response) => {
        this.loadding = false;
        this._Router.navigate(['/login']);
      },
      error: (error) => {
        this.loadding = false;
        this.errorMassage = error.error.message || 'An error occurred during registration. Please try again.';
      }
    });
  }
}
