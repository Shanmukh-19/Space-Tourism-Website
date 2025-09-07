import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Data } from '../data'

@Component({
  selector: 'app-crew',
  imports: [CommonModule],
  templateUrl: './crew.html',
  styleUrl: './crew.scss'
})
export class Crew {
   crew: any[] = [];
  selectedIndex = 0;

  constructor(private dataService: Data) {}

  ngOnInit(): void {
    this.dataService.getData().subscribe(data => {
      this.crew = data.crew;
    });
  }
  selectCrew(index: number): void {
    this.selectedIndex = index;
  }
}
