import { Component, Input, input, OnInit, signal } from '@angular/core';

import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { comment } from 'postcss';
import { CommentService } from '../../core/services/comment.service';
import { IComment } from '../../core/interfaces/icomment';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-comment',
  standalone: true,
  imports: [DatePipe, CommonModule, ReactiveFormsModule],
  templateUrl: './comment.component.html',
  styleUrl: './comment.component.scss'
})

export class CommentComponent implements OnInit {

  

 constructor(private _CommentService: CommentService, private _ToastrService:ToastrService) { }
 
  
  comments = signal<IComment[]>([]);
   visibleCount = signal<number>(2); 
   
   @Input({required:true}) postId!: string
   totalComments = signal<number>(0);

   commentForm!: FormGroup;
   
   ngOnInit(): void {
     this._CommentService.getPostComment(this.postId).subscribe({
       next: res => {
         // console.log(`postId ${this.postId}`, res);
         this.totalComments.set(res.total);
         this.comments.set(res.comments);
         
        }
      })
      this.commentForm = new FormGroup({
        content: new FormControl<string>('', [Validators.required]),
        post:new FormControl<string>(this.postId)
      });
  }

   loadMore() {
    
    this.visibleCount.update((count) => count + 4);
  }

  addComment() {
    if (this.commentForm.invalid) {
      return;
    }


    this._CommentService.createComment(this.commentForm.value).subscribe({
      next: (res) => {
        this.comments.update(comments => [res.comments[0], ...comments]);
        this._ToastrService.success('Comment added successfully');
        this.commentForm.get('content')?.reset();
        
      }
    })
  }

  

}
