import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ThemeService } from './theme.service';
import { INQUIRY_MAILTO } from './site-links';
import { CtaLink } from './cta-link';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, CtaLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly themeService = inject(ThemeService);
  protected readonly inquiryHref = INQUIRY_MAILTO;
}
