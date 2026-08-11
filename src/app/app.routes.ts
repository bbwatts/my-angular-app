import { Routes } from '@angular/router';
import { DashboardPage } from './pages/home/dashboard';
import { ObjectListPage } from './pages/objects/list';
import { ObjectDetailsPage } from './pages/objects/details';
import { ObjectFormPage } from './pages/objects/form';
import { LoginPage } from './pages/auth/login';
import { AccountPage } from './pages/auth/account';
import { NotFoundPage } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: DashboardPage },
  { path: 'objects', component: ObjectListPage },
  { path: 'objects/new', component: ObjectFormPage },
  { path: 'objects/:id/edit', component: ObjectFormPage },
  { path: 'objects/:id', component: ObjectDetailsPage },
  { path: 'login', component: LoginPage },
  { path: 'account', component: AccountPage },
  { path: '**', component: NotFoundPage },
];
