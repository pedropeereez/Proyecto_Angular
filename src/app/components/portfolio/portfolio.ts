import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar';
import { FooterComponent } from '../footer/footer';
import { DataService } from '../../services/data.service';
import { Project } from '../../models/project.interface';
import { ProjectCardComponent } from '../project-card/project-card';

@Component({
  selector: 'app-portfolio',
  imports: [RouterLink, NavbarComponent, FooterComponent, ProjectCardComponent],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class PortfolioComponent implements OnInit {
  projects: Project[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.projects = this.dataService.getPortfolioItems();
  }

  onProjectSelected(title: string) {
    console.log('Proyecto seleccionado:', title);
  }
}

