import { Injectable } from '@angular/core';
import { Project } from '../models/project.interface';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor() { }

  getPortfolioItems(): Project[] {
    return [
      {
        title: 'Proyecto 1 — Classic XI',
        url: 'https://www.pedroperez.dev › proyectos › proyecto-1',
        description: 'Proyecto complementario de EAFC: muestra valor de mercado, estadísticas y datos relevantes de jugadores.',
        image: 'imagenes/Classic_XI.webp',
        link: '/portfolio'
      },
      {
        title: 'Portfolio — Tarea-2-Portfolio-parte-1',
        url: 'https://github.com/pedropeereez/Tarea-2-Portfolio-parte-1',
        description: 'Repositorio del portfolio (Tarea 2): HTML, CSS y recursos de la parte 1.',
        image: 'imagenes/logogithub.png',
        link: 'https://github.com/pedropeereez/Tarea-2-Portfolio-parte-1'
      }
    ];
  }
}
