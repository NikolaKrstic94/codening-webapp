import { TestBed } from '@angular/core/testing';
import { ThemeSwitcher } from './theme-switcher';
import { ThemeService } from './theme.service';
import { THEMES } from './themes';

describe('ThemeSwitcher', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  function optionButtons(): HTMLButtonElement[] {
    const fixture = TestBed.createComponent(ThemeSwitcher);
    fixture.detectChanges();
    return [...fixture.nativeElement.querySelectorAll('button.theme-switcher__option')];
  }

  it('renders exactly ten option buttons with the theme labels in order', () => {
    const buttons = optionButtons();

    expect(buttons.length).toBe(10);
    expect(buttons.map((b) => b.textContent?.trim())).toEqual(THEMES.map((t) => t.label));
  });

  it('marks only the active theme button as pressed', () => {
    const buttons = optionButtons();

    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');
    expect(buttons.slice(1).every((b) => b.getAttribute('aria-pressed') === 'false')).toBe(true);
  });

  it('clicking Terminal Green switches the live theme and the html attribute', () => {
    const fixture = TestBed.createComponent(ThemeSwitcher);
    fixture.detectChanges();
    const buttons = [...fixture.nativeElement.querySelectorAll('button.theme-switcher__option')];
    const terminal = buttons.find(
      (b: HTMLButtonElement) => b.textContent?.trim() === 'Terminal Green',
    );

    terminal!.click();
    fixture.detectChanges();

    expect(TestBed.inject(ThemeService).theme()).toBe('terminal-green');
    expect(document.documentElement.dataset['theme']).toBe('terminal-green');
    expect(terminal!.getAttribute('aria-pressed')).toBe('true');
  });
});
