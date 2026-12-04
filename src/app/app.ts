import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './about';
import { Contact } from './contact';
import { Hero } from './hero';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

@Component({
  imports: [SiteHeader, Hero, About, Contact, SiteFooter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
