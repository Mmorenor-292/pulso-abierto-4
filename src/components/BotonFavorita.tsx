import { useFavoritas } from '../store/favoritas.ts';

type BotonFavoritaProps = {
  id: string;
};

export function BotonFavorita({ id }: BotonFavoritaProps) {
  const esFavorita = useFavoritas((estado) => estado.favoritas.includes(id));
  const alternarFavorita = useFavoritas((estado) => estado.alternarFavorita);
  return (
    <button type="button" aria-pressed={esFavorita} onClick={() => alternarFavorita(id)}>
      <span aria-hidden="true">{esFavorita ? '★' : '☆'}</span> Favorita
    </button>
  );
}
