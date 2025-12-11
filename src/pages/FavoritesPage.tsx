import { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { characterService } from '../services/api';
import type { Character } from '../types';
import { CharacterGrid } from '../components';
import styles from './FavoritesPage.module.css';

const FavoritesPage = () => {
  const { favorites } = useApp();
  const [allCharacters, setAllCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const data = await characterService.getAll();
        setAllCharacters(data);
      } catch (err) {
        console.error('Failed to fetch characters:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  const favoriteCharacters = useMemo(() => {
    return allCharacters.filter((char) => favorites.includes(char.id));
  }, [allCharacters, favorites]);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className={styles.header}>
        <h1 className={styles.title}>Your Favorites</h1>
        <p className={styles.count}>
          {favoriteCharacters.length === 0
            ? 'No favorites yet'
            : `${favoriteCharacters.length} character${favoriteCharacters.length !== 1 ? 's' : ''}`}
        </p>
      </header>

      {favoriteCharacters.length === 0 ? (
        <div className={styles.empty}>
          <p>You haven't added any favorites yet.</p>
          <p>Click the star on any character to add them here!</p>
        </div>
      ) : (
        <CharacterGrid characters={favoriteCharacters} />
      )}
    </div>
  );
};

export default FavoritesPage;
