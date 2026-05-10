import { useState, useEffect } from 'react';
import { fetchRandomJokes } from './api/randomJokes';
import type { Joke } from './types/joke';
import { JokeCard } from './components/JokeCard';

function App() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasNextPage, setHasNextPage] = useState(true);

  useEffect(() => {
    async function loadJokes() {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchRandomJokes(page);
        setJokes(result.jokes);
        setCurrentIndex(0);
        setHasNextPage(result.hasNextPage);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch jokes');
      } finally {
        setLoading(false);
      }
    }
    loadJokes();
  }, [page]);

  const currentJoke = jokes[currentIndex] || null;

  const nextJoke = () => {
    if (currentIndex < jokes.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else if (hasNextPage) {
      setPage(prev => prev + 1);
    }
  };

  const prevJoke = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading jokes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="app">
      <h1 className="app__title">Jokes Viewer</h1>

      {currentJoke && <JokeCard joke={currentJoke} />}

      <div className="joke-navigation">
        <button
          onClick={prevJoke}
          disabled={currentIndex === 0 && page === 1}
          className="joke-navigation__button joke-navigation__button--prev"
        >
          ← Previous
        </button>

        <div className="joke-navigation__info">
          Page {page} • Joke {currentIndex + 1} of {jokes.length}
        </div>

        <button
          onClick={nextJoke}
          disabled={currentIndex === jokes.length - 1 && !hasNextPage}
          className="joke-navigation__button joke-navigation__button--next"
        >
          Next →
        </button>
      </div>

      <div className="joke-dots">
        {jokes.map((_, i) => (
          <div
            key={i}
            className={`joke-dots__dot ${i === currentIndex ? 'joke-dots__dot--active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
