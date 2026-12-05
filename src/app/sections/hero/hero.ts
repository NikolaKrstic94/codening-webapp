import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ThemeService } from '../../theme/theme.service';
import { INQUIRY_MAILTO } from '../../shared/site-links';
import { CtaLink } from '../../shared/cta-link/cta-link';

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
