import { Routes } from '@angular/router';
import { Destination } from './destination/destination';
import { Crew } from './crew/crew';
import { Technology } from './technology/technology';
import { Home } from '../home/home';

export const routes: Routes = [
    { path: 'home', component: Home },
    {
        path: 'destination',
        component: Destination
    },
    {
        path: 'crew',
        component: Crew
    },
    {
        path: 'technology',
        component: Technology
    },
    { path: '', redirectTo: '/home', pathMatch: 'full' }
];
