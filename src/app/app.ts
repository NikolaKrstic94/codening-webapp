import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './about';
import { Contact } from './contact';
import { Hero } from './hero';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { ThemeSwitcher } from './theme-switcher';

@Component({
  imports: [SiteHeader, Hero, About, Contact, SiteFooter, ThemeSwitcher],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
