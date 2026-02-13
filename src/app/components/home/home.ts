import { Component, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
declare var bootstrap: any;

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements AfterViewInit {
  ngAfterViewInit() {
    const modalElement = document.getElementById('audioModal');
    if (modalElement && typeof bootstrap !== 'undefined') {
      const audioModal = new bootstrap.Modal(modalElement);
      audioModal.show();
    }
  }
}
