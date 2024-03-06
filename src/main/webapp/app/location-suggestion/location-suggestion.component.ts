import { Component, AfterViewInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'jhi-location-suggestion',
  templateUrl: './location-suggestion.component.html',
  styleUrls: ['./location-suggestion.component.scss'],
})
export class LocationSuggestionComponent implements AfterViewInit {
  latitude: number = 51.505;
  longitude: number = -0.09;
  zoomLevel: number = 13;
  constructor() {}

  ngAfterViewInit(): void {
    const map = L.map('map').setView([this.latitude, this.longitude], this.zoomLevel);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    setTimeout(() => {
      map.invalidateSize();
    }, 0);
  }
}
