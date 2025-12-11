import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacters';
import { useApp } from '../context/AppContext';
import styles from './CharacterDetailPage.module.css';

const CharacterDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { character, loading, error } = useCharacter(id || '');
  const { toggleFavorite, isFavorite } = useApp();
  const [imageError, setImageError] = useState(false);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="container">
        <div className="error">
          <p>{error || 'Character not found'}</p>
          <Link to="/">Back to characters</Link>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(character.id);
  const hasImage = character.image && !imageError;

  const getHouseClass = () => {
    if (!character.house) return '';
    return styles[`house${character.house}`];
  };

  const infoItems = [
    { label: 'Species', value: character.species },
    { label: 'Gender', value: character.gender },
    { label: 'Date of Birth', value: character.dateOfBirth },
    { label: 'Ancestry', value: character.ancestry },
    { label: 'Eye Colour', value: character.eyeColour },
    { label: 'Hair Colour', value: character.hairColour },
    { label: 'Patronus', value: character.patronus },
  ].filter((item) => item.value);

  const wandInfo =
    character.wand?.wood || character.wand?.core
      ? `${character.wand.wood} wood, ${character.wand.core} core${
          character.wand.length ? `, ${character.wand.length}"` : ''
        }`
      : null;

  return (
    <div className="container">
      <button onClick={() => navigate(-1)} className={styles.backBtn}>
        ← Back
      </button>

      <article className={`${styles.detail} ${getHouseClass()}`}>
        <div className={styles.imageSection}>
          {hasImage ? (
            <img
              src={character.image}
              alt={character.name}
              className={styles.image}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className={styles.placeholder}>
              <svg viewBox="0 0 24 24" fill="currentColor" className={styles.placeholderIcon}>
                <path d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6 8a6 6 0 1 1 12 0A6 6 0 0 1 6 8zm2 10a3 3 0 0 0-3 3 1 1 0 1 1-2 0 5 5 0 0 1 5-5h8a5 5 0 0 1 5 5 1 1 0 1 1-2 0 3 3 0 0 0-3-3H8z"/>
              </svg>
              <span className={styles.placeholderText}>No Photo Available</span>
            </div>
          )}
        </div>

        <div className={styles.infoSection}>
          <header className={styles.header}>
            <h1 className={styles.name}>{character.name}</h1>

            <button
              className={`${styles.favoriteBtn} ${favorite ? styles.favorited : ''}`}
              onClick={() => toggleFavorite(character.id)}
            >
              {favorite ? '★ Remove from Favorites' : '☆ Add to Favorites'}
            </button>
          </header>

          {character.alternate_names.length > 0 && (
            <p className={styles.altNames}>
              Also known as: {character.alternate_names.join(', ')}
            </p>
          )}

          <div className={styles.tags}>
            {character.house && (
              <span className={`${styles.house} ${getHouseClass()}`}>
                {character.house}
              </span>
            )}
            {character.hogwartsStudent && <span className={styles.tag}>Student</span>}
            {character.hogwartsStaff && <span className={styles.tag}>Staff</span>}
            {character.wizard && <span className={styles.tag}>Wizard</span>}
            {!character.alive && <span className={`${styles.tag} ${styles.deceased}`}>Deceased</span>}
          </div>

          {character.actor && (
            <p className={styles.actor}>
              Portrayed by <strong>{character.actor}</strong>
            </p>
          )}

          <dl className={styles.info}>
            {infoItems.map(({ label, value }) => (
              <div key={label} className={styles.infoItem}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}

            {wandInfo && (
              <div className={styles.infoItem}>
                <dt>Wand</dt>
                <dd>{wandInfo}</dd>
              </div>
            )}
          </dl>
        </div>
      </article>
    </div>
  );
};

export default CharacterDetailPage;
