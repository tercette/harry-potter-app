import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { House } from '../types';
import styles from './Navigation.module.css';

const houses: House[] = ['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw'];

const Navigation = () => {
  const { userHouse, setUserHouse, favorites } = useApp();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo}>
          <h1>Mischief Managed</h1>
        </NavLink>

        <nav className={styles.nav}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            All Characters
          </NavLink>
          <NavLink
            to="/students"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            Students
          </NavLink>
          <NavLink
            to="/staff"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            Staff
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            Favorites {favorites.length > 0 && <span className={styles.badge}>{favorites.length}</span>}
          </NavLink>
        </nav>

        <div className={styles.houseSelector}>
          <label htmlFor="house-select">Your House:</label>
          <select
            id="house-select"
            value={userHouse || ''}
            onChange={(e) => setUserHouse(e.target.value as House || null)}
            className={`${styles.select} ${userHouse ? styles[`house${userHouse}`] : ''}`}
          >
            <option value="">Select House</option>
            {houses.map((house) => (
              <option key={house} value={house}>
                {house}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
