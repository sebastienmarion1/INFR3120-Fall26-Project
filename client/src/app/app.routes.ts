import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

// Displays the home component when the site opens
export const routes: Routes = [
    { path: '', component: Home },
];
