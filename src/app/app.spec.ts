import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('renders the composed landing page in order', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain(
      'What took a team of five now takes one.',
    );
    const regions = ['app-site-header', 'app-hero', 'app-about', 'app-contact', 'app-site-footer'];
    const actual = [
      ...compiled.querySelectorAll(
        'app-site-header, app-hero, app-about, app-contact, app-site-footer',
      ),
    ].map((el) => el.tagName.toLowerCase());
    expect(actual).toEqual(regions);
    expect(compiled.querySelector('a.skip-link')?.getAttribute('href')).toBe('#main');
    expect(compiled.querySelector('main')?.getAttribute('id')).toBe('main');
    expect(compiled.querySelector('app-about section')?.getAttribute('id')).toBe('about');
    expect(compiled.querySelector('app-contact section')?.getAttribute('id')).toBe('contact');
  });
});
