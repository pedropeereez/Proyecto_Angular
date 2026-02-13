import { Injectable, signal } from '@angular/core';
import { StorageService } from './storage.service';

export type Language = 'es' | 'en';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguage = signal<Language>('es');

  translations: any = {
    es: {
      nav: {
        about: 'Sobre Mí',
        portfolio: 'Proyectos',
        contact: 'Contacto',
        language: 'Idioma'
      },
      home: {
        title: 'Pedro Pérez Fernández',
        bio: 'Mi portfolio',
        sections: {
          about: 'Sobre Mí',
          aboutSub: 'Estudiante de DAW en MEDAC...',
          projects: 'Proyectos',
          projectsSub: 'Mis trabajos recientes',
          contact: 'Contacto',
          contactSub: 'Escríbeme un mensaje'
        }
      },
      contact: {
        title: 'Formulario de Contacto',
        name: 'Nombre',
        email: 'Email',
        message: 'Mensaje',
        send: 'Enviar',
        success: 'Mensaje enviado correctamente.'
      }
    },
    en: {
      nav: {
        about: 'About Me',
        portfolio: 'Projects',
        contact: 'Contact',
        language: 'Language'
      },
      home: {
        title: 'Pedro Perez Fernandez',
        bio: 'My portfolio',
        sections: {
          about: 'About Me',
          aboutSub: 'Web Development student at MEDAC...',
          projects: 'Projects',
          projectsSub: 'My recent works',
          contact: 'Contact',
          contactSub: 'Send me a message'
        }
      },
      contact: {
        title: 'Contact Form',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send',
        success: 'Message sent successfully.'
      }
    }
  };

  constructor(private storageService: StorageService) {
    const saved = this.storageService.getItem<Language>('language');
    if (saved) {
      this.currentLanguage.set(saved);
    }
  }

  get lang() {
    return this.currentLanguage.asReadonly();
  }

  setLanguage(lang: Language) {
    this.currentLanguage.set(lang);
    this.storageService.setItem('language', lang);
  }

  toggleLanguage() {
    const next = this.currentLanguage() === 'es' ? 'en' : 'es';
    this.setLanguage(next);
  }

  translate(path: string): string {
    const keys = path.split('.');
    let result = this.translations[this.currentLanguage()];
    for (const key of keys) {
      if (result) result = result[key];
    }
    return result || path;
  }
}
