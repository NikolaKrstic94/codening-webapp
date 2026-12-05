import { TestBed } from '@angular/core/testing';
import { Hero } from './hero';

describe('Hero', () => {
  beforeEach(async () => {
    localStorage.clear();
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [Hero],
    }).compileComponents();
  });

  it('presents the headline and routes primary actions to contact and services', () => {
    const fixture = TestBed.createComponent(Hero);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Websites, landing pages');
    const hrefs = [...compiled.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['#contact', '#services']);
  });

  it('displays the three credibility entries in the hero ledger', () => {
    const fixture = TestBed.createComponent(Hero);
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('.ledger dt');

    expect(items.length).toBe(3);
  });
});
