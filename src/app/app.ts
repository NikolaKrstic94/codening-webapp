import { Component } from '@angular/core';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Faq } from './sections/faq/faq';
import { Hero } from './sections/hero/hero';
import { Process } from './sections/process/process';
import { Services } from './sections/services/services';
import { SiteFooter } from './sections/site-footer/site-footer';
import { SiteHeader } from './sections/site-header/site-header';

@Component({
  imports: [SiteHeader, Hero, Services, Process, About, Faq, Contact, SiteFooter],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
