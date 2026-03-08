import { Component, input } from '@angular/core';
import { Superhero } from '../../models/superhero.model';

@Component({
  selector: 'app-hero-detail',
  standalone: true,
  imports: [],
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.scss'
})
export class HeroDetail {
  hero = input<Superhero | null>(null);
}
