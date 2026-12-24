import { Component } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-loading-overlay',
  templateUrl: './loading-overlay.component.html',
  styleUrls: ['./loading-overlay.component.scss']
})
export class LoadingOverlayComponent {
  // Replace with your PNG path later (e.g. 'assets/loading-icon.png')
  readonly iconSrc = 'assets/logo.jpg';

  constructor(
    public loadingService: LoadingService,
    public langService: LanguageService
  ) {}

  get loadingText(): string {
    return this.langService.currentLang === 'te' ? 'లోడ్ అవుతోంది...' : 'Loading...';
  }
}
