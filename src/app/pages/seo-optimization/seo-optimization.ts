import { Component } from '@angular/core';

interface ServiceFeature {
  icon: string;
  title: string;
  body: string;
}

interface PricingTier {
  flag: string;
  region: string;
  price: string;
  note: string;
}

@Component({
  selector: 'app-seo-optimization',
  standalone: true,
  templateUrl: './seo-optimization.html',
  styleUrls: ['./seo-optimization.scss']
})
export class SeoOptimization {
  readonly contactEmail = 'everyrupeespent@gmail.com';
  readonly mailtoHref =
    `mailto:${this.contactEmail}?subject=${encodeURIComponent('SEO Optimization request')}`;

  readonly features: ServiceFeature[] = [
    {
      icon: '🕷️',
      title: 'Full site crawl',
      body: 'Titles, meta descriptions, headings, canonical tags, image alt text, structured data and Open Graph tags — checked page by page.'
    },
    {
      icon: '⚡',
      title: 'Core Web Vitals',
      body: 'Google PageSpeed scores for mobile and desktop, so you know exactly what is slowing your site down.'
    },
    {
      icon: '🗺️',
      title: 'Crawlability check',
      body: 'robots.txt and sitemap.xml are verified so search engines can actually find and index your pages.'
    },
    {
      icon: '📋',
      title: 'Prioritized action plan',
      body: 'A plain-language report ranked by impact and effort, with ready-to-paste title, meta description and JSON-LD snippets.'
    }
  ];

  readonly pricing: PricingTier[] = [
    { flag: '🇮🇳', region: 'India', price: '₹500', note: 'per website, one-time audit' },
    { flag: '🌍', region: 'International (USD)', price: '$10', note: 'per website, one-time audit' }
  ];
}
