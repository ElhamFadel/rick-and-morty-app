import { useQuery } from '@tanstack/react-query';
import { rickAndMortyApi } from '../api/rickAndMortyApi';

export const useCharacter = (id: string) => {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => rickAndMortyApi.getCharacter(id),
    enabled: !!id,
  });
};

export const useCharacterEpisodes = (episodeUrls: string[]) => {
  const episodeIds = episodeUrls.map((url) => url.split('/').pop() || '');
  
  return useQuery({
    queryKey: ['episodes', episodeIds],
    queryFn: () => rickAndMortyApi.getMultipleEpisodes(episodeIds),
    enabled: episodeIds.length > 0,
  });
};