import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-main-nav',
  imports: [RouterLink],
  styleUrl: './main-nav.css',
  templateUrl: './main-nav.html'
})
export class MainNav implements OnInit {
  readonly auth = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.auth.restoreLogin();
  }

  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/');
  }
}