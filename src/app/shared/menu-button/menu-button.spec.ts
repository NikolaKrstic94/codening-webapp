import { TestBed } from '@angular/core/testing';
import { readFileSync } from 'node:fs';
import { MenuButton } from './menu-button';

describe('MenuButton', () => {
  beforeEach(() => {
    TestBed.resetTestingModule();
  });

  it('renders an accessible button wired to the nav panel', () => {
    const fixture = TestBed.createComponent(MenuButton);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.getAttribute('aria-label')).toBe('Open menu');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.getAttribute('aria-controls')).toBe('site-nav');
    expect(button.querySelector('svg')).not.toBeNull();
  });

  it('toggles the open model on click and swaps the icon and label', () => {
    const fixture = TestBed.createComponent(MenuButton);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(component.open()).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.getAttribute('aria-label')).toBe('Close menu');

    button.click();
    fixture.detectChanges();
    expect(component.open()).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.getAttribute('aria-label')).toBe('Open menu');
  });

  it('closes on Escape and returns focus to the trigger button', () => {
    const fixture = TestBed.createComponent(MenuButton);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    const focusSpy = vi.spyOn(button, 'focus');

    component.open.set(true);
    fixture.detectChanges();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(component.open()).toBe(false);
    expect(focusSpy).toHaveBeenCalledOnce();
  });

  it('closes on a click outside the button and nav panel, but stays open when clicking inside #site-nav', () => {
    const nav = document.createElement('nav');
    nav.id = 'site-nav';
    document.body.appendChild(nav);
    try {
      const fixture = TestBed.createComponent(MenuButton);
      const component = fixture.componentInstance;
      fixture.detectChanges();

      component.open.set(true);
      fixture.detectChanges();
      nav.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      fixture.detectChanges();
      expect(component.open()).toBe(true);

      document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      fixture.detectChanges();
      expect(component.open()).toBe(false);
    } finally {
      nav.remove();
    }
  });

  it('stays hidden above the narrow breakpoint and appears below it', () => {
    const scss = readFileSync('src/app/shared/menu-button/menu-button.scss', 'utf8');
    expect(scss).toMatch(/:host \{\s*display: none;\s*\}/);
    expect(scss).toMatch(
      /@media \(max-width: 52rem\)[\s\S]*?:host \{\s*display: inline-flex;\s*\}/,
    );
  });
});
