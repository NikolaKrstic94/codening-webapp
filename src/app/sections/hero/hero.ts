import { Component } from '@angular/core';
import { CtaLink } from '../../shared/cta-link/cta-link';

@Component({
  selector: 'app-hero',
  imports: [CtaLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {}
