import { Component } from '@angular/core';
import { Quizz } from '../../components/quizz/quizz';

@Component({
  imports: [Quizz],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
