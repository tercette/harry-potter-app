import { useState, useEffect } from 'react';
import type { Character, ViewFilter } from '../types';
import { characterService } from '../services/api';

export const useCharacters = (filter: ViewFilter) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError(null);
      try {
        let data: Character[];
        switch (filter) {
          case 'students':
            data = await characterService.getStudents();
            break;
          case 'staff':
            data = await characterService.getStaff();
            break;
          default:
            data = await characterService.getAll();
        }
        setCharacters(data);
      } catch (err) {
        setError('Failed to fetch characters. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [filter]);

  return { characters, loading, error };
};

export const useCharacter = (id: string) => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await characterService.getById(id);
        if (data) {
          setCharacter(data);
        } else {
          setError('Character not found');
        }
      } catch (err) {
        setError('Failed to fetch character details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCharacter();
    }
  }, [id]);

  return { character, loading, error };
};
