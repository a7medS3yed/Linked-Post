import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { UserData } from '../../core/interfaces/iuser';
import { UserService } from '../../core/services/user.service';
import { Router, RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  userSub!:Subscription;
  userData = signal<UserData>({
    _id: '',
    name: '',
    email: '',
    dateOfBirth: '',
    gender: '',
    photo: ''
  });
  platformId = inject(PLATFORM_ID);

  constructor( private readonly _UserService:UserService, private readonly _Router:Router) {}

 ngOnInit(): void {
  this.userSub = this._UserService.getUserData().subscribe({
    next: (userData) => {
      
      
      this.userData.set(userData.user);
    }
  });
}

  signOut() {
    if(isPlatformBrowser(this.platformId)) {

      localStorage.removeItem('socialToken');
      this._Router.navigate(['/login']);
    }
  }

  ngOnDestroy(): void {
    this.userSub?.unsubscribe();
  }

}
