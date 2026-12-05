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

  it('styles WhatsApp as the primary green solid button and Email as outline', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const links = fixture.nativeElement.querySelectorAll('app-cta-link');

    expect(links.length).toBe(2);
    expect(links[0].classList.contains('solid')).toBe(true);
    expect(links[0].classList.contains('whatsapp')).toBe(true);
    expect(links[1].classList.contains('outline')).toBe(true);
  });

  it('renders a clickable LinkedIn profile preview card with safe external attributes', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();
    const preview = fixture.nativeElement.querySelector('a.linkedin-preview') as HTMLAnchorElement;

    expect(preview).toBeTruthy();
    expect(preview.getAttribute('href')).toBe(LINKEDIN_URL);
    expect(preview.getAttribute('target')).toBe('_blank');
    expect(preview.getAttribute('rel')).toBe('noopener');
    expect(preview.textContent).toContain('Nikola Krstić');
    expect(preview.textContent).toContain('linkedin.com/in/nikolakrstic94');
  });

  it('opens WhatsApp and LinkedIn in a new tab without opener access', () => {
    const anchors = anchorsByHref();

    for (const href of [WHATSAPP_URL, LINKEDIN_URL]) {
      expect(anchors[href].getAttribute('target')).toBe('_blank');
      expect(anchors[href].getAttribute('rel')).toBe('noopener');
    }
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

    const anchors = [...fixture.nativeElement.querySelectorAll('a[href]')];
    expect(anchors.length).toBe(3);
    for (const anchor of anchors) {
      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
      anchor.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
    }
  });

  it('puts the section under id="contact" with the mono kicker and heading', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const section = fixture.nativeElement.querySelector('section#contact');
    expect(section).toBeTruthy();
    expect(section.querySelector('.kicker')?.textContent?.trim()).toBe('05 / Contact');
    expect(section.querySelector('h2')?.textContent).toContain('Get in touch');
  });
});
