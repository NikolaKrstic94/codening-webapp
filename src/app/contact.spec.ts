import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';

const WHATSAPP =
  'https://wa.me/971585388694?text=Hi%20Codening%20%E2%80%94%20I%27d%20like%20to%20talk%20about%20a%20project';
const EMAIL = 'mailto:codening.life@gmail.com?subject=Codening%20project%20inquiry';
const LINKEDIN = 'https://www.linkedin.com/in/nikolakrstic94';

describe('Contact', () => {
  function anchorsByHref(): Record<string, HTMLAnchorElement> {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const result: Record<string, HTMLAnchorElement> = {};
    fixture.nativeElement
      .querySelectorAll('a[href]')
      .forEach((a: HTMLAnchorElement) => (result[a.getAttribute('href')!] = a));
    return result;
  }

  it('links to WhatsApp, email and LinkedIn with exact hrefs', () => {
    const anchors = anchorsByHref();

    expect(anchors[WHATSAPP]).toBeTruthy();
    expect(anchors[EMAIL]).toBeTruthy();
    expect(anchors[LINKEDIN]).toBeTruthy();
  });

  it('makes WhatsApp the primary solid button', () => {
    const anchors = anchorsByHref();

    expect(anchors[WHATSAPP].classList.contains('primary')).toBe(true);
    expect(anchors[EMAIL].classList.contains('primary')).toBe(false);
    expect(anchors[LINKEDIN].classList.contains('primary')).toBe(false);
  });

  it('opens WhatsApp and LinkedIn in a new tab without leaking referrer', () => {
    const anchors = anchorsByHref();

    for (const href of [WHATSAPP, LINKEDIN]) {
      expect(anchors[href].getAttribute('target')).toBe('_blank');
      expect(anchors[href].getAttribute('rel')).toBe('noopener');
    }
  });

  it('shows the WhatsApp number as visible text', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.handle')?.textContent).toContain(
      '+971 58 538 8694',
    );
  });

  it('puts the section under id="contact" with a Contact heading', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const section = fixture.nativeElement.querySelector('section#contact');
    expect(section).toBeTruthy();
    expect(section.querySelector('h2')?.textContent?.trim()).toBe('Contact');
  });
});
