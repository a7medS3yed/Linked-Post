import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ChangePasswrod, IUser, LoginUser } from '../interfaces/iuser';
import { envieroment } from '../env/envieroment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private readonly _HttpClient:HttpClient) { }

   signUp(data:IUser) :Observable<any> {
    return this._HttpClient.post(`${envieroment.baseUrl}users/signup`,data);
  }

  signIn(data:LoginUser) : Observable<any> {
    return this._HttpClient.post(`${envieroment.baseUrl}users/signin`,data)
  }

  changePassword(data:ChangePasswrod) : Observable<any> {
    return this._HttpClient.patch(`${envieroment.baseUrl}users/change-password`, data)
  }

  uploadPhoto(data:object) : Observable<any> {
    return this._HttpClient.put(`${envieroment.baseUrl}users/upload-photo`,data);
  }

  getUserData() : Observable<any> {
    return this._HttpClient.get(`${envieroment.baseUrl}users/profile-data`);
  }
}
