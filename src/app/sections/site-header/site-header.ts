import { Component, HostListener, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ThemeService } from '../../theme/theme.service';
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
  protected readonly navOpen = signal(false);
  protected readonly drawerAnimated = signal(false);

  protected onNavToggle(open: boolean) {
    this.drawerAnimated.set(true);
    this.navOpen.set(open);
  }

  closeNav() {
    if (this.navOpen()) {
      this.drawerAnimated.set(true);
      this.navOpen.set(false);
    }
  }

  @HostListener('window:resize')
  onResize() {
    if (!this.navOpen()) {
      this.drawerAnimated.set(false);
    }
  }
}
