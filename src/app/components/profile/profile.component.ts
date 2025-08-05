import { ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { PostService } from '../../core/services/post.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IPost } from '../../core/interfaces/ipost';
import { CommonModule, DatePipe } from '@angular/common';
import { UserService } from '../../core/services/user.service';
import { ToastrService } from 'ngx-toastr';
import { NavbarComponent } from '../navbar/navbar.component';
import { CommentComponent } from '../comment/comment.component';
import { UserData } from '../../core/interfaces/iuser';
import { FlagService } from '../../core/services/flag.service';
import e from 'express';
import { EditPostComponent } from '../edit-post/edit-post.component';

@Component({
  selector: 'app-profile',
  imports: [FormsModule, DatePipe, CommentComponent, NavbarComponent, CommonModule, EditPostComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit, OnDestroy {
  postSub!: Subscription;
  userSub!: Subscription;
  posts = signal<IPost[]>([]);
  savedFile !: File;
  postContent!: string;
  showModal = false;
  imageFile!: File;
  userInfo = signal<UserData>({
    _id: '',
    name: '',
    email: '',
    dateOfBirth: '',
    gender: '',
    photo: ''
  });

  constructor(private readonly _PostService: PostService,
    private readonly _ActivatedRoute: ActivatedRoute,
    private readonly _UserService: UserService,
    private readonly _ToastrService: ToastrService,
    private readonly _FlagService: FlagService,
    private readonly cdr: ChangeDetectorRef
  ) { }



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
        //this.loadPosts(); // Reload posts to include the new one

        // ✅ Hide modal after creation
        const modal = document.getElementById('authentication-modal');
        modal?.classList.add('hidden');
      }

    })
  }

  ngOnInit(): void {
    this.loadData();
  }

  ngOnDestroy(): void {
    this.postSub?.unsubscribe();
    this.userSub?.unsubscribe();
  }


  onFileSelected(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      this.imageFile = target.files[0];
    }
  }

  uploadImage() {

    if (!this.imageFile) return;

    const formData = new FormData();
    formData.append('photo', this.imageFile);

    this._UserService.uploadPhoto(formData).subscribe({
      next: (res) => {

        this.loadData();
        this._ToastrService.success('Image uploaded successfully');
        this.imageFile = null as any;

      }
    });

    this.showModal = false;
  }

  loadData() {
    this.postSub = this._PostService.getUserPost(40, this._ActivatedRoute.snapshot.params['id']).subscribe({
      next: (response) => {
        console.log(response.posts);
        
        this.posts.set(response.posts);
        this._FlagService.flag = true;

      }
    })

    this.userSub = this._UserService.getUserData().subscribe({
      next: res => {
        this.userInfo.set(res.user);
      }
    })
  }

  showMenu = false;
openedMenuId: string | null = null;

toggleMenu(postId: string, event?: Event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  
  
  this.openedMenuId = this.openedMenuId === postId ? null : postId;
  this.cdr.detectChanges();
}

// editedPostId: string | null = null;
// editedPostContent: string = '';
// editedPostImage!: File;

// startEdit(post: IPost) {
//   this.editedPostId = post._id;
//   this.editedPostContent = post.body;
// }

// onEditImageChange(event: Event) {
//   const input = event.target as HTMLInputElement;
//   if (input.files && input.files.length > 0) {
//     this.editedPostImage = input.files[0];
//   }
// }

editedPostId: string | null = null;

startEdit(post: IPost) {
  this.editedPostId = post._id;
}

onPostUpdated() {
  this.editedPostId = null;
  this.loadData(); // reload posts
}

  onUpdate() {
  //    if (!this.editedPostId) return;

  // const formData = new FormData();
  // formData.append('body', this.editedPostContent);
  // if (this.editedPostImage) {
  //   formData.append('image', this.editedPostImage);
  // }

  // this._PostService.updatePost(this.editedPostId, formData).subscribe({
  //   next: (res) => {
  //     this._ToastrService.success('Post updated successfully');
  //     this.editedPostId = null;
  //     this.editedPostContent = '';
  //     this.editedPostImage = null as any;

  //     this.loadData(); // reload posts
  //   },
  //   error: (err) => {
  //     this._ToastrService.error('Update failed');
  //     console.error(err);
  //   }
  // });
  }

  onDelete() {
    this.showMenu = false;
    this._PostService.deletePost(this.openedMenuId!).subscribe({
      next: (res) => {
        this._ToastrService.success('Post deleted successfully');
        this.posts.set(this.posts().filter(post => post._id !== this.openedMenuId));
        this.openedMenuId = null; // Reset opened menu after deletion
        this.cdr.detectChanges(); // Ensure view updates
      }
    })
  }

  // Close menu when clicking outside
  @HostListener('document:click', ['$event'])
handleClickOutside(event: MouseEvent) {
  const target = event.target as HTMLElement;
  if (!target.closest('.relative')) { // Check for the parent container instead
    this.openedMenuId = null;
    this.cdr.detectChanges();
  }
}


}
