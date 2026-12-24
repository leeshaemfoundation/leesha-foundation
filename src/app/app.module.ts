import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { ImagekitioAngularModule } from 'imagekitio-angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoadingOverlayComponent } from './components/loading-overlay/loading-overlay.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { IMAGEKIT_CONFIG } from './environments/imagekit.config';
import { AboutComponent } from './pages/about/about.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ContactComponent } from './pages/contact/contact.component';
import { EventDetailComponent } from './pages/event-detail/event-detail.component';
import { EventsComponent } from './pages/events/events.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { HomeComponent } from './pages/home/home.component';
import { InitiativesComponent } from './pages/initiatives/initiatives.component';
import { NewsComponent } from './pages/news/news.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    LoadingOverlayComponent,
    HomeComponent,
    AboutComponent,
    InitiativesComponent,
    EventsComponent,
    EventDetailComponent,
    GalleryComponent,
    NewsComponent,
    ContactComponent,
    AdminComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule,
    ImagekitioAngularModule.forRoot({
      publicKey: IMAGEKIT_CONFIG.publicKey,
      urlEndpoint: IMAGEKIT_CONFIG.urlEndpoint,
      authenticator: async () => {
        const response = await fetch(IMAGEKIT_CONFIG.authenticationEndpoint);
        if (!response.ok) {
          throw new Error('ImageKit authentication failed');
        }
        return response.json();
      }
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
