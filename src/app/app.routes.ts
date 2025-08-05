import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DramasComponent } from './dramas/dramas.component';
import { UsersComponent } from './users/users.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: 'home', 
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  { 
    path: 'dramas', 
    component: DramasComponent,
    canActivate: [AuthGuard]
  },
  { 
    path: 'drama/:id', 
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  { 
    path: 'watchlist', 
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  { 
    path: 'profile', 
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  { 
    path: 'admin/users', 
    component: UsersComponent,
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '/home' }
];
