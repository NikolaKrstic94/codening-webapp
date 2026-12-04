import { Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ThemeService } from '../../theme/theme.service';
import { INQUIRY_MAILTO } from '../../shared/site-links';
import { CtaLink } from '../../shared/cta-link/cta-link';
import { MenuButton } from '../../shared/menu-button/menu-button';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  imports: [NgOptimizedImage, CtaLink, MenuButton],
})
export class SiteHeader {
  protected readonly themeService = inject(ThemeService);
  protected readonly inquiryHref = INQUIRY_MAILTO;
  protected readonly navOpen = signal(false);

  closeNav() {
    this.navOpen.set(false);
  }
}
