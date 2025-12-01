import React from 'react';
import type { Character } from '../types/rickAndMorty.types';
import { CharacterCard } from './CharacterCard';

interface CharacterListProps {
  characters: Character[];
  loading: boolean;
  error: Error | null;
}

export const CharacterList: React.FC<CharacterListProps> = ({ 
  characters, 
  loading, 
  error 
}) => {
  if (loading) return <div className="loading">Loading characters...</div>;
  if (error) return <div className="error">Error: {error.message}</div>;
  if (characters.length === 0) return <div className="no-results">No characters found</div>;

  return (
    <div className="character-grid">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
};