import React from 'react';
import type { Episode } from '../types/rickAndMorty.types';

interface EpisodeListProps {
  episodes: Episode[];
  loading: boolean;
  error: Error | null;
}

export const EpisodeList: React.FC<EpisodeListProps> = ({ 
  episodes, 
  loading, 
  error 
}) => {
  if (loading) return <div className="loading">Loading episodes...</div>;
  if (error) return <div className="error">Error loading episodes</div>;
  
  return (
    <div className="episode-list">
      <h3>Episodes ({episodes.length})</h3>
      <ul>
        {episodes.map((episode) => (
          <li key={episode.id}>
            <strong>{episode.episode}</strong> - {episode.name} ({episode.air_date})
          </li>
        ))}
      </ul>
    </div>
  );
};