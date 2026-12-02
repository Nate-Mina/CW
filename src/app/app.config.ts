import {
  ApplicationConfig,
  ErrorHandler,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';

export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    const message = (error as { message?: string })?.message || (typeof error === 'string' ? error : '');
    if (message.includes('Script error') || message.includes('Script error.')) {
      return;
    }
    console.error('Unhandled application error:', error);
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {provide: ErrorHandler, useClass: GlobalErrorHandler},
  ],
};

