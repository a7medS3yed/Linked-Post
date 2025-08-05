import { Subscription } from 'rxjs';
import { IPost } from '../../core/interfaces/ipost';
import { PostService } from '../../core/services/post.service';
import { NavbarComponent } from './../navbar/navbar.component';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { CommentComponent } from '../comment/comment.component';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { FlagService } from '../../core/services/flag.service';

@Component({
  selector: 'app-home',
  imports: [NavbarComponent, DatePipe, InfiniteScrollModule, CommentComponent, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  posts = signal<IPost[]>([]);
  postSub!: Subscription;
  currentPage = 1;
  hasMorePosts = true;
  savedFile !: File;
  postContent!: string;

  constructor(private readonly _PostService: PostService, private _ToastrService: ToastrService, private _TestService:FlagService) { }


  cnaegeFile(e: Event) {
    const target = e.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.savedFile = target.files[0];
    }
  }

  createPost() {
    const formData = new FormData();
    formData.append('body', this.postContent);
    formData.append('image', this.savedFile);


    this._PostService.createPost(formData).subscribe({
      next: res => {
        this._ToastrService.success('Post created successfully');
        this.postContent = '';
        this.savedFile = null as any; // Reset the file input
        this.loadPosts(); // Reload posts to include the new one

        // ✅ Hide modal after creation
        const modal = document.getElementById('authentication-modal');
        modal?.classList.add('hidden');
      }

    })
  }

  ngOnInit(): void {
    this.loadPosts();
  }

  ngOnDestroy(): void {
    this.postSub?.unsubscribe();
  }

  loadPosts() {
   

    this.postSub = this._PostService.getAllPosts(this.currentPage).subscribe({
      next: (res) => {
        const shuffled: IPost[] = this.shuffleArray(res.posts);
        const combined: IPost[] = [...this.posts(), ...shuffled];
        this.posts.set(combined);
        this.hasMorePosts = res.posts.length > 0;
     
        this._TestService.flag = true; // Set the flag to true after loading posts
      }
    });
  }

  loadMorePosts() {
    if (this.hasMorePosts) {
      this.currentPage++;
      this.loadPosts();
    }
  }

  private shuffleArray<T>(array: T[]): T[] {
    return [...array].sort(() => Math.random() - 0.5);
  }
}


