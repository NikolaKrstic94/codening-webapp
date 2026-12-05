import { TestBed } from '@angular/core/testing';
import { Process } from './process';

describe('Process', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Process],
    }).compileComponents();
  });

  it('renders the four timeline steps under id="process"', () => {
    const fixture = TestBed.createComponent(Process);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('section#process')).not.toBeNull();
    expect(compiled.querySelector('.kicker')?.textContent?.trim()).toBe('02 / How it works');
    expect(compiled.querySelectorAll('.step').length).toBe(4);
  });
});
