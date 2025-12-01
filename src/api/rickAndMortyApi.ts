import axios from 'axios';
import type { Character, Episode, ApiResponse } from '../types/rickAndMorty.types';

const BASE_URL = 'https://rickandmortyapi.com/api';

const api = axios.create({
  baseURL: BASE_URL,
});

export const rickAndMortyApi = {
  getCharacters: async (page: number = 1, name?: string): Promise<ApiResponse<Character>> => {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    if (name) params.append('name', name);
    
    const response = await api.get<ApiResponse<Character>>(`/character?${params}`);
    return response.data;
  },

  getCharacter: async (id: string): Promise<Character> => {
    const response = await api.get<Character>(`/character/${id}`);
    return response.data;
  },

  getEpisode: async (id: string): Promise<Episode> => {
    const response = await api.get<Episode>(`/episode/${id}`);
    return response.data;
  },

  getMultipleEpisodes: async (ids: string[]): Promise<Episode[]> => {
    if (ids.length === 0) return [];
    const idsString = ids.join(',');
    const response = await api.get(`/episode/${idsString}`);
    return Array.isArray(response.data) ? response.data : [response.data];
  },
};