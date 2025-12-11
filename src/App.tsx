import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navigation } from './components';
import { CharactersPage, CharacterDetailPage, FavoritesPage } from './pages';
import './styles/global.css';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<CharactersPage filter="all" />} />
            <Route path="/students" element={<CharactersPage filter="students" />} />
            <Route path="/staff" element={<CharactersPage filter="staff" />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/character/:id" element={<CharacterDetailPage />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
