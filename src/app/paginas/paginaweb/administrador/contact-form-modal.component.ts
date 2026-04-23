import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';


@Component({
  selector: 'app-contact-form-modal',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatSlideToggleModule],
  templateUrl: './contact-form-modal.html',
})
export class ContactFormModalComponent {
  constructor(private dialogRef: MatDialogRef<ContactFormModalComponent>) {}

  close() {
    this.dialogRef.close();
  }a
}
