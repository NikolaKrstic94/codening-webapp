import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';
import { INQUIRY_MAILTO, LINKEDIN_URL, WHATSAPP_URL } from '../../shared/site-links';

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

    expect(anchors[WHATSAPP_URL]).toBeTruthy();
    expect(anchors[INQUIRY_MAILTO]).toBeTruthy();
    expect(anchors[LINKEDIN_URL]).toBeTruthy();
  });

  it('makes WhatsApp the primary solid button', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const links = fixture.nativeElement.querySelectorAll('app-cta-link');

    expect(links[0].classList.contains('solid')).toBe(true);
    expect(links[1].classList.contains('solid')).toBe(false);
    expect(links[2].classList.contains('solid')).toBe(false);
    expect(links[1].classList.contains('outline')).toBe(true);
    expect(links[2].classList.contains('outline')).toBe(true);
  });

  it('opens WhatsApp and LinkedIn in a new tab without opener access', () => {
    const anchors = anchorsByHref();

    for (const href of [WHATSAPP_URL, LINKEDIN_URL]) {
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

  it('shows the WhatsApp number and the email address as visible text', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const handles = [...fixture.nativeElement.querySelectorAll('.handle')]
      .map((p) => p.textContent?.trim() ?? '')
      .join(' ');
    expect(handles).toContain('+971 58 538 8694');
    expect(handles).toContain('codening.life@gmail.com');
  });

  it('lets a click on every channel reach the browser instead of being intercepted', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const anchors = [...fixture.nativeElement.querySelectorAll('app-cta-link a')];
    expect(anchors.length).toBe(3);
    for (const anchor of anchors) {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      anchor.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
    }
    const email = anchors.find((a) => a.textContent?.trim() === 'Email') as HTMLAnchorElement;
    expect(email.getAttribute('href')).toBe(INQUIRY_MAILTO);
  });

  it('puts the section under id="contact" with a Contact heading', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const section = fixture.nativeElement.querySelector('section#contact');
    expect(section).toBeTruthy();
    expect(section.querySelector('h2')?.textContent?.trim()).toBe('Contact');
  });

  it('renders the mono kicker above the heading', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const kicker = fixture.nativeElement.querySelector('.kicker');
    expect(kicker?.textContent?.trim()).toBe('02 / Contact');
  });
});
