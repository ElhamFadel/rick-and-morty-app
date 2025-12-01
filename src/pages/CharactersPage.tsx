import React, { useState } from 'react';
import { useCharacters } from '../hooks/useCharacters';
import { useDebounce } from '../hooks/useDebounce';
import { SearchBar } from '../components/SearchBar';
import { CharacterList } from '../components/CharacterList';

export const CharactersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  const { data, isLoading, error } = useCharacters(page, debouncedSearchTerm);

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  return (
    <div className="characters-page">
      <h2>Characters</h2>
      <SearchBar 
        value={searchTerm}
        onChange={handleSearchChange}
      />
      <CharacterList
        characters={data?.results || []}
        loading={isLoading}
        error={error as Error}
      />
      {data && (
        <div className="pagination">
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={!data.info.prev}
          >
            Previous
          </button>
          <span>Page {page} of {data.info.pages}</span>
          <button 
            onClick={() => setPage(p => p + 1)}
            disabled={!data.info.next}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};