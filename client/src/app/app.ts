import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainNav } from './partials/main-nav/main-nav';
import { Footer } from './partials/footer/footer';

@Component({
  imports: [RouterOutlet, MainNav, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('client');
}
