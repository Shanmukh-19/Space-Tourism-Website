import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Data } from '../data';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-destination',
  imports: [MatTabsModule, RouterOutlet, CommonModule],
  templateUrl: './destination.html',
  styleUrl: './destination.scss'
})
export class Destination {
  destinations: any[] = [];
  selectedIndex = 0;

  constructor(private dataService: Data) {}

  ngOnInit(): void {
    this.dataService.getData().subscribe(data => {
      this.destinations = data.destinations;
    });
  }
  getSelectedPlanetUrl(): string{
    return this.destinations[this.selectedIndex]?.images.png || '';
  }
  selectDestination(index: number): void {
    this.selectedIndex = index;
    this.getSelectedPlanetUrl();
  }
}
