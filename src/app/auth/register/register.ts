import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  ReactiveFormsModule,
  FormBuilder, FormGroup,
  Validators, AbstractControl, ValidationErrors
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

function passwordMatchValidator(form: AbstractControl): ValidationErrors | null {
  const pass = form.get('password')?.value;
  const confirm = form.get('confirmPassword')?.value;
  return pass === confirm ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent implements OnInit {
  reactiveForm!: FormGroup;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.reactiveForm = this.fb.group({
      firstName:       ['', [Validators.required, Validators.minLength(2)]],
      lastName:        ['', [Validators.required, Validators.minLength(2)]],
      email:           ['', [Validators.required, Validators.email]],
      password:        ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: passwordMatchValidator });
  }

  get f() { return this.reactiveForm.controls; }

  getError(field: string): string {
    const ctrl = this.f[field];
    if (ctrl.hasError('required'))  return "Поле обов'язкове";
    if (ctrl.hasError('minlength')) return `Мінімум ${ctrl.errors?.['minlength'].requiredLength} символів`;
    if (ctrl.hasError('email'))     return 'Некоректний формат email';
    return '';
  }

  onReactiveSubmit() {
    if (this.reactiveForm.valid) {
      this.authService.register(this.reactiveForm.value).subscribe({
        next: () => this.router.navigate(['/cv']),
        error: (err) => this.errorMsg = err.message
      });
    }
  }
}
