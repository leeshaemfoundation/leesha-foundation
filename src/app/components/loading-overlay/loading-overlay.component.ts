import { Component } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-loading-overlay',
  templateUrl: './loading-overlay.component.html',
  styleUrls: ['./loading-overlay.component.scss']
})
export class LoadingOverlayComponent {
  readonly iconSrc = 'assets/loading-icon.png';

  constructor(
    public loadingService: LoadingService,
    public langService: LanguageService
  ) {}

  get loadingText(): string {
    return this.langService.currentLang === 'te' ? 'లోడ్ అవుతోంది...' : 'Loading...';
  }
}
