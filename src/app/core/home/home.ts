import { Component } from '@angular/core';
import { CoferenceList } from '../coference-list/coference-list';

@Component({
  selector: 'app-home',
  imports: [CoferenceList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
