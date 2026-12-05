import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CtaLink } from './cta-link';

@Component({
  imports: [CtaLink],
  template: `<app-cta-link href="#x">Email</app-cta-link>`,
})
class LabelHarness {}

describe('CtaLink', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CtaLink, LabelHarness] }).compileComponents();
  });

  it('renders an anchor with the given href', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', 'https://example.com');
    fixture.detectChanges();

    const anchor = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(anchor.getAttribute('href')).toBe('https://example.com');
  });

  it('projects the caller content as the label', () => {
    const fixture = TestBed.createComponent(LabelHarness);
    fixture.detectChanges();

    const anchor = fixture.nativeElement.querySelector('app-cta-link a');
    expect(anchor.textContent).toBe('Email');
  });

  it('carries variant and size as host classes', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', '#x');
    fixture.componentRef.setInput('variant', 'outline');
    fixture.componentRef.setInput('size', 'compact');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.classList.contains('outline')).toBe(true);
    expect(host.classList.contains('compact')).toBe(true);
    expect(host.classList.contains('solid')).toBe(false);
  });

  it('opens external links in a new tab without opener access', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', '#x');
    fixture.componentRef.setInput('external', true);
    fixture.detectChanges();

    const anchor = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(anchor.getAttribute('target')).toBe('_blank');
    expect(anchor.getAttribute('rel')).toBe('noopener');
  });

  it('leaves internal links without target or rel', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', '#about');
    fixture.detectChanges();

    const anchor = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(anchor.getAttribute('target')).toBeNull();
    expect(anchor.getAttribute('rel')).toBeNull();
  });

  it('defaults to a solid normal-size link', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', '#x');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.classList.contains('solid')).toBe(true);
    expect(host.classList.contains('compact')).toBe(false);
  });

  it('forwards an optional ariaLabel to the anchor', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', '#x');
    fixture.componentRef.setInput('ariaLabel', 'Message on WhatsApp (opens in a new tab)');
    fixture.detectChanges();

    const anchor = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(anchor.getAttribute('aria-label')).toBe('Message on WhatsApp (opens in a new tab)');
  });
});
