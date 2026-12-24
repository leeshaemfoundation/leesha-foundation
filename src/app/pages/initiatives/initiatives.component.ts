import { Component } from '@angular/core';
import { Initiative, SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-initiatives',
  templateUrl: './initiatives.component.html',
  styleUrls: ['./initiatives.component.scss']
})
export class InitiativesComponent {
  selectedCategory: 'all' | 'women' | 'education' | 'health' | 'child' | 'community' = 'all';

  constructor(public langService: LanguageService) {}

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }

  get filteredInitiatives(): Initiative[] {
    if (this.selectedCategory === 'all') {
      return this.content.initiatives;
    }
    return this.content.initiatives.filter((item) => item.categoryKey === this.selectedCategory);
  }

  selectCategory(category: 'all' | 'women' | 'education' | 'health' | 'child' | 'community'): void {
    this.selectedCategory = category;
  }

  getFocusAreaKey(id: string): 'women' | 'education' | 'health' | 'child' | 'community' {
    return id as 'women' | 'education' | 'health' | 'child' | 'community';
  }
}
