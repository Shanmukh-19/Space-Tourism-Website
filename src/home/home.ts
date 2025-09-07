import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { Destination } from '../app/destination/destination';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatTabsModule, Destination, RouterOutlet],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
