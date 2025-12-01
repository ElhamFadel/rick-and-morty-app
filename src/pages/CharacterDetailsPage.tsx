import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCharacter, useCharacterEpisodes } from '../hooks/useCharacter';
import { EpisodeList } from '../components/EpisodeList';

export const CharacterDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: character, isLoading, error } = useCharacter(id || '');
  const { 
    data: episodes, 
    isLoading: episodesLoading, 
    error: episodesError 
  } = useCharacterEpisodes(character?.episode || []);

  if (isLoading) return <div className="loading">Loading character...</div>;
  if (error) return <div className="error">Error: {(error as Error).message}</div>;
  if (!character) return <div className="error">Character not found</div>;

  return (
    <div className="character-details">
      <Link to="/" className="back-link">← Back to Characters</Link>
      
      <div className="character-detail-content">
        <img src={character.image} alt={character.name} className="character-image" />
        
        <div className="character-info-section">
          <h2>{character.name}</h2>
          
          <div className="info-grid">
            <div className="info-item">
              <strong>Status:</strong> {character.status}
            </div>
            <div className="info-item">
              <strong>Species:</strong> {character.species}
            </div>
            <div className="info-item">
              <strong>Type:</strong> {character.type || 'N/A'}
            </div>
            <div className="info-item">
              <strong>Gender:</strong> {character.gender}
            </div>
            <div className="info-item">
              <strong>Origin:</strong> {character.origin.name}
            </div>
            <div className="info-item">
              <strong>Location:</strong> {character.location.name}
            </div>
          </div>
        </div>
      </div>
      
      <EpisodeList 
        episodes={episodes || []}
        loading={episodesLoading}
        error={episodesError as Error}
      />
    </div>
  );
};