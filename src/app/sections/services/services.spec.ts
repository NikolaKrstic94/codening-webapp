import { TestBed } from '@angular/core/testing';
import { Services } from './services';

describe('Services', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Services],
    }).compileComponents();
  });

  it('renders the three core services under id="services"', () => {
    const fixture = TestBed.createComponent(Services);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('section#services')).not.toBeNull();
    expect(compiled.querySelector('.kicker')?.textContent?.trim()).toBe('01 / What I build');
    const titles = [...compiled.querySelectorAll('.service-row h3')].map((h) =>
      h.textContent?.trim(),
    );
    expect(titles).toEqual(['Landing pages', 'Websites', 'Web applications']);
  });
});
