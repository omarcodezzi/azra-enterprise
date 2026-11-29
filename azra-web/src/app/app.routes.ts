import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Azra Enterprise & Azratech International Ltd. — Md. Mainul Islam' },
  { path: '**', redirectTo: '' }
];
