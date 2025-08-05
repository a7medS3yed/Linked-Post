import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-photo-modal',
  standalone: true,
  template: `
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div class="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
        <h2 class="text-lg font-bold mb-4">Change Profile Photo</h2>
        <input type="file" (change)="onPhotoChange($event)" class="mb-4 w-full" />
        <div class="flex justify-end gap-2">
          <button (click)="onClose.emit()" class="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">Cancel</button>
          <button (click)="onSubmit.emit()" class="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>
  `
})
export class PhotoModalComponent {
  @Output() onPhotoSelected = new EventEmitter<Event>();
  @Output() onSubmit = new EventEmitter<void>();
  @Output() onClose = new EventEmitter<void>();

  onPhotoChange(event: Event) {
    this.onPhotoSelected.emit(event);
  }
}
