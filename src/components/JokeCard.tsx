import type { Joke } from '../types/joke';

interface JokeCardProps {
  joke: Joke;
}

export function JokeCard({ joke }: JokeCardProps) {
  return (
    <div className="joke-card">
      <p className="joke-card__content">{joke.content}</p>
    </div>
  );
}
