import { Component } from '@angular/core';
import { About } from './sections/about';
import { Contact } from './sections/contact';
import { Hero } from './sections/hero';
import { SiteFooter } from './sections/site-footer';
import { SiteHeader } from './sections/site-header';
import { ThemeSwitcher } from './theme/theme-switcher';

@Component({
  imports: [SiteHeader, Hero, About, Contact, SiteFooter, ThemeSwitcher],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
