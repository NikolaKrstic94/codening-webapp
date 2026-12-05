import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { Component, HostListener, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { ThemeService } from '../../theme/theme.service';
import { CtaLink } from '../../shared/cta-link/cta-link';
import { MenuButton } from '../../shared/menu-button/menu-button';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  imports: [NgOptimizedImage, CtaLink, MenuButton],
})
export class SiteHeader implements OnDestroy {
  protected readonly themeService = inject(ThemeService);
  protected readonly navOpen = signal(false);
  protected readonly drawerAnimated = signal(false);

  private readonly platformId = inject(PLATFORM_ID);

  protected onNavToggle(open: boolean) {
    this.drawerAnimated.set(true);
    this.navOpen.set(open);
    this.syncPageLock(open);
  }

  closeNav() {
    if (this.navOpen()) {
      this.drawerAnimated.set(true);
      this.navOpen.set(false);
      this.syncPageLock(false);
    }
  }

  @HostListener('window:resize')
  onResize() {
    if (!this.navOpen()) {
      this.drawerAnimated.set(false);
    } else if (isPlatformBrowser(this.platformId) && window.innerWidth > 832) {
      this.closeNav();
    }
  }

  ngOnDestroy() {
    this.syncPageLock(false);
  }

  private syncPageLock(locked: boolean) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    document.body.style.overflow = locked ? 'hidden' : '';
    document.querySelectorAll('main, app-site-footer').forEach((el) => {
      if (locked) {
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('inert');
      }
    });
  }
}
