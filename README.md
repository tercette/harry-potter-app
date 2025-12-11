# Mischief Managed - Harry Potter Character Explorer

A React application that consumes the Harry Potter API to display characters, allowing users to explore students, staff, and mark their favorites.

## Features

- **Character Listings**: Browse all characters, filter by students only or staff only
- **Search & Filter**: Search characters by name, actor, or house. Filter by Hogwarts house
- **Character Details**: View detailed information about each character including wand details, patronus, and more
- **Favorites System**: Mark characters as favorites (persisted in localStorage)
- **House Selection**: Choose your Hogwarts house to highlight characters from your house
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **React 19** with TypeScript
- **React Router v7** for navigation
- **Axios** for API requests
- **CSS Modules** for component-scoped styling
- **Vite** as build tool

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/harry-potter-app.git

# Navigate to project directory
cd harry-potter-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Build output will be in the `dist` folder.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CharacterCard    # Individual character card with favorite toggle
│   ├── CharacterGrid    # Responsive grid layout for characters
│   ├── Navigation       # Header with navigation and house selector
│   └── SearchBar        # Search input with debounce
│
├── pages/               # Route components
│   ├── CharactersPage   # Main listing page (all/students/staff)
│   ├── CharacterDetailPage  # Individual character details
│   └── FavoritesPage    # User's favorite characters
│
├── context/             # React Context for global state
│   └── AppContext       # Favorites and house preference state
│
├── hooks/               # Custom React hooks
│   └── useCharacters    # Data fetching hooks for characters
│
├── services/            # API layer
│   └── api              # HP API service functions
│
├── types/               # TypeScript type definitions
│   └── index            # Character, House, Spell interfaces
│
└── styles/              # Global styles
    └── global.css       # CSS variables and base styles
```

## API Reference

This project uses the [Harry Potter API](https://hp-api.onrender.com/):

| Endpoint | Description |
|----------|-------------|
| `/api/characters` | All characters |
| `/api/characters/students` | Hogwarts students |
| `/api/characters/staff` | Hogwarts staff |
| `/api/characters/house/:house` | Characters by house |
| `/api/spells` | All spells |

## State Management

The app uses React Context API for global state management:

- **Favorites**: Array of character IDs, persisted to localStorage
- **User House**: Selected Hogwarts house preference, persisted to localStorage

Characters from the user's selected house are highlighted and sorted to appear first in listings.

## Styling Approach

- CSS Modules for component-scoped styles
- CSS custom properties (variables) for theming
- House-specific color schemes (Gryffindor, Slytherin, Hufflepuff, Ravenclaw)
- Mobile-first responsive design

### Color Palette

| House | Primary | Secondary |
|-------|---------|-----------|
| Gryffindor | `#740001` | `#D3A625` |
| Slytherin | `#1A472A` | `#5D5D5D` |
| Hufflepuff | `#FFD800` | `#000000` |
| Ravenclaw | `#0E1A40` | `#946B2D` |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Troubleshooting

### Console errors related to Chrome extensions

If you see errors like these in the console:

```
Denying load of chrome-extension://xxx/icons/pin-32.png
GET chrome-extension://invalid/ net::ERR_FAILED
```

These are **not related to this project**. They come from browser extensions (like "Pin Tab" or similar). To fix:

1. Open `chrome://extensions/` in your browser
2. Disable or remove the extension causing the issue
3. Reload the page

The application works correctly regardless of these errors.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [HP API](https://hp-api.onrender.com/) for the character data
- Harry Potter universe created by J.K. Rowling
