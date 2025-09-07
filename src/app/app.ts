import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Home } from '../home/home';
import { NavBar } from './nav-bar/nav-bar';
import { Destination } from './destination/destination';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Destination, NavBar, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(private router: Router) {}
  getBackgroundClass(){
    const url = this.router.url;

    if (url.includes('destination')) return 'destination-bg';
    if (url.includes('crew')) return 'crew-bg';
    if (url.includes('technology')) return 'technology-bg';
    return 'home-bg'; 
  }
}
