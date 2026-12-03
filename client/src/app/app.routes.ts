import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import {FoodSpots} from './pages/foodspots/foodspots';

// Displays the home component when the site opens
export const routes: Routes = [
    { path: '', component: Home },
    { path: 'foodspots', component: FoodSpots },
];
