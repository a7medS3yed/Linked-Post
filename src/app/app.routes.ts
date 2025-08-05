import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProfileComponent } from './components/profile/profile.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { NotFoundComponent } from './components/not-found/not-found.component';

export const routes: Routes = [
    {path:'home', component: HomeComponent, title: 'Home'},
    {path:'profile/:id', component: ProfileComponent, title: 'Profile'},
    {path:'login', component: LoginComponent, title: 'Login'},
    {path:'register', component: RegisterComponent, title: 'register'},
    {path: '', redirectTo: 'home', pathMatch: 'full' },
    {path: '**', component:NotFoundComponent, title: 'Not Found'}
];
