import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';

export interface PrescriptionPrintDetailsResult {
  doctorName?: string;
  treatmentDetail?: string;
  medicalCondition?: string;
}

@Component({
  selector: 'app-print-details-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatButton,
  ],
  templateUrl: './print-details-dialog.html',
  styleUrl: './print-details-dialog.scss',
})
export class PrintDetailsDialog {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<PrintDetailsDialog, PrescriptionPrintDetailsResult | null>);

  readonly form = this.fb.nonNullable.group({
    doctorName: [''],
    treatmentDetail: [''],
    medicalCondition: [''],
  });

  onGenerate(): void {
    const { doctorName, treatmentDetail, medicalCondition } = this.form.getRawValue();
    this.dialogRef.close({
      doctorName: doctorName.trim(),
      treatmentDetail: treatmentDetail.trim(),
      medicalCondition: medicalCondition.trim(),
    });
  }
}
