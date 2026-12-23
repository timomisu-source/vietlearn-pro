import { lazy, Suspense, useMemo } from 'react';
import { useParams } from 'react-router';
import { NotFound } from '@/app/errors';
import { GAMES, type Game } from './catalog';
import { GameFrame } from './games/shared';

export function GamePage() {
  const { id } = useParams();
  const game = GAMES.find((g) => g.id === id);
  return game ? <View key={game.id} game={game} /> : <NotFound />;
}

function View({ game }: { game: Game }) {
  const Board = useMemo(() => lazy(async () => ({ default: await game.load() })), [game]);
  return (
    <GameFrame id={game.id} title={game.title} how={game.how}>
      {(props) => <Suspense fallback={<p role="status">Setting up…</p>}><Board {...props} /></Suspense>}
    </GameFrame>
  );
}
