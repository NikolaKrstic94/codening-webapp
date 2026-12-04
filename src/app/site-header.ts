import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ThemeService } from './theme.service';
import { INQUIRY_MAILTO } from './site-links';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  imports: [NgOptimizedImage],
})
export class SiteHeader {
  protected readonly themeService = inject(ThemeService);
  protected readonly inquiryHref = INQUIRY_MAILTO;
}
