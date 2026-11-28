import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormField, MatLabel, MatError, MatSuffix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIcon } from '@angular/material/icon';
import { forkJoin, Observable } from 'rxjs';
import { PatientRecordsService } from '../../patients/patient-records.service';
import { Suggestion } from '../../patients/patient-records.model';

export interface SuggestionDialogData {
  patientId: number;
  suggestion?: Suggestion;
}

@Component({
  selector: 'app-record-dialog-suggestion',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormField,
    MatLabel,
    MatError,
    MatSuffix,
    MatInput,
    MatButton,
    MatIconButton,
    MatIcon,
    MatDatepickerModule,
  ],
  templateUrl: './record-dialog.html',
  styleUrl: './record-dialog.scss',
})
export class RecordDialogSuggestion implements OnInit {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<RecordDialogSuggestion>);
  private data = inject<SuggestionDialogData>(MAT_DIALOG_DATA);
  private recordsService = inject(PatientRecordsService);

  suggestionForm!: FormGroup;
  isEditMode = false;
  isSubmitting = false;
  errorMsg: string | null = null;
  maxDate = new Date();

  selectedFile: File | null = null;
  private originalDate = '';

  ngOnInit() {
    this.isEditMode = !!this.data.suggestion;

    const suggestion = this.data.suggestion;
    const initialDate = suggestion?.date ? new Date(suggestion.date) : new Date();
    this.originalDate = suggestion?.date ? this.formatDate(suggestion.date) : '';

    this.suggestionForm = this.fb.group({
      date: [initialDate, this.isEditMode ? [Validators.required] : []],
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    const maxSizeBytes = 10 * 1024 * 1024; // 10 MB
    if (file.size > maxSizeBytes) {
      this.errorMsg = 'File size exceeds the 10 MB limit.';
      input.value = '';
      return;
    }

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const isImage = file.type.startsWith('image/');
    if (!isPdf && !isImage) {
      this.errorMsg = 'Invalid file format. Please select a PDF or image file.';
      input.value = '';
      return;
    }

    this.errorMsg = null;
    this.selectedFile = file;
  }

  clearFile(input?: HTMLInputElement) {
    this.selectedFile = null;
    this.errorMsg = null;
    if (input) {
      input.value = '';
    }
  }

  get canSubmit(): boolean {
    if (this.isSubmitting) return false;
    if (!this.isEditMode) {
      return this.selectedFile !== null;
    }
    if (this.suggestionForm.invalid) return false;
    const currentFormattedDate = this.formatDate(this.suggestionForm.value.date);
    return currentFormattedDate !== this.originalDate || this.selectedFile !== null;
  }

  onSubmit() {
    if (!this.canSubmit) return;

    this.isSubmitting = true;
    this.errorMsg = null;

    if (!this.isEditMode) {
      this.recordsService.addSuggestion(this.data.patientId, this.selectedFile!).subscribe({
        next: (result) => {
          this.isSubmitting = false;
          this.dialogRef.close(result);
        },
        error: (err) => {
          console.error('Failed to upload suggestion', err);
          this.errorMsg = err?.error?.message || 'Failed to upload suggestion document.';
          this.isSubmitting = false;
        },
      });
      return;
    }

    const suggestion = this.data.suggestion!;
    const currentFormattedDate = this.formatDate(this.suggestionForm.value.date);
    const requests: Observable<Suggestion>[] = [];

    if (currentFormattedDate !== this.originalDate) {
      requests.push(
        this.recordsService.updateSuggestionDate(
          this.data.patientId,
          suggestion.id,
          currentFormattedDate,
        ),
      );
    }

    if (this.selectedFile) {
      requests.push(
        this.recordsService.replaceSuggestionFile(
          this.data.patientId,
          suggestion.id,
          this.selectedFile,
        ),
      );
    }

    if (requests.length === 0) {
      this.isSubmitting = false;
      this.dialogRef.close(null);
      return;
    }

    forkJoin(requests).subscribe({
      next: (results) => {
        this.isSubmitting = false;
        this.dialogRef.close(results[results.length - 1]);
      },
      error: (err) => {
        console.error('Failed to update suggestion', err);
        this.errorMsg = err?.error?.message || 'Failed to update suggestion.';
        this.isSubmitting = false;
      },
    });
  }

  private formatDate(date: any): string {
    if (!date) return '';
    const d = date instanceof Date ? date : (typeof date.toDate === 'function' ? date.toDate() : new Date(date));
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  onCancel() {
    this.dialogRef.close(null);
  }
}
