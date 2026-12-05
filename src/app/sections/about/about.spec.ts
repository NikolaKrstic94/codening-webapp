import { TestBed } from '@angular/core/testing';
import { About } from './about';

describe('About', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('renders the mono kicker and the About heading', () => {
    const fixture = TestBed.createComponent(About);
    fixture.detectChanges();

    const kicker = fixture.nativeElement.querySelector('.kicker');
    expect(kicker?.textContent?.trim()).toBe('01 / About');
    expect(fixture.nativeElement.querySelector('h2')?.textContent?.trim()).toBe('About');
  });
});
