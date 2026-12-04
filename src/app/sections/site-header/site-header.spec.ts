import { TestBed } from '@angular/core/testing';
import { readFileSync } from 'node:fs';
import { SiteHeader } from './site-header';
import { ThemeService } from '../../theme/theme.service';
import { INQUIRY_MAILTO } from '../../shared/site-links';

describe('SiteHeader', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('shows the dark-cut logo art while a dark theme is active', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();

    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(img.getAttribute('src')).toContain('codening-co-light.png');
    expect(img.getAttribute('alt')).toBe('Codening');
    expect(img.getAttribute('width')).toBe('882');
    expect(img.getAttribute('height')).toBe('603');
  });

  it('shows the light-cut logo art after switching to a light theme', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    TestBed.inject(ThemeService).setTheme('daylight-cyan');
    fixture.detectChanges();

    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(img.getAttribute('src')).toContain('codening-co-dark.png');
  });

  it('links to the about and contact sections and offers a mail CTA', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();

    const hrefs = [...fixture.nativeElement.querySelectorAll('a[href]')].map(
      (a: HTMLAnchorElement) => a.getAttribute('href'),
    );
    expect(hrefs).toContain('#about');
    expect(hrefs).toContain('#contact');
    expect(hrefs).toContain(INQUIRY_MAILTO);
  });

  it('lets a click on the CTA reach the browser instead of being intercepted', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();

    const anchor = fixture.nativeElement.querySelector('app-cta-link a') as HTMLAnchorElement;
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    anchor.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
    expect(anchor.getAttribute('href')).toBe(INQUIRY_MAILTO);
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
    expect(scss).toMatch(/@media \(max-width: 40rem\)[\s\S]*?nav \{[\s\S]*?position: fixed/);
    expect(scss).toMatch(/transform: translateX\(100%\)/);
    expect(scss).toMatch(/nav\[data-open='true'\][\s\S]*?transform: translateX\(0\)/);
    expect(scss).toMatch(/\.nav-backdrop \{[\s\S]*?position: fixed/);
    expect(scss).toMatch(/background: var\(--scrim\)/);
  });

  it('closes the drawer when the scrim is tapped', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const button = compiled.querySelector('app-menu-button button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    (compiled.querySelector('.nav-backdrop') as HTMLElement).click();
    fixture.detectChanges();

    expect((compiled.querySelector('nav#site-nav') as HTMLElement).getAttribute('data-open')).toBe(
      'false',
    );
  });

  it('sits the hamburger at the right edge with the theme toggle to its left', () => {
    const html = readFileSync('src/app/sections/site-header/site-header.html', 'utf8');
    expect(html.indexOf('<app-menu-button')).toBeGreaterThan(html.indexOf('class="theme-toggle"'));
  });
});
