import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { envieroment } from '../env/envieroment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CommentService {

   constructor(private _HttpClient:HttpClient) { }

  createComment(data:Comment): Observable<any> {
    return this._HttpClient.post(`${envieroment.baseUrl}comments`,data);
  }

  getPostComment(id:string): Observable<any> {
    return this._HttpClient.get(`${envieroment.baseUrl}posts/${id}/comments`);
  }

  updateComment(id:string, data:string) :Observable<any> {
    return this._HttpClient.put(`${envieroment.baseUrl}comments/${id}`,
      {content:data}
    )
  }

  deleteComment(id:string) :Observable<any> {
    return this._HttpClient.delete(`${envieroment.baseUrl}comments/${id}`);
  }
}
