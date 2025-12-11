import type { Character } from '../types';
import CharacterCard from './CharacterCard';
import styles from './CharacterGrid.module.css';

interface Props {
  characters: Character[];
  emptyMessage?: string;
}

const CharacterGrid = ({ characters, emptyMessage = 'No characters found' }: Props) => {
  if (characters.length === 0) {
    return (
      <div className={styles.empty}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
};

export default CharacterGrid;
