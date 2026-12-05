import { TestBed } from '@angular/core/testing';
import { readFileSync } from 'node:fs';
import { SiteHeader } from './site-header';
import { ThemeService } from '../../theme/theme.service';

describe('SiteHeader', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('renders both dark and light downsized logos for CSS-driven first-paint theme switching', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();

    const brand: HTMLAnchorElement = fixture.nativeElement.querySelector('a.brand');
    expect(brand.getAttribute('aria-label')).toBe('Codening — back to top');

    const darkImg: HTMLImageElement = fixture.nativeElement.querySelector('img.logo-for-dark');
    const lightImg: HTMLImageElement = fixture.nativeElement.querySelector('img.logo-for-light');
    expect(darkImg.getAttribute('src')).toContain('codening-full-logo-light.webp');
    expect(lightImg.getAttribute('src')).toContain('codening-full-logo-dark.webp');
    expect(darkImg.getAttribute('width')).toBe('360');
    expect(darkImg.getAttribute('height')).toBe('76');
    expect(darkImg.getAttribute('alt')).toBe('');
    expect(lightImg.getAttribute('alt')).toBe('');

    const scss = readFileSync('src/app/sections/site-header/site-header.scss', 'utf8');
    expect(scss).toContain(":host-context([data-theme='daylight-cyan']) .brand img.logo-for-dark");
    expect(scss).toContain(":host-context([data-theme='daylight-cyan']) .brand img.logo-for-light");
  });

  it('links to every page section and directs the CTA to #contact', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();

    const hrefs = [...fixture.nativeElement.querySelectorAll('a[href]')].map(
      (a: HTMLAnchorElement) => a.getAttribute('href'),
    );
    expect(hrefs).toContain('#services');
    expect(hrefs).toContain('#process');
    expect(hrefs).toContain('#about');
    expect(hrefs).toContain('#faq');
    expect(hrefs).toContain('#contact');

    const cta = fixture.nativeElement.querySelector('app-cta-link a') as HTMLAnchorElement;
    expect(cta.getAttribute('href')).toBe('#contact');
  });

  it('offers a sun icon on dark themes that switches to the light theme', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const toggle = compiled.querySelector('button.theme-toggle') as HTMLButtonElement;
    expect(toggle.getAttribute('aria-label')).toBe('Switch to light theme');
    expect(toggle.querySelector('circle')).not.toBeNull();

    toggle.click();
    fixture.detectChanges();

    expect(TestBed.inject(ThemeService).theme()).toBe('daylight-cyan');
    expect(
      (compiled.querySelector('button.theme-toggle') as HTMLButtonElement).getAttribute(
        'aria-label',
      ),
    ).toBe('Switch to dark theme');
  });

  it('shows a moon icon on light themes', () => {
    TestBed.inject(ThemeService).setTheme('daylight-cyan');
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();

    const toggle = fixture.nativeElement.querySelector('button.theme-toggle');
    expect(toggle.getAttribute('aria-label')).toBe('Switch to dark theme');
    expect(toggle.querySelector('circle')).toBeNull();
  });

  it('discloses the nav from the hamburger button on narrow screens', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const nav = compiled.querySelector('nav#site-nav') as HTMLElement;
    expect(nav.getAttribute('data-open')).toBe('false');

    const button = compiled.querySelector('app-menu-button button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(nav.getAttribute('data-open')).toBe('true');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(nav.getAttribute('data-open')).toBe('false');
  });

  it('slides the nav in as a drawer over a scrim below the narrow breakpoint', () => {
    const scss = readFileSync('src/app/sections/site-header/site-header.scss', 'utf8');
    expect(scss).toMatch(/@media \(max-width: 52rem\)[\s\S]*?nav \{[\s\S]*?position: fixed/);
    expect(scss).toMatch(/transform: translateX\(100%\)/);
    expect(scss).toMatch(/nav\[data-open='true'\][\s\S]*?transform: translateX\(0\)/);
    expect(scss).toMatch(/\.nav-backdrop \{[\s\S]*?position: fixed/);
    expect(scss).toMatch(/background: var\(--scrim\)/);
  });

  it('closes the drawer when the scrim or a nav link is tapped', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('app-menu-button button') as HTMLButtonElement;
    const nav = compiled.querySelector('nav#site-nav') as HTMLElement;

    button.click();
    fixture.detectChanges();
    (compiled.querySelector('.nav-backdrop') as HTMLElement).click();
    fixture.detectChanges();
    expect(nav.getAttribute('data-open')).toBe('false');

    button.click();
    fixture.detectChanges();
    (compiled.querySelector('nav#site-nav a') as HTMLAnchorElement).click();
    fixture.detectChanges();
    expect(nav.getAttribute('data-open')).toBe('false');
  });

  it('sits the hamburger at the right edge with the theme toggle to its left', () => {
    const html = readFileSync('src/app/sections/site-header/site-header.html', 'utf8');
    expect(html.indexOf('<app-menu-button')).toBeGreaterThan(html.indexOf('class="theme-toggle"'));
  });
});
