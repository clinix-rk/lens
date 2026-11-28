import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { provideNativeDateAdapter } from '@angular/material/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { RecordDialogSuggestion } from './record-dialog';
import { PatientRecordsService } from '../../patients/patient-records.service';

describe('RecordDialogSuggestion', () => {
  let component: RecordDialogSuggestion;
  let fixture: ComponentFixture<RecordDialogSuggestion>;
  let mockDialogRef: any;
  let mockRecordsService: any;

  const setupComponent = async (data: any) => {
    mockDialogRef = {
      close: vi.fn()
    };
    mockRecordsService = {
      addSuggestion: vi.fn().mockReturnValue(of({ id: 1, patientId: 1, date: '2026-11-27', suggestionFileId: 10 })),
      updateSuggestionDate: vi.fn().mockReturnValue(of({ id: 1, patientId: 1, date: '2026-11-28', suggestionFileId: 10 })),
      replaceSuggestionFile: vi.fn().mockReturnValue(of({ id: 1, patientId: 1, date: '2026-11-27', suggestionFileId: 11 }))
    };

    await TestBed.configureTestingModule({
      imports: [RecordDialogSuggestion, NoopAnimationsModule],
      providers: [
        provideNativeDateAdapter(),
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: data },
        { provide: PatientRecordsService, useValue: mockRecordsService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RecordDialogSuggestion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  };

  it('should create in add mode and upload a file', async () => {
    await setupComponent({ patientId: 1 });
    expect(component).toBeTruthy();
    expect(component.isEditMode).toBe(false);
    expect(component.canSubmit).toBe(false);

    const file = new File(['pdf-bytes'], 'advice.pdf', { type: 'application/pdf' });
    component.selectedFile = file;
    expect(component.canSubmit).toBe(true);

    component.onSubmit();
    expect(mockRecordsService.addSuggestion).toHaveBeenCalledWith(1, file);
    expect(mockDialogRef.close).toHaveBeenCalled();
  });

  it('should patch date and replace file in edit mode when both change', async () => {
    await setupComponent({
      patientId: 1,
      suggestion: { id: 5, patientId: 1, date: '2026-11-20', suggestionFileId: 9 }
    });
    expect(component.isEditMode).toBe(true);
    expect(component.canSubmit).toBe(false);

    component.suggestionForm.patchValue({ date: new Date(2026, 10, 25) });
    const replacement = new File(['new-bytes'], 'updated.pdf', { type: 'application/pdf' });
    component.selectedFile = replacement;
    expect(component.canSubmit).toBe(true);

    component.onSubmit();
    expect(mockRecordsService.updateSuggestionDate).toHaveBeenCalledWith(1, 5, '2026-11-25');
    expect(mockRecordsService.replaceSuggestionFile).toHaveBeenCalledWith(1, 5, replacement);
    expect(mockDialogRef.close).toHaveBeenCalled();
  });
});
