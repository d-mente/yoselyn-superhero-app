import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroList } from './components/hero-list/hero-list';
import { HeroDetail } from './components/hero-detail/hero-detail';
import { Superhero } from './models/superhero.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeroList, HeroDetail],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Superhéroes');
  protected selectedHero = signal<Superhero | null>(null);

  onHeroSelected(hero: Superhero): void {
    this.selectedHero.set(hero);
  }
}
