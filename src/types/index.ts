export interface Character {
  id: string;
  name: string;
  alternate_names: string[];
  species: string;
  gender: string;
  house: House | '';
  dateOfBirth: string | null;
  yearOfBirth: number | null;
  wizard: boolean;
  ancestry: string;
  eyeColour: string;
  hairColour: string;
  wand: Wand;
  patronus: string;
  hogwartsStudent: boolean;
  hogwartsStaff: boolean;
  actor: string;
  alternate_actors: string[];
  alive: boolean;
  image: string;
}

export interface Wand {
  wood: string;
  core: string;
  length: number | null;
}

export type House = 'Gryffindor' | 'Slytherin' | 'Hufflepuff' | 'Ravenclaw';

export interface Spell {
  id: string;
  name: string;
  description: string;
}

export type ViewFilter = 'all' | 'students' | 'staff';
