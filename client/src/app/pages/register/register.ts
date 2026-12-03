import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  template: `
    <main>
      <section class="register-card">
        <h1>Register</h1>
        <p>Create your Campus Food Guide account.</p>

        @if (successMessage()) {
          <p role="status">{{ successMessage() }}</p>
          <a routerLink="/login">Go to Login</a>
        } @else {
          <form (ngSubmit)="register()" #registerForm="ngForm">
            <label for="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              [(ngModel)]="username"
              autocomplete="username"
              minlength="3"
              maxlength="50"
              pattern="[a-zA-Z0-9_]{3,50}"
              aria-describedby="username-help"
              required
            >
            <small id="username-help">
              Use 3–50 letters, numbers, or underscores.
            </small>

            <label for="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              [(ngModel)]="password"
              autocomplete="new-password"
              minlength="12"
              aria-describedby="password-help"
              required
            >
            <small id="password-help">
              Use at least 12 characters, up to 72 UTF-8 bytes.
            </small>

            <label for="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              [(ngModel)]="confirmPassword"
              autocomplete="new-password"
              required
            >

            @if (errorMessage()) {
              <p class="error" role="alert">{{ errorMessage() }}</p>
            }

            <button
              type="submit"
              [disabled]="registerForm.invalid || submitting()"
            >
              {{ submitting() ? 'Creating account...' : 'Register' }}
            </button>
          </form>

          <p>
            Already have an account?
            <a routerLink="/login">Login</a>
          </p>
        }
      </section>
    </main>
  `,
  styles: `
    .register-card {
      max-width: 440px;
      margin: 24px auto;
      padding: 28px;
      background: white;
      border: 1px solid #d8dee5;
      border-radius: 10px;
    }

    h1 {
      margin-top: 0;
    }

    label {
      display: block;
      margin-top: 18px;
      margin-bottom: 6px;
      font-weight: bold;
    }

    input {
      box-sizing: border-box;
      width: 100%;
      padding: 12px;
      border: 1px solid #8795a1;
      border-radius: 5px;
      font: inherit;
    }

    small {
      display: block;
      margin-top: 6px;
    }

    button {
      width: 100%;
      margin-top: 24px;
      padding: 12px;
      background: #243746;
      color: white;
      border: 0;
      border-radius: 5px;
      font: inherit;
      cursor: pointer;
    }

    button:disabled {
      opacity: 0.6;
      cursor: default;
    }

    a {
      color: #243746;
    }

    .error {
      color: #a32020;
    }
  `
})
export class Register {
  private auth = inject(AuthService);

  username = '';
  password = '';
  confirmPassword = '';

  submitting = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  register(): void {
    if (this.submitting()) {
      return;
    }

    this.errorMessage.set('');

    if (this.password !== this.confirmPassword) {
      this.errorMessage.set('Passwords do not match.');
      return;
    }

    if (this.password.length < 12 ||
        new TextEncoder().encode(this.password).length > 72) {
      this.errorMessage.set(
        'Password must contain at least 12 characters and be no more than 72 bytes.'
      );
      return;
    }

    this.submitting.set(true);

    this.auth.register(this.username, this.password).subscribe({
      next: response => {
        this.password = '';
        this.confirmPassword = '';
        this.submitting.set(false);
        this.successMessage.set(response.message);
      },
      error: error => {
        this.submitting.set(false);
        this.errorMessage.set(
          typeof error.error?.message === 'string'
            ? error.error.message
            : 'Unable to register. Please try again.'
        );
      }
    });
  }
}