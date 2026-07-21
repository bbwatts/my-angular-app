import { Routes } from '@angular/router';
import { home } from './pages/home/home';
import { About } from './pages/about/about';
import { Admin } from './pages/admin/admin';
import { LoginComponent } from '../components/input-form/input-forms';

export const routes: Routes = [

  {
    path: '',
    component: home,
  },
  {
    path: 'about',
    component: About
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'admin',
    component: Admin
  }

];
