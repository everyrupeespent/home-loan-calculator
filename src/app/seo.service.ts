import { Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';

declare global {
  interface Window {
    goatcounter?: { count?: (opts: { path: string; event?: boolean }) => void };
  }
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(private meta: Meta) {}

  updateDescription(description: string): void {
    if (!description) return;
    this.meta.updateTag({ name: 'description', content: description });
  }

  updateCanonical(url: string): void {
    let link: HTMLLinkElement | null = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  trackPageview(path: string): void {
    window.goatcounter?.count?.({ path });
  }

  trackEvent(name: string): void {
    window.goatcounter?.count?.({ path: name, event: true });
  }
}
