import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ThemeService } from './theme.service';
import { INQUIRY_MAILTO } from './site-links';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly themeService = inject(ThemeService);
  protected readonly inquiryHref = INQUIRY_MAILTO;
}
