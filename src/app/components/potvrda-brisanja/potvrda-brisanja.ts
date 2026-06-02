import { Component, inject } from '@angular/core';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-potvrda-brisanja',
  imports: [MatButtonModule],
  templateUrl: './potvrda-brisanja.html',
  styleUrl: './potvrda-brisanja.css',
})
export class PotvrdaBrisanja {
  dialogRef = inject(MatDialogRef<PotvrdaBrisanja>);
  data = inject(MAT_DIALOG_DATA);
  potvrdi() {
    this.dialogRef.close(true);
  }
  otkazi() {
    this.dialogRef.close(false);
  }
}