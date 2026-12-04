import { TestBed } from '@angular/core/testing';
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
    TestBed.inject(ThemeService).setTheme('brand-paper');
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
});
