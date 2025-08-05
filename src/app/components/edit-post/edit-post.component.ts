import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PostService } from '../../core/services/post.service';
import { ToastrService } from 'ngx-toastr';
import { IPost } from '../../core/interfaces/ipost';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-post',
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-post.component.html',
  styleUrl: './edit-post.component.scss'
})
export class EditPostComponent {

   @Input() post!: IPost;
  @Output() updated = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  editedContent: string = '';
  editedImageFile!: File;

  constructor(
    private readonly _PostService: PostService,
    private readonly _ToastrService: ToastrService
  ) {}

  ngOnInit() {
    this.editedContent = this.post.body;
  }

  

  onImageChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.editedImageFile = input.files[0];
    }
  }

  submitUpdate() {
    const formData = new FormData();
    formData.append('body', this.editedContent);
    if (this.editedImageFile) {
      formData.append('image', this.editedImageFile);
    }

    this._PostService.updatePost(this.post._id, formData).subscribe({
      next: () => {
        this._ToastrService.success('Post updated successfully');
        this.updated.emit(); // notify parent to reload
      },
      error: () => {
        this._ToastrService.error('Failed to update post');
      }
    });
  }

}
