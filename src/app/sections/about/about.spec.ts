import { TestBed } from '@angular/core/testing';
import { About } from './about';

describe('About', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('renders the mono kicker, Nikola heading, and portrait image', () => {
    const fixture = TestBed.createComponent(About);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.kicker')?.textContent?.trim()).toBe('01 / About');
    expect(compiled.querySelector('h2')?.textContent).toContain('Nikola');
    expect(compiled.querySelector('.portrait-fallback')).not.toBeNull();
    expect(compiled.querySelector('img.portrait-img')?.getAttribute('src')).toBe(
      'assets/nikola-portrait.webp',
    );
  });

  it('falls back cleanly without a broken image when the portrait fails to load', () => {
    const fixture = TestBed.createComponent(About);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const img = compiled.querySelector('img.portrait-img') as HTMLImageElement;
    img.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(compiled.querySelector('img.portrait-img')).toBeNull();
    expect(compiled.querySelector('.portrait-fallback')).not.toBeNull();
  });
});
