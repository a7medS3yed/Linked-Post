import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { envieroment } from '../env/envieroment';

@Injectable({
  providedIn: 'root'
})
export class PostService {

   constructor(private _HttpClient:HttpClient) { }

  createPost(data:object) : Observable<any> {
    return this._HttpClient.post(`${envieroment.baseUrl}posts`,data);
  }

  getAllPosts(page:number) : Observable<any> {
    return this._HttpClient.get(`${envieroment.baseUrl}posts?page=${page}`);
  }

  getUserPost(limit:number, id : string) : Observable<any> {
    return this._HttpClient.get(`${envieroment.baseUrl}users/${id}/posts?limit=${limit}`);
  }

  getSinglePost(id:string) : Observable<any> {
    return this._HttpClient.get(`${envieroment.baseUrl}posts/${id}`);
  }

  updatePost(id:string, data:object) : Observable<any> {
    return this._HttpClient.put(`${envieroment.baseUrl}posts/${id}`,data);
  }

  deletePost(id:string) : Observable<any> {
    return this._HttpClient.delete(`${envieroment.baseUrl}posts/${id}`);
  }
}
