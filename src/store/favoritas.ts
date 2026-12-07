import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type EstadoFavoritas = {
  favoritas: string[];
  alternarFavorita: (id: string) => void;
};

export const useFavoritas = create<EstadoFavoritas>()(
  persist(
    (set) => ({
      favoritas: [],
      alternarFavorita: (id) =>
        set((estado) => ({
          favoritas: estado.favoritas.includes(id)
            ? estado.favoritas.filter((favorita) => favorita !== id)
            : [...estado.favoritas, id],
        })),
    }),
    { name: 'pulso-abierto-favoritas' },
  ),
);
