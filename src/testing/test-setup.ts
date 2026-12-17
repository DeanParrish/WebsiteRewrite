import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideRouter } from '@angular/router';

import { NavbarComponent } from '../app/elements/navbar/navbar.component';
import { SharedModule } from '../app/shared/shared.module';

/** Modules most components need when created in a unit test. */
export const testImports = [SharedModule];

/** Providers that stand in for the app's root setup in unit tests (no network calls). */
export const testProviders = [
  provideRouter([]),
  provideHttpClientTesting(),
  provideFirebaseApp(() =>
    initializeApp({ apiKey: 'test-api-key', projectId: 'demo-test', appId: '1:1:web:1' }),
  ),
  provideAuth(() => getAuth()),
  NavbarComponent,
  { provide: MAT_DIALOG_DATA, useValue: {} },
  { provide: MatDialogRef, useValue: { close: () => {} } },
];
