import { Component } from '@angular/core';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Hero } from './sections/hero/hero';
import { SiteFooter } from './sections/site-footer/site-footer';
import { SiteHeader } from './sections/site-header/site-header';
import { ThemeSwitcher } from './theme/theme-switcher';

@Component({
  imports: [SiteHeader, Hero, About, Contact, SiteFooter, ThemeSwitcher],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
