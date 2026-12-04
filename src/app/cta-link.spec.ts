import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CtaLink } from './cta-link';

@Component({
  standalone: true,
  imports: [CtaLink],
  template: `<app-cta-link href="#x">Email</app-cta-link>`,
})
class LabelHarness {}

describe('CtaLink', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CtaLink] }).compileComponents();
  });

  it('renders an anchor with the given href', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', 'https://example.com');
    fixture.detectChanges();

    const anchor = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(anchor.getAttribute('href')).toBe('https://example.com');
  });

  it('projects the caller content as the label', () => {
    TestBed.configureTestingModule({ imports: [LabelHarness] });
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

  it('passes target and rel through to the anchor', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', '#x');
    fixture.componentRef.setInput('target', '_blank');
    fixture.componentRef.setInput('rel', 'noopener');
    fixture.detectChanges();

    const anchor = fixture.nativeElement.querySelector('a') as HTMLAnchorElement;
    expect(anchor.getAttribute('target')).toBe('_blank');
    expect(anchor.getAttribute('rel')).toBe('noopener');
  });

  it('defaults to a solid normal-size link', () => {
    const fixture = TestBed.createComponent(CtaLink);
    fixture.componentRef.setInput('href', '#x');
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.classList.contains('solid')).toBe(true);
    expect(host.classList.contains('compact')).toBe(false);
  });
});
