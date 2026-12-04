import { TestBed } from '@angular/core/testing';
import { SiteHeader } from './site-header';
import { ThemeService } from './theme.service';

describe('SiteHeader', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('shows the light logo cut while the default dark theme is active', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();

    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(img.getAttribute('src')).toContain('codening-full-logo-light.png');
    expect(img.getAttribute('alt')).toBe('Codening');
    expect(img.getAttribute('width')).toBe('120');
    expect(img.getAttribute('height')).toBe('120');
  });

  it('shows the dark logo cut after switching to a light theme', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    TestBed.inject(ThemeService).setTheme('brand-paper');
    fixture.detectChanges();

    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    expect(img.getAttribute('src')).toContain('codening-full-logo-dark.png');
  });

  it('links to the about and contact sections and offers a mail CTA', () => {
    const fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();

    const hrefs = [...fixture.nativeElement.querySelectorAll('a[href]')].map(
      (a: HTMLAnchorElement) => a.getAttribute('href'),
    );
    expect(hrefs).toContain('#about');
    expect(hrefs).toContain('#contact');
    expect(hrefs).toContain('mailto:codening.life@gmail.com?subject=Codening%20project%20inquiry');
  });
});
