import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

// Client hydration is intentionally not enabled: this app has third-party
// scripts (Chart.js canvases, GoatCounter's visitor badge) that mutate the
// DOM outside Angular's control, which breaks hydration's DOM reconciliation.
// The prerendered HTML is still served for the first paint/crawlers; the
// client then does a normal (non-hydrated) bootstrap on top of it.
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
  ]
};
