import { Injectable } from '@angular/core';
import { Superhero } from '../models/superhero.model';

@Injectable({
  providedIn: 'root'
})
export class SuperheroService {
  private heroes: Superhero[] = [
    {
      id: 1,
      name: 'Superman',
      alterEgo: 'Clark Kent',
      powers: ['Vuelo', 'Super fuerza', 'Visión de calor', 'Super velocidad', 'Invulnerabilidad'],
      team: 'Liga de la Justicia',
      city: 'Metrópolis',
      image: 'https://images.unsplash.com/photo-1531259683007-3aaf55c2773a?w=400',
      description: 'El último hijo de Krypton, criado en Smallville. Defensor de la verdad y la justicia con capacidades sobrehumanas.'
    },
    {
      id: 2,
      name: 'Batman',
      alterEgo: 'Bruce Wayne',
      powers: ['Inteligencia superior', 'Combate cuerpo a cuerpo', 'Tecnología avanzada', 'Estrategia'],
      team: 'Liga de la Justicia',
      city: 'Gotham City',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400',
      description: 'Millonario filántropo que, tras presenciar el asesinato de sus padres, juró combatir el crimen en Gotham.'
    },
    {
      id: 3,
      name: 'Wonder Woman',
      alterEgo: 'Diana Prince',
      powers: ['Super fuerza', 'Vuelo', 'Inmortalidad', 'Lazo de la verdad', 'Escudo indestructible'],
      team: 'Liga de la Justicia',
      city: 'Themyscira / Washington D.C.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
      description: 'Princesa amazona, guerrera y embajadora de paz. Una de las heroínas más poderosas del Universo DC.'
    },
    {
      id: 4,
      name: 'Spider-Man',
      alterEgo: 'Peter Parker',
      powers: ['Trepar paredes', 'Sentido arácnido', 'Lanzamiento de telarañas', 'Agilidad sobrehumana'],
      team: 'Los Vengadores',
      city: 'Nueva York',
      image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400',
      description: 'Estudiante mordido por una araña radiactiva. Con gran poder viene una gran responsabilidad.'
    },
    {
      id: 5,
      name: 'Iron Man',
      alterEgo: 'Tony Stark',
      powers: ['Armadura tecnológica', 'Vuelo', 'Repulsores', 'Inteligencia genial', 'Rico'],
      team: 'Los Vengadores',
      city: 'Nueva York / Malibu',
      image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400',
      description: 'Genio inventor y CEO de Industrias Stark. Crea armaduras de alta tecnología para combatir el mal.'
    },
    {
      id: 6,
      name: 'Captain America',
      alterEgo: 'Steve Rogers',
      powers: ['Super fuerza', 'Escudo de vibranio', 'Reflejos mejorados', 'Liderazgo'],
      team: 'Los Vengadores',
      city: 'Brooklyn, Nueva York',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
      description: 'Soldado mejorado por el suero del supersoldado durante la Segunda Guerra Mundial. Símbolo de libertad.'
    },
    // Pokémon Generación I (Kanto)
    {
      id: 7,
      name: 'Bulbasaur',
      alterEgo: 'Pokémon Semilla',
      powers: ['Planta', 'Veneno', 'Drenadoras', 'Rayo solar', 'Somnífero'],
      team: 'Generación I',
      city: 'Kanto',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
      description: 'Una rara semilla fue plantada en su espalda al nacer. La planta crece con el Pokémon. N.º 1 en la Pokédex.'
    },
    {
      id: 8,
      name: 'Charmander',
      alterEgo: 'Pokémon Lagarto',
      powers: ['Fuego', 'Llamarada', 'Ascuas', 'Garra dragón', 'Colmillo ígneo'],
      team: 'Generación I',
      city: 'Kanto',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
      description: 'Prefiere sitios calientes. Cuando llueve, el vapor que sale de la punta de su cola se hace visible.'
    },
    {
      id: 9,
      name: 'Squirtle',
      alterEgo: 'Pokémon Tortuga',
      powers: ['Agua', 'Pistola agua', 'Burbuja', 'Refuerzo', 'Hidrobomba'],
      team: 'Generación I',
      city: 'Kanto',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
      description: 'Cuando retrae su largo cuello en el caparazón, dispara agua a una presión increíble.'
    },
    {
      id: 10,
      name: 'Pikachu',
      alterEgo: 'Pokémon Ratón',
      powers: ['Eléctrico', 'Impactrueno', 'Bola voltio', 'Cola férrea', 'Onda trueno'],
      team: 'Generación I',
      city: 'Kanto',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
      description: 'Vive en bosques y almacena electricidad en las bolsas de sus mejillas. El más reconocible de todos.'
    },
    {
      id: 11,
      name: 'Eevee',
      alterEgo: 'Pokémon Evolución',
      powers: ['Normal', 'Adaptabilidad', 'Fuga', 'Anticipación', 'Ocho evoluciones'],
      team: 'Generación I',
      city: 'Kanto',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png',
      description: 'Su código genético es inestable. Puede evolucionar de muchas formas según la piedra o el entorno.'
    },
    {
      id: 12,
      name: 'Gengar',
      alterEgo: 'Pokémon Sombra',
      powers: ['Fantasma', 'Veneno', 'Lengüetazo', 'Bola sombra', 'Pesadilla'],
      team: 'Generación I',
      city: 'Kanto',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png',
      description: 'En las noches de luna llena, acecha desde las sombras. Se dice que roba el calor de sus presas.'
    },
    {
      id: 13,
      name: 'Snorlax',
      alterEgo: 'Pokémon Dormilón',
      powers: ['Normal', 'Inmunidad', 'Sebo', 'Descanso', 'Terremoto'],
      team: 'Generación I',
      city: 'Kanto',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png',
      description: 'Come y duerme sin parar. Solo se despierta para comer. Su panza puede digerir cualquier alimento.'
    },
    {
      id: 14,
      name: 'Mewtwo',
      alterEgo: 'Pokémon Genético',
      powers: ['Psíquico', 'Presión', 'Psicoonda', 'Ataque rápido', 'Pulso primigenio'],
      team: 'Generación I',
      city: 'Kanto',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png',
      description: 'Creado por manipulación genética. Su poder de combate supera al de cualquier otro Pokémon.'
    }
  ];

  getHeroes(): Superhero[] {
    return this.heroes;
  }

  getHeroById(id: number): Superhero | undefined {
    return this.heroes.find(h => h.id === id);
  }
}
