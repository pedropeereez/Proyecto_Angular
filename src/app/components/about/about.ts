import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar';
import { FooterComponent } from '../footer/footer';

import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about',
  imports: [RouterLink, NavbarComponent, FooterComponent],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  constructor(public langService: LanguageService) {}

  translate(key: string): string {
    return this.langService.translate(key);
  }
}
