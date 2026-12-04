import { Component } from '@angular/core';
import { INQUIRY_MAILTO, LINKEDIN_URL, WHATSAPP_URL } from '../../shared/site-links';
import { CtaLink } from '../../shared/cta-link/cta-link';

@Component({
  selector: 'app-contact',
  imports: [CtaLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly whatsappHref = WHATSAPP_URL;
  protected readonly emailHref = INQUIRY_MAILTO;
  protected readonly linkedinHref = LINKEDIN_URL;
}
