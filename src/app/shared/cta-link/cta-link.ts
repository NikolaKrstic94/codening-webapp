import { Component, input } from '@angular/core';

// The button used in the header nav, the hero, and the contact channels.
// Variant picks fill vs outline, size picks compact nav padding, and tone
// lets WhatsApp use the logo's green accent.
@Component({
  selector: 'app-cta-link',
  templateUrl: './cta-link.html',
  styleUrl: './cta-link.scss',
  host: {
    '[class.solid]': 'variant() === "solid"',
    '[class.outline]': 'variant() === "outline"',
    '[class.compact]': 'size() === "compact"',
    '[class.whatsapp]': 'tone() === "whatsapp"',
  },
})
export class CtaLink {
  readonly href = input.required<string>();
  readonly variant = input<'solid' | 'outline'>('solid');
  readonly size = input<'compact' | 'normal'>('normal');
  readonly tone = input<'accent' | 'whatsapp'>('accent');
  readonly external = input(false);
  readonly ariaLabel = input<string | null>(null);
}
