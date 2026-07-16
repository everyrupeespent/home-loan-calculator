import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta } from '@angular/platform-browser';

declare global {
  interface Window {
    goatcounter?: { count?: (opts: { path: string; event?: boolean }) => void };
  }
}

export interface SoftwareAppJsonLd {
  name: string;
  description: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(private meta: Meta, @Inject(DOCUMENT) private doc: Document) {}

  updateDescription(description: string): void {
    if (!description) return;
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'twitter:description', content: description });
  }

  updateTitleTags(title: string): void {
    if (!title) return;
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'twitter:title', content: title });
  }

  updateCanonical(url: string): void {
    let link: HTMLLinkElement | null = this.doc.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
    this.meta.updateTag({ property: 'og:url', content: url });
  }

  updateSoftwareAppJsonLd(data: SoftwareAppJsonLd): void {
    const id = 'page-software-app-jsonld';
    let script = this.doc.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = this.doc.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      this.doc.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: data.name,
      description: data.description,
      url: data.url,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }
    });
  }

  updateFaqJsonLd(items: FaqItem[]): void {
    const id = 'page-faq-jsonld';
    const existing = this.doc.getElementById(id) as HTMLScriptElement | null;
    if (items.length === 0) {
      existing?.remove();
      return;
    }
    const script = existing ?? this.doc.createElement('script');
    if (!existing) {
      script.id = id;
      script.type = 'application/ld+json';
      this.doc.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer }
      }))
    });
  }

  trackPageview(path: string): void {
    this.doc.defaultView?.goatcounter?.count?.({ path });
  }

  trackEvent(name: string): void {
    this.doc.defaultView?.goatcounter?.count?.({ path: name, event: true });
  }
}
