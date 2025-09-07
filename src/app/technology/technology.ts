import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Data } from '../data';

@Component({
  selector: 'app-technology',
  imports: [CommonModule],
  templateUrl: './technology.html',
  styleUrl: './technology.scss'
})
export class Technology {
  technology: any[] = [];
  selectedIndex = 0;

  constructor(private dataService: Data) {}

  ngOnInit(): void {
    this.dataService.getData().subscribe(data => {
      this.technology = data.technology;
    });
  }

  selectTech(index: number): void {
    this.selectedIndex = index;
  }
}
