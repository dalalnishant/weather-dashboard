import React, { useState, useEffect, useRef, useCallback } from 'react';
import { searchLocations } from '../services/weatherApi';
import { useDebounce } from '../hooks/useDebounce';
import './LocationSearch.css';

function LocationSearch({ onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    setLoading(true);
    let cancelled = false;

    searchLocations(debouncedQuery, 5)
      .then((data) => {
        if (!cancelled) {
          const locations = data?.results || [];
          setResults(locations);
          setIsOpen(locations.length > 0);
          setActiveIndex(-1);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResults([]);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [debouncedQuery]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSelect = useCallback((location) => {
    setQuery(location.name);
    setIsOpen(false);
    setResults([]);
    onSelect(location);
  }, [onSelect]);

  const handleKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(i => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      handleSelect(results[activeIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className="location-search" ref={containerRef}>
      <div className="search-input-wrapper">
        <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Search city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => results.length > 0 && setIsOpen(true)}
          aria-label="Search for a city"
          autoComplete="off"
        />
        {loading && <span className="search-spinner" />}
      </div>

      {isOpen && results.length > 0 && (
        <ul className="search-results" role="listbox">
          {results.map((loc, i) => (
            <li
              key={loc.id || i}
              className={`search-result-item ${i === activeIndex ? 'active' : ''}`}
              onClick={() => handleSelect(loc)}
              role="option"
              aria-selected={i === activeIndex}
            >
              <div className="result-main">
                <span className="result-name">{loc.name}</span>
                <span className="result-region">
                  {[loc.admin1, loc.countryName].filter(Boolean).join(', ')}
                </span>
              </div>
              <span className="result-coords">
                {loc.latitude?.toFixed(2)}°, {loc.longitude?.toFixed(2)}°
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LocationSearch;