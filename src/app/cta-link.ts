import { Component, input } from '@angular/core';

// The one button that appears in the header nav, the hero and the contact
// channels. Variant picks the fill, size the compact nav padding.
@Component({
  selector: 'app-cta-link',
  templateUrl: './cta-link.html',
  styleUrl: './cta-link.scss',
  host: {
    '[class.solid]': 'variant() === "solid"',
    '[class.outline]': 'variant() === "outline"',
    '[class.compact]': 'size() === "compact"',
  },
})
export class CtaLink {
  readonly href = input.required<string>();
  readonly variant = input<'solid' | 'outline'>('solid');
  readonly size = input<'compact' | 'normal'>('normal');
  readonly target = input<string | null>(null);
  readonly rel = input<string | null>(null);
}
