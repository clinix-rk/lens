import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';
import { PrintDetailsDialog } from './print-details-dialog';

describe('PrintDetailsDialog', () => {
  let component: PrintDetailsDialog;
  let fixture: ComponentFixture<PrintDetailsDialog>;
  let dialogRef: { close: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    dialogRef = { close: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [PrintDetailsDialog],
      providers: [{ provide: MatDialogRef, useValue: dialogRef }],
    }).compileComponents();

    fixture = TestBed.createComponent(PrintDetailsDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close with form values on generate', () => {
    component.form.setValue({
      doctorName: 'Dr. Smith',
      treatmentDetail: 'Root canal',
      medicalCondition: 'Blood Thinner',
    });

    component.onGenerate();

    expect(dialogRef.close).toHaveBeenCalledWith({
      doctorName: 'Dr. Smith',
      treatmentDetail: 'Root canal',
      medicalCondition: 'Blood Thinner',
    });
  });

  it('should close with empty values when generate is clicked on blank form', () => {
    component.onGenerate();

    expect(dialogRef.close).toHaveBeenCalledWith({
      doctorName: '',
      treatmentDetail: '',
      medicalCondition: '',
    });
  });
});
