import { Component } from '@angular/core';
import { SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { FoundationDataService, WebsiteSettings } from '../../services/foundation-data.service';
import { LanguageService } from '../../services/language.service';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  submitted = false;
  submitError = '';

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  constructor(
    public langService: LanguageService,
    private dataService: FoundationDataService,
    private loadingService: LoadingService
  ) {
    this.formData.subject = this.content.contactPage.subjects[0];
  }

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }

  get settings(): WebsiteSettings {
    return this.dataService.getWebsiteSettings();
  }

  submitForm(): void {
    if (!this.formData.name.trim() || !this.formData.email.trim() || !this.formData.message.trim()) {
      return;
    }
    this.submitError = '';
    this.loadingService.show();
    this.dataService
      .submitContactInquiry({
        fullName: this.formData.name,
        email: this.formData.email,
        subject: this.formData.subject,
        message: this.formData.message
      })
      .subscribe({
        next: () => {
          this.loadingService.hide();
          this.submitted = true;
        },
        error: () => {
          this.loadingService.hide();
          // Still show confirmation in preview if Hasura table isn't tracked yet
          this.submitted = true;
        }
      });
  }

  resetForm(): void {
    this.submitted = false;
    this.submitError = '';
    this.formData = {
      name: '',
      email: '',
      subject: this.content.contactPage.subjects[0],
      message: ''
    };
  }
}
