import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {CvService} from '../../service/cv.service';
import {ProfileName} from '../../model/cv.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  nameData: ProfileName | null = null;
  isLoading = true;
  error: string | null = null;

  isEditing = false;
  isSaving = false;
  formData: ProfileName = { firstName: '', lastName: '' };

  isAboutOpen = true;

  constructor(
    private cvService: CvService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cvService.getName().subscribe({
      next: (data) => {
        this.nameData = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.error = err.message;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  openEdit(): void {
    if (!this.nameData) return;
    this.formData = { ...this.nameData };
    this.isEditing = true;
    this.error = null;
  }

  cancelEdit(): void {
    this.isEditing = false;
  }

  save(): void {
    this.isSaving = true;
    this.error = null;

    this.cvService.saveName(this.formData).subscribe({
      next: (data) => {
        this.nameData = data;
        this.isEditing = false;
        this.isSaving = false;
        this.cdr.detectChanges();
      },
      error: (err: Error) => {
        this.error = err.message;
        this.isSaving = false;
        this.cdr.detectChanges();
      },
    });
  }

  toggleAbout(): void {
    this.isAboutOpen = !this.isAboutOpen;
  }
}
