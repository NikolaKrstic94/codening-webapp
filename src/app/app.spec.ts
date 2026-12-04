import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { ThemeService } from './theme.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('renders the composed landing page in order', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Web applications, built by one studio.',
    );
    const regions = ['app-site-header', 'app-hero', 'app-about', 'app-contact', 'app-site-footer'];
    const found = regions.filter((selector) => compiled.querySelector(selector)).join(',');
    expect(found).toBe(regions.join(','));
    expect(compiled.querySelector('a.skip-link')?.getAttribute('href')).toBe('#main');
    expect(compiled.querySelector('main')?.getAttribute('id')).toBe('main');
    expect(compiled.querySelector('app-about section')?.getAttribute('id')).toBe('about');
    expect(compiled.querySelector('app-contact section')?.getAttribute('id')).toBe('contact');
  });

  it('sends the hero call to action to the inquiry address with the subject line', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const heroLink = compiled.querySelector('app-hero a') as HTMLAnchorElement;
    expect(heroLink.getAttribute('href')).toBe(
      'mailto:codening.life@gmail.com?subject=Codening%20project%20inquiry',
    );
  });

  it('carries the full logo in the hero, switching cut with the theme', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const img: HTMLImageElement = compiled.querySelector('app-hero img')!;
    expect(img.getAttribute('ngSrc')).toContain('codening-full-logo-dark-cut.png');
    expect(img.getAttribute('alt')).toBe('Codening');

    TestBed.inject(ThemeService).setTheme('brand-paper');
    fixture.detectChanges();
    const switched: HTMLImageElement = compiled.querySelector('app-hero img')!;
    expect(switched.getAttribute('ngSrc')).toContain('codening-full-logo-light-cut.png');
  });
});
