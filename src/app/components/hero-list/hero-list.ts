import { Component, output } from '@angular/core';
import { Superhero } from '../../models/superhero.model';
import { SuperheroService } from '../../services/superhero.service';

@Component({
  selector: 'app-hero-list',
  standalone: true,
  imports: [],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.scss'
})
export class HeroList {
  heroSelected = output<Superhero>();
  heroes: Superhero[] = [];

  constructor(private superheroService: SuperheroService) {
    this.heroes = this.superheroService.getHeroes();
  }

  selectHero(hero: Superhero): void {
    this.heroSelected.emit(hero);
  }
}
