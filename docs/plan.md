# Implementation Plan: API Layer & UI Alignment for Patient Upload and Suggestions

This document outlines the detailed implementation strategy to update Clinix to match the OpenAPI specification in [clinix-openapi-spec.yaml](file:///mnt/personal/Projects/Clinix-Angular-lens/docs/clinix-openapi-spec.yaml), focusing on Patient File Management and the redesigned Suggestions workflow.

---

## 1. Goal Description

Align the frontend application with the updated backend API specifications in `docs/clinix-openapi-spec.yaml`:
1. **Patient File Management**:
   - Retire legacy `/files/*` paths.
   - Utilize `/patients/{patientId}/upload` (POST, multipart `file`), `/patients/{patientId}/download` (POST, blob), and `/patients/{patientId}/delete-file` (DELETE).
2. **Redesigned Suggestions System**:
   - The Suggestion model now solely consists of `id`, `date`, `patientId`, `suggestionFileId`, `createdAt`, and `updatedAt`. (Fields such as `type`, `details`, `cost`, and `status` are removed).
   - **Creation**: Users upload a document (PDF or image). The date is automatically assigned by the backend; no date input is provided upon creation.
   - **Update**: An edit dialog allows changing the date and/or replacing the document. If the date changed, the UI issues `PATCH /patients/{patientId}/suggestions/{id}/date?date={date}`. If a new file was uploaded, the UI issues `PATCH /patients/{patientId}/suggestions/{id}/replace-file`.
   - **Deletion**: Triggers `DELETE /patients/{patientId}/suggestions/{id}`.
   - **Table View**: Displays Date and a View Document button (which opens the PDF dialog displaying the suggestion file via `GET /patients/{patientId}/suggestions/{id}/file`), alongside Edit and Delete actions.

---

## 2. User Review Required

> [!IMPORTANT]
> **Suggestion Schema Simplification**:
> - The Suggestion model has been stripped of `type`, `details`, `cost`, and `status`.
> - All associated form controls, table columns, and category lookups for suggestions will be removed.

> [!NOTE]
> **Accepted File Formats**:
> - Suggestions accept PDF documents and images (`.pdf,image/*`).
> - Patient documents accept PDF files.

---

## 3. Architecture & Flow Diagram

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as Suggestions Component
    participant Dialog as Suggestion Dialog
    participant Svc as PatientRecordsService
    participant API as ApiClientService
    participant Backend as Backend Server

    Note over User,Backend: Suggestion Creation
    User->>UI: Click "+ Add Suggestion"
    UI->>Dialog: Open Add Dialog (File picker)
    User->>Dialog: Select PDF / Image & click "Upload"
    Dialog->>Svc: addSuggestion(patientId, file)
    Svc->>API: createSuggestion(patientId, file)
    API->>Backend: POST /patients/{patientId}/suggestions (FormData: file)
    Backend-->>API: 201 Created (id, date, suggestionFileId)
    API-->>Svc-->>Dialog-->>UI: Reload table

    Note over User,Backend: View Suggestion File
    User->>UI: Click "View Document"
    UI->>API: openSuggestionPdf(patientId, suggestionId)
    API->>Backend: GET /patients/{patientId}/suggestions/{id}/file
    Backend-->>API: File Blob
    API-->>User: Display in embedded viewer dialog

    Note over User,Backend: Suggestion Update
    User->>UI: Click "Edit"
    UI->>Dialog: Open Edit Dialog (Datepicker & optional Replace File)
    User->>Dialog: Changes Date and/or selects new File
    alt Date changed
        Dialog->>API: PATCH /patients/{patientId}/suggestions/{id}/date?date=...
    end
    alt File changed
        Dialog->>API: PATCH /patients/{patientId}/suggestions/{id}/replace-file (FormData)
    end
    API-->>UI: Reload table
```

---

## 4. Proposed Changes

### Core API Layer & Models

#### [MODIFY] [api.types.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/core/api/api.types.ts)
- Update `SuggestionResponse`:
  ```typescript
  export interface SuggestionResponse {
    id?: number;
    date?: string;
    patientId?: number;
    suggestionFileId?: number;
    createdAt?: string;
    updatedAt?: string;
  }
  ```
- Add request and file upload interfaces:
  ```typescript
  export interface CreateSuggestionRequest {
    file: File;
  }
  export interface ReplaceSuggestionFileRequest {
    file: File;
  }
  export interface PatientFileUploadResponse {
    id?: number;
    originalName?: string;
    storedName?: string;
    mimeType?: string;
    size?: number;
    createdAt?: string;
    updatedAt?: string;
  }
  ```

#### [MODIFY] [api-client.service.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/core/api/api-client.service.ts)
- Define new `ApiRoute` entries:
  - `uploadPatientFile`: `POST /patients/{patientId}/upload`
  - `downloadPatientFile`: `POST /patients/{patientId}/download`
  - `deletePatientFile`: `DELETE /patients/{patientId}/delete-file`
  - `getAllSuggestions`: `GET /patients/{patientId}/suggestions`
  - `createSuggestion`: `POST /patients/{patientId}/suggestions`
  - `getSuggestionById`: `GET /patients/{patientId}/suggestions/{id}`
  - `getSuggestionFile`: `GET /patients/{patientId}/suggestions/{id}/file`
  - `replaceSuggestionFile`: `PATCH /patients/{patientId}/suggestions/{id}/replace-file`
  - `updateSuggestionDate`: `PATCH /patients/{patientId}/suggestions/{id}/date`
  - `deleteSuggestionById`: `DELETE /patients/{patientId}/suggestions/{id}`
- Implement typed methods:
  - `uploadPatientFile(patientId: number, file: File): Observable<ApiResponse<PatientFileUploadResponse>>`
  - `downloadPatientFile(patientId: number): Observable<Blob>`
  - `deletePatientFile(patientId: number): Observable<void>`
  - `getPatientPdfUrl(patientId: number): string`
  - `getAllSuggestions(queryParams: { pageNo?: number; pageSize?: number }, pathParams: { patientId: number })`
  - `createSuggestion(patientId: number, file: File): Observable<ApiResponseSuggestionResponse>`
  - `updateSuggestionDate(patientId: number, id: number, date: string): Observable<ApiResponseSuggestionResponse>`
  - `replaceSuggestionFile(patientId: number, id: number, file: File): Observable<ApiResponseSuggestionResponse>`
  - `getSuggestionFileUrl(patientId: number, id: number): string`
  - `getSuggestionFile(patientId: number, id: number): Observable<Blob>`
  - `deleteSuggestionById(patientId: number, id: number): Observable<void>`

---

### PDF & Document Viewer Services

#### [MODIFY] [pdf.service.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/core/services/pdf.service.ts)
- Update `openPatientPdf(patientId: number)`:
  - Build URL with `apiClient.getPatientPdfUrl(patientId)`.
  - Pass `{ method: 'POST' }` and `patientId` for deletion.
- Add `openSuggestionPdf(patientId: number, suggestionId: number)`:
  - Build URL with `apiClient.getSuggestionFileUrl(patientId, suggestionId)`.
  - Open PDF viewer using `GET` with document title `suggestion-${suggestionId}.pdf`.

#### [MODIFY] [pdf-viewer-dialog.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/shared/components/pdf-viewer-dialog/pdf-viewer-dialog.ts)
- Update `PdfViewerData` to accept `patientId?: number`.
- On removal, invoke `this.patientService.deletePatientFile(this.data.patientId!)`.

---

### Patient Features

#### [MODIFY] [patient.service.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/patients/patient.service.ts)
- Delegate file operations to new endpoints:
  ```typescript
  uploadPatientFile(patientId: number, file: File): Observable<any> {
    return this.api.uploadPatientFile(patientId, file);
  }

  downloadPatientFile(patientId: number): Observable<Blob> {
    return this.api.downloadPatientFile(patientId);
  }

  deletePatientFile(patientId: number): Observable<void> {
    return this.api.deletePatientFile(patientId);
  }
  ```

#### [MODIFY] [patient-detail.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/patients/patient-detail/patient-detail.ts)
- Adapt `checkPatientFile` to query `downloadPatientFile(id)` (or handle 200/404).
- Update `onPdfClick()` to open via `pdfService.openPatientPdf(currentPatient.id)`.

---

### Suggestions Module

#### [MODIFY] [patient-records.model.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/patients/patient-records.model.ts)
- Update `Suggestion` model:
  ```typescript
  export interface Suggestion {
    id: number;
    patientId: number;
    date: string; // YYYY-MM-DD
    suggestionFileId?: number;
    createdAt?: string;
    updatedAt?: string;
  }
  ```

#### [MODIFY] [patient-records.service.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/patients/patient-records.service.ts)
- Simplify suggestion mapping in `mapSuggestionResponse`.
- Remove category fetching overhead in `getSuggestionsByPatientId`.
- Add:
  - `addSuggestion(patientId: number, file: File): Observable<Suggestion>`
  - `updateSuggestionDate(patientId: number, id: number, date: string): Observable<Suggestion>`
  - `replaceSuggestionFile(patientId: number, id: number, file: File): Observable<Suggestion>`
  - `deleteSuggestion(patientId: number, id: number): Observable<void>`

#### [MODIFY] [record-dialog.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/suggestions/record-dialog/record-dialog.ts) & [record-dialog.html](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/suggestions/record-dialog/record-dialog.html)
- **Add Mode**:
  - File picker accepting `.pdf,image/*`.
  - Shows selected file name and size.
  - Explanatory note: "Date will be recorded automatically by backend upon upload."
  - Upload action button.
- **Edit Mode**:
  - Datepicker prefilled with current date.
  - Optional file picker to replace existing file.
  - On submit:
    - If date changed, call `updateSuggestionDate`.
    - If file changed, call `replaceSuggestionFile`.
    - Wait for all requested patches to complete before closing.

#### [MODIFY] [suggestions.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/suggestions/suggestions.ts) & [suggestions.html](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/suggestions/suggestions.html)
- Redesign Table Header:
  - `Date`
  - `Suggestion Document`
  - `Actions`
- Row Content:
  - Formatted Date (`mediumDate`).
  - "View Document" button with `picture_as_pdf` or `visibility` icon, which invokes `pdfService.openSuggestionPdf(patientId, suggestion.id)`.
  - Edit button: opens `RecordDialogSuggestion` in edit mode.
  - Delete button: opens confirmation and invokes `deleteSuggestion(patientId, suggestion.id)`.
- Header button:
  - "+ Add Suggestion" opens `RecordDialogSuggestion` in upload mode.

---

### Tests

#### [MODIFY] [record-dialog.spec.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/suggestions/record-dialog/record-dialog.spec.ts)
- Test adding suggestion with file upload.
- Test editing suggestion date via `updateSuggestionDate`.
- Test replacing suggestion file via `replaceSuggestionFile`.

#### [MODIFY] [suggestions.spec.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/suggestions/suggestions.spec.ts)
- Test table rows rendering and View Document button triggering `openSuggestionPdf`.
- Test edit and delete workflows.

#### [MODIFY] [patient.service.spec.ts](file:///mnt/personal/Projects/Clinix-Angular-lens/src/app/features/patients/patient.service.spec.ts)
- Verify `uploadPatientFile`, `downloadPatientFile`, and `deletePatientFile` calls.

---

## 5. Verification Plan

### Automated Verification
```bash
# Verify unit tests
npm test -- --watch=false

# Verify build
npm run build
```

### Manual Verification Steps
1. **Patient PDF Upload / View / Delete**:
   - Navigate to `/patients/:id`.
   - Test PDF upload -> verify state switches to "View PDF".
   - Test viewing PDF -> verify embedded dialog displays PDF via `POST /patients/{patientId}/download`.
   - Test deleting PDF -> verify `DELETE /patients/{patientId}/delete-file` is executed and UI resets to "Upload PDF".
2. **Suggestions Creation**:
   - Navigate to Patient Details -> Suggestions tab.
   - Click "Add Suggestion" -> select a PDF or image file -> click Upload.
   - Verify item is created and listed in table with current date.
3. **Suggestions View**:
   - Click "View Document" on the suggestion row.
   - Verify dialog opens displaying document from `GET /patients/{patientId}/suggestions/{id}/file`.
4. **Suggestions Update**:
   - Click "Edit" on a suggestion row.
   - Change date -> click "Save Changes" -> verify `PATCH /patients/{patientId}/suggestions/{id}/date?date=...` updates the date.
   - Click "Edit" -> choose a new file -> click "Save Changes" -> verify `PATCH /patients/{patientId}/suggestions/{id}/replace-file` updates the file.
5. **Suggestions Delete**:
   - Click "Delete" on a suggestion row -> confirm -> verify row is deleted via `DELETE /patients/{patientId}/suggestions/{id}`.
