import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `
    <main>
      <section class="login-card">
        <h1>Login</h1>
        <p>Sign in to Campus Food Guide.</p>

        <form (ngSubmit)="login()" #loginForm="ngForm">
          <label for="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            [(ngModel)]="username"
            autocomplete="username"
            required
          >

          <label for="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            [(ngModel)]="password"
            autocomplete="current-password"
            required
          >

          @if (errorMessage()) {
            <p class="error" role="alert">{{ errorMessage() }}</p>
          }

          <button
            type="submit"
            [disabled]="loginForm.invalid || submitting()"
          >
            {{ submitting() ? 'Signing in...' : 'Login' }}
          </button>
        </form>
      </section>
    </main>
  `,
  styles: `
    .login-card {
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

    .error {
      color: #a32020;
    }
  `
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';

  submitting = signal(false);
  errorMessage = signal('');

  login(): void {
    if (this.submitting()) {
      return;
    }

    this.errorMessage.set('');
    this.submitting.set(true);

    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.password = '';
        this.submitting.set(false);
        void this.router.navigateByUrl('/');
      },
      error: error => {
        this.submitting.set(false);
        this.errorMessage.set(
          typeof error.error?.message === 'string'
            ? error.error.message
            : 'Unable to sign in. Please try again.'
        );
      }
    });
  }
}