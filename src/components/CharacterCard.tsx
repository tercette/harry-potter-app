import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Character } from '../types';
import { useApp } from '../context/AppContext';
import styles from './CharacterCard.module.css';

interface Props {
  character: Character;
}

const CharacterCard = ({ character }: Props) => {
  const { toggleFavorite, isFavorite, userHouse } = useApp();
  const [imageError, setImageError] = useState(false);
  const favorite = isFavorite(character.id);
  const isUserHouse = userHouse && character.house === userHouse;

  const getHouseClass = () => {
    if (!character.house) return '';
    return styles[`house${character.house}`];
  };

  const hasImage = character.image && !imageError;

  return (
    <article className={`${styles.card} ${getHouseClass()} ${isUserHouse ? styles.userHouse : ''}`}>
      <button
        className={`${styles.favoriteBtn} ${favorite ? styles.favorited : ''}`}
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(character.id);
        }}
        aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {favorite ? '★' : '☆'}
      </button>

      <Link to={`/character/${character.id}`} className={styles.link}>
        <div className={styles.imageWrapper}>
          {hasImage ? (
            <img
              src={character.image}
              alt={character.name}
              className={styles.image}
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className={styles.placeholder}>
              <svg viewBox="0 0 24 24" fill="currentColor" className={styles.placeholderIcon}>
                <path d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6 8a6 6 0 1 1 12 0A6 6 0 0 1 6 8zm2 10a3 3 0 0 0-3 3 1 1 0 1 1-2 0 5 5 0 0 1 5-5h8a5 5 0 0 1 5 5 1 1 0 1 1-2 0 3 3 0 0 0-3-3H8z"/>
              </svg>
              <span className={styles.placeholderText}>No Photo</span>
            </div>
          )}
        </div>

        <div className={styles.content}>
          <h3 className={styles.name}>{character.name}</h3>

          {character.house && (
            <span className={`${styles.house} ${getHouseClass()}`}>
              {character.house}
            </span>
          )}

          <div className={styles.meta}>
            {character.hogwartsStudent && <span className={styles.tag}>Student</span>}
            {character.hogwartsStaff && <span className={styles.tag}>Staff</span>}
            {character.wizard && <span className={styles.tag}>Wizard</span>}
          </div>

          {character.actor && (
            <p className={styles.actor}>Played by {character.actor}</p>
          )}
        </div>
      </Link>
    </article>
  );
};

export default CharacterCard;
