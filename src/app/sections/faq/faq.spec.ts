import { TestBed } from '@angular/core/testing';
import { Faq } from './faq';

describe('Faq', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Faq],
    }).compileComponents();
  });

  it('renders five expandable questions under id="faq" and toggles them cleanly', () => {
    const fixture = TestBed.createComponent(Faq);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('section#faq')).not.toBeNull();
    expect(compiled.querySelector('.kicker')?.textContent?.trim()).toBe('04 / Common questions');

    const buttons = [...compiled.querySelectorAll<HTMLButtonElement>('.faq-trigger')];
    expect(buttons.length).toBe(5);
    expect(buttons[0].getAttribute('aria-expanded')).toBe('true');
    expect(buttons[1].getAttribute('aria-expanded')).toBe('false');

    buttons[1].click();
    fixture.detectChanges();
    expect(buttons[1].getAttribute('aria-expanded')).toBe('true');

    buttons[0].click();
    fixture.detectChanges();
    expect(buttons[0].getAttribute('aria-expanded')).toBe('false');
  });
});
