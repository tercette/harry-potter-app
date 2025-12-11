import axios from 'axios';
import type { Character, Spell } from '../types';

const API_BASE_URL = 'https://hp-api.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const characterService = {
  getAll: async (): Promise<Character[]> => {
    const response = await api.get<Character[]>('/characters');
    return response.data;
  },

  getStudents: async (): Promise<Character[]> => {
    const response = await api.get<Character[]>('/characters/students');
    return response.data;
  },

  getStaff: async (): Promise<Character[]> => {
    const response = await api.get<Character[]>('/characters/staff');
    return response.data;
  },

  getByHouse: async (house: string): Promise<Character[]> => {
    const response = await api.get<Character[]>(`/characters/house/${house}`);
    return response.data;
  },

  getById: async (id: string): Promise<Character | undefined> => {
    const response = await api.get<Character[]>('/characters');
    return response.data.find((char) => char.id === id);
  },
};

export const spellService = {
  getAll: async (): Promise<Spell[]> => {
    const response = await api.get<Spell[]>('/spells');
    return response.data;
  },
};
