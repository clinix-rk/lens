import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { Suggestions } from './suggestions';
import { PatientRecordsService } from '../patients/patient-records.service';
import { ConfirmationService } from '../../core/services/confirmation.service';
import { PdfService } from '../../core/services/pdf.service';

describe('Suggestions', () => {
  let component: Suggestions;
  let fixture: ComponentFixture<Suggestions>;
  let mockRecordsService: any;
  let mockPdfService: any;
  let mockConfirmationService: any;
  let mockDialog: any;

  beforeEach(async () => {
    mockRecordsService = {
      getSuggestionsByPatientId: vi.fn().mockReturnValue(of({
        success: true,
        message: '',
        data: {
          items: [{ id: 10, patientId: 1, date: '2026-11-27', suggestionFileId: 42 }],
          pageNumber: 0,
          pageSize: 5,
          totalElements: 1,
          totalPages: 1,
          isLast: true
        },
        meta: { timestamp: '' }
      })),
      deleteSuggestion: vi.fn().mockReturnValue(of(void 0))
    };

    mockPdfService = {
      openSuggestionPdf: vi.fn()
    };

    mockConfirmationService = {
      confirm: vi.fn().mockReturnValue(of(true))
    };

    mockDialog = {
      open: vi.fn().mockReturnValue({ afterClosed: () => of(null) })
    };

    await TestBed.configureTestingModule({
      imports: [Suggestions, NoopAnimationsModule],
      providers: [
        { provide: PatientRecordsService, useValue: mockRecordsService },
        { provide: PdfService, useValue: mockPdfService },
        { provide: ConfirmationService, useValue: mockConfirmationService },
        { provide: MatDialog, useValue: mockDialog }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Suggestions);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('patientId', 1);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create and load suggestions', () => {
    expect(component).toBeTruthy();
    expect(mockRecordsService.getSuggestionsByPatientId).toHaveBeenCalledWith(1, 1, 5, '');
    expect(component.items().length).toBe(1);
  });

  it('should open suggestion PDF viewer on view click', () => {
    const suggestion = component.items()[0];
    component.onView(suggestion);
    expect(mockPdfService.openSuggestionPdf).toHaveBeenCalledWith(1, 10);
  });

  it('should delete suggestion after confirmation', () => {
    const suggestion = component.items()[0];
    component.onDelete(suggestion);
    expect(mockConfirmationService.confirm).toHaveBeenCalled();
    expect(mockRecordsService.deleteSuggestion).toHaveBeenCalledWith(1, 10);
  });
});
