import { Component, signal } from '@angular/core';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq {
  protected readonly items: FaqItem[] = [
    {
      question: 'I only have a rough idea. Is that enough to reach out?',
      answer:
        'Yes. Most projects start with a few sentences or links to sites you like. We can figure out the pages, wording, and details together in a quick chat.',
    },
    {
      question: 'How long does a project usually take?',
      answer:
        "A landing page usually takes one to two weeks. A larger website or custom app depends on what it needs to do, and I'll always give you a clear timeline before we start.",
    },
    {
      question: 'Do I need to know anything technical?',
      answer:
        'No. I explain everything in plain English and take care of the technical parts like your domain, hosting, security, and launch.',
    },
    {
      question: "Will I own my website and domain once it's done?",
      answer: "Yes, 100%. Your domain, code, and accounts stay in your name. You're never locked in.",
    },
    {
      question: 'What if I need changes after launch?',
      answer:
        "I'm still around after the site goes live. Whether you want small updates later or new features down the road, just send me a message.",
    },
  ];

  protected readonly openIndexes = signal<ReadonlySet<number>>(new Set([0]));

  protected isOpen(index: number): boolean {
    return this.openIndexes().has(index);
  }

  protected toggle(index: number) {
    const next = new Set(this.openIndexes());
    if (next.has(index)) {
      next.delete(index);
    } else {
      next.add(index);
    }
    this.openIndexes.set(next);
  }
}
