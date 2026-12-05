import { Component, signal } from '@angular/core';
import { PORTRAIT_SRC } from '../../shared/site-links';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly portraitSrc = PORTRAIT_SRC;
  protected readonly photoFailed = signal(false);

  protected onPhotoError() {
    this.photoFailed.set(true);
  }
}
