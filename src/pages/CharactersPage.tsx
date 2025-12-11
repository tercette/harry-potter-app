import { useState, useMemo, useCallback } from 'react';
import { useCharacters } from '../hooks/useCharacters';
import { CharacterGrid, SearchBar } from '../components';
import type { ViewFilter, House } from '../types';
import { useApp } from '../context/AppContext';
import styles from './CharactersPage.module.css';

interface Props {
  filter: ViewFilter;
}

const titles: Record<ViewFilter, string> = {
  all: 'All Characters',
  students: 'Hogwarts Students',
  staff: 'Hogwarts Staff',
};

const CharactersPage = ({ filter }: Props) => {
  const { characters, loading, error } = useCharacters(filter);
  const { userHouse } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [houseFilter, setHouseFilter] = useState<House | ''>('');

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query.toLowerCase());
  }, []);

  const filteredCharacters = useMemo(() => {
    let result = characters;

    if (searchQuery) {
      result = result.filter(
        (char) =>
          char.name.toLowerCase().includes(searchQuery) ||
          char.actor?.toLowerCase().includes(searchQuery) ||
          char.house?.toLowerCase().includes(searchQuery)
      );
    }

    if (houseFilter) {
      result = result.filter((char) => char.house === houseFilter);
    }

    if (userHouse) {
      result = [...result].sort((a, b) => {
        if (a.house === userHouse && b.house !== userHouse) return -1;
        if (b.house === userHouse && a.house !== userHouse) return 1;
        return 0;
      });
    }

    return result;
  }, [characters, searchQuery, houseFilter, userHouse]);

  if (error) {
    return (
      <div className="container">
        <div className="error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className={styles.header}>
        <h1 className={styles.title}>{titles[filter]}</h1>
        <p className={styles.count}>
          {loading ? 'Loading...' : `${filteredCharacters.length} characters`}
        </p>
      </header>

      <div className={styles.filters}>
        <SearchBar onSearch={handleSearch} />

        <select
          value={houseFilter}
          onChange={(e) => setHouseFilter(e.target.value as House | '')}
          className={styles.houseFilter}
        >
          <option value="">All Houses</option>
          <option value="Gryffindor">Gryffindor</option>
          <option value="Slytherin">Slytherin</option>
          <option value="Hufflepuff">Hufflepuff</option>
          <option value="Ravenclaw">Ravenclaw</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner" />
        </div>
      ) : (
        <CharacterGrid
          characters={filteredCharacters}
          emptyMessage="No characters match your search"
        />
      )}
    </div>
  );
};

export default CharactersPage;
