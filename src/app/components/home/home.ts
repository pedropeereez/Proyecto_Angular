import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../footer/footer';
import { LanguageService } from '../../services/language.service';
declare var bootstrap: any;

@Component({
  selector: 'app-home',
  imports: [RouterLink, FooterComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements AfterViewInit {
  constructor(public langService: LanguageService) {}

  translate(key: string): string {
    return this.langService.translate(key);
  }
  ngAfterViewInit() {
    const modalElement = document.getElementById('audioModal');
    if (modalElement && typeof bootstrap !== 'undefined') {
      const audioModal = new bootstrap.Modal(modalElement);
      audioModal.show();
    }
  }
}
