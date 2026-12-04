import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';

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

  it('links to email, WhatsApp and LinkedIn with exact hrefs', () => {
    const anchors = anchorsByHref();

    expect(
      anchors['mailto:codening.life@gmail.com?subject=Codening%20project%20inquiry'],
    ).toBeTruthy();
    expect(anchors['https://wa.me/971585388694']).toBeTruthy();
    expect(anchors['https://www.linkedin.com/in/nikolakrstic94']).toBeTruthy();
  });

  it('opens WhatsApp and LinkedIn in a new tab without leaking referrer', () => {
    const anchors = anchorsByHref();

    for (const href of [
      'https://wa.me/971585388694',
      'https://www.linkedin.com/in/nikolakrstic94',
    ]) {
      expect(anchors[href].getAttribute('target')).toBe('_blank');
      expect(anchors[href].getAttribute('rel')).toBe('noopener');
    }
  });

  it('puts the section under id="contact" with a Contact heading', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const section = fixture.nativeElement.querySelector('section#contact');
    expect(section).toBeTruthy();
    expect(section.querySelector('h2')?.textContent?.trim()).toBe('Contact');
  });
});
