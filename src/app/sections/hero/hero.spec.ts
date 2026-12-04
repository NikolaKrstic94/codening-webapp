import { TestBed } from '@angular/core/testing';
import { Hero } from './hero';
import { ThemeService } from '../../theme/theme.service';
import { INQUIRY_MAILTO } from '../../shared/site-links';

describe('Hero', () => {
  beforeEach(async () => {
    localStorage.clear();
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [Hero],
    }).compileComponents();
  });

  it('sends the call to action to the inquiry address with the subject line', () => {
    const fixture = TestBed.createComponent(Hero);
    fixture.detectChanges();

    const heroLink = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(heroLink.getAttribute('href')).toBe(INQUIRY_MAILTO);
  });

  it('carries the full logo, switching cut with the theme', () => {
    const fixture = TestBed.createComponent(Hero);
    fixture.detectChanges();

    const img: HTMLImageElement = fixture.nativeElement.querySelector('img')!;
    expect(img.getAttribute('ngSrc')).toContain('codening-full-logo-light.png');
    expect(img.getAttribute('alt')).toBe('Codening');

    TestBed.inject(ThemeService).setTheme('daylight-cyan');
    fixture.detectChanges();
    const switched: HTMLImageElement = fixture.nativeElement.querySelector('img')!;
    expect(switched.getAttribute('ngSrc')).toContain('codening-full-logo-dark.png');
  });
});
