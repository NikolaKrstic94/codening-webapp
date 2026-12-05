import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ThemeService } from '../../theme/theme.service';

@Component({
  selector: 'app-site-footer',
  imports: [NgOptimizedImage],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly themeService = inject(ThemeService);
}
