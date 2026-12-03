import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import {FoodSpots} from './pages/foodspots/foodspots';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'foodspots', component: FoodSpots },
  { path: 'login', component: Login },
  { path: 'register', component: Register }
];
