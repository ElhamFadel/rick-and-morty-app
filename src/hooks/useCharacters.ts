import { useQuery } from '@tanstack/react-query';
import { rickAndMortyApi } from '../api/rickAndMortyApi';

export const useCharacters = (page: number = 1, searchTerm?: string) => {
  return useQuery({
    queryKey: ['characters', page, searchTerm],
    queryFn: () => rickAndMortyApi.getCharacters(page, searchTerm),
    enabled: true,
  });
};