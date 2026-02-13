import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { StorageService } from '../../services/storage.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit {
  isDarkMode = false;

  constructor(
    private storageService: StorageService,
    public langService: LanguageService
  ) {}

  ngOnInit() {
    const savedTheme = this.storageService.getItem<string>('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.body.classList.add('dark-mode');
    }
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
      this.storageService.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      this.storageService.setItem('theme', 'light');
    }
  }

  toggleLanguage() {
    this.langService.toggleLanguage();
  }

  translate(key: string): string {
    return this.langService.translate(key);
  }
}
