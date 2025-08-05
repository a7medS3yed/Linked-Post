import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div class="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
        <h2 class="text-lg font-bold mb-4">Create New Post</h2>
        <textarea [(ngModel)]="postContent" placeholder="What's on your mind?"
                  class="w-full p-3 border border-gray-300 rounded mb-4 resize-none min-h-[120px] focus:outline-none focus:ring"></textarea>
        <input type="file" (change)="onFileSelected.emit($event)" class="mb-4 w-full" />
        <div class="flex justify-end gap-2">
          <button (click)="onClose.emit()" class="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
          <button (click)="onSubmit.emit()" class="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Post</button>
        </div>
      </div>
    </div>
  `
})
export class PostModalComponent {
  @Input() postContent = '';
  @Output() postContentChange = new EventEmitter<string>();
  @Output() onFileSelected = new EventEmitter<Event>();
  @Output() onSubmit = new EventEmitter<void>();
  @Output() onClose = new EventEmitter<void>();
}
