import { Component, ElementRef, HostListener, Inject, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd, ActivatedRouteSnapshot } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SeoService } from './seo.service';

export interface NavItem {
  path:  string;
  label: string;
  icon:  string;
}

export interface NavCategory {
  key:   string;
  label: string;
  icon:  string;
  items: NavItem[];
}

const NAV_CATEGORIES: NavCategory[] = [
  {
    key: 'loan', label: 'Loan Calculators', icon: '🏦', items: [
      { path: '/home-loan',     label: 'Home Loan EMI',     icon: '🏠' },
      { path: '/personal-loan', label: 'Personal Loan EMI', icon: '💳' },
      { path: '/car-loan',      label: 'Car Loan EMI',      icon: '🚗' }
    ]
  },
  {
    key: 'deposits', label: 'Deposits & Savings', icon: '💰', items: [
      { path: '/ppf', label: 'PPF', icon: '🏦' },
      { path: '/ssy', label: 'SSY', icon: '👧' },
      { path: '/fd',  label: 'FD',  icon: '🏦' },
      { path: '/rd',  label: 'RD',  icon: '🔁' }
    ]
  },
  {
    key: 'retirement', label: 'Retirement Planning', icon: '🧓', items: [
      { path: '/epf',  label: 'EPF',  icon: '🏢' },
      { path: '/nps',  label: 'NPS',  icon: '🧓' },
      { path: '/fire', label: 'FIRE', icon: '🔥' }
    ]
  },
  {
    key: 'mutual-fund', label: 'Mutual Fund Calculators', icon: '📈', items: [
      { path: '/lumpsum', label: 'Lumpsum', icon: '💰' },
      { path: '/sip',     label: 'SIP',     icon: '📈' },
      { path: '/stp',     label: 'STP',     icon: '🔄' },
      { path: '/swp',     label: 'SWP',     icon: '📤' }
    ]
  },
  {
    key: 'growth-tools', label: 'Growth & Planning Tools', icon: '📐', items: [
      { path: '/cagr',      label: 'CAGR',      icon: '📐' },
      { path: '/inflation', label: 'Inflation', icon: '🎈' }
    ]
  },
  {
    key: 'tax-insurance', label: 'Tax & Insurance', icon: '🧾', items: [
      { path: '/term-insurance', label: 'Term Insurance', icon: '🛡️' },
      { path: '/income-tax',     label: 'Income Tax',     icon: '🧾' },
      { path: '/hra',            label: 'HRA Exemption',  icon: '🏙️' }
    ]
  }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  readonly currentYear = new Date().getFullYear();
  readonly navCategories = NAV_CATEGORIES;

  mobileMenuOpen = false;
  calcMenuOpen = false;
  activeCategory: string | null = null;

  constructor(
    private router: Router,
    private seo: SeoService,
    private elRef: ElementRef,
    @Inject(DOCUMENT) private doc: Document
  ) {}

  ngOnInit(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => {
        let snapshot: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
        while (snapshot.firstChild) snapshot = snapshot.firstChild;
        const description = snapshot.data['description'] as string | undefined;
        const canonicalUrl = this.toCanonicalUrl(e.urlAfterRedirects);
        if (description) this.seo.updateDescription(description);
        if (snapshot.title) this.seo.updateTitleTags(snapshot.title);
        this.seo.updateCanonical(canonicalUrl);
        if (snapshot.title && description) {
          this.seo.updateSoftwareAppJsonLd({
            name: snapshot.title.replace(' | Every Rupee Spent', '').split(' - ')[0],
            description,
            url: canonicalUrl
          });
        }
        this.seo.trackPageview(e.urlAfterRedirects);
        this.closeMenus();

        const faqItems = Array.from(this.doc.querySelectorAll('.faq-item'))
          .map(el => ({
            question: el.querySelector('h3')?.textContent?.trim() ?? '',
            answer: el.querySelector('p')?.textContent?.trim() ?? ''
          }))
          .filter(item => item.question && item.answer);
        this.seo.updateFaqJsonLd(faqItems);
      });
  }

  // The site is served from S3, which 302s a path without a trailing slash to
  // the slash version. Canonical tags must point straight at the URL that
  // actually returns 200, regardless of which form was navigated to.
  private toCanonicalUrl(urlAfterRedirects: string): string {
    const [pathAndQuery, fragment] = urlAfterRedirects.split('#');
    const [path, query] = pathAndQuery.split('?');
    const normalizedPath = path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
    return `https://everyrupeespent.com${normalizedPath}${query ? '?' + query : ''}${fragment ? '#' + fragment : ''}`;
  }

  private categoryForCurrentRoute(): string | null {
    const url = this.router.url;
    const category = this.navCategories.find(c =>
      c.items.some(i => url === i.path || url.startsWith(`${i.path}?`))
    );
    return category ? category.key : null;
  }

  isCalculatorRouteActive(): boolean {
    return this.categoryForCurrentRoute() !== null;
  }

  isCategoryActive(categoryKey: string): boolean {
    return this.categoryForCurrentRoute() === categoryKey;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    this.calcMenuOpen = false;
    this.activeCategory = null;
  }

  toggleCalcMenu(event: Event): void {
    event.stopPropagation();
    this.calcMenuOpen = !this.calcMenuOpen;
    this.activeCategory = this.calcMenuOpen ? this.categoryForCurrentRoute() : null;
  }

  openCategory(event: Event, categoryKey: string): void {
    event.stopPropagation();
    this.activeCategory = categoryKey;
  }

  backToCategories(event: Event): void {
    event.stopPropagation();
    this.activeCategory = null;
  }

  onMathGamesClick(): void {
    this.seo.trackEvent('math-games-nav-click');
    this.closeMenus();
  }

  closeMenus(): void {
    this.mobileMenuOpen = false;
    this.calcMenuOpen = false;
    this.activeCategory = null;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (this.calcMenuOpen && !(this.elRef.nativeElement as HTMLElement).querySelector('.nav-dropdown')?.contains(event.target as Node)) {
      this.calcMenuOpen = false;
      this.activeCategory = null;
    }
  }
}
