import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { Project } from '../../models/project.interface';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [RouterLink, CommonModule, UpperCasePipe],
  template: `
    <article class="resultado" (click)="onCardClick()">
      <div class="resultado-contenido">
        <h2 class="resultado-titulo">
          <ng-container *ngIf="project.link.startsWith('http'); else internalLink">
            <a [href]="project.link" target="_blank">{{ project.title }}</a>
          </ng-container>
          <ng-template #internalLink>
            <a [routerLink]="project.link">{{ project.title }}</a>
          </ng-template>
        </h2>
        <div class="resultado-url">{{ project.url | uppercase }}</div>
        <p class="resultado-descripcion">{{ project.description }}</p>
      </div>
      <div class="resultado-foto">
        <img [src]="project.image" [alt]="project.title">
      </div>
    </article>
  `,
  styles: [`
    .resultado { cursor: pointer; transition: background-color 0.2s; }
    .resultado:hover { background-color: rgba(0,0,0,0.02); }
  `]
})
export class ProjectCardComponent {
  @Input() project!: Project;
  @Output() projectSelected = new EventEmitter<string>();

  onCardClick() {
    this.projectSelected.emit(this.project.title);
  }
}
