import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import FullScreenView from './components/FullScreenView';
import ListView from './components/ListView';
import RepeatControl from './components/RepeatControl';
import { getAffirmations } from './data/affirmations';

function App() {
  const [voice, setVoice] = useState(() => localStorage.getItem('selectedVoice') || 'fiery');
  const [affirmations, setAffirmations] = useState(() => getAffirmations(voice));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isListView, setIsListView] = useState(false);
  const [repeatCount, setRepeatCount] = useState(1);
  const [currentRepetition, setCurrentRepetition] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playHistory, setPlayHistory] = useState([]);
  const [audioDuration, setAudioDuration] = useState(0);
  
  const audioRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    loadCustomDescriptions();
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    // Update affirmations when voice changes
    const newAffirmations = getAffirmations(voice);
    setAffirmations(newAffirmations);
    loadCustomDescriptions();
    localStorage.setItem('selectedVoice', voice);
    
    // Stop current playback
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [voice]);

  const loadCustomDescriptions = () => {
    try {
      const stored = localStorage.getItem('customDescriptions');
      if (stored) {
        const descriptions = JSON.parse(stored);
        setAffirmations(prevAffirmations => prevAffirmations.map(aff => ({
          ...aff,
          situation: descriptions[aff.id] || aff.situation
        })));
      }
    } catch (error) {
      console.error('Error loading custom descriptions:', error);
    }
  };

  const saveCustomDescription = (id, newDescription) => {
    try {
      const descriptions = {};
      affirmations.forEach(aff => {
        descriptions[aff.id] = aff.id === id ? newDescription : aff.situation;
      });
      localStorage.setItem('customDescriptions', JSON.stringify(descriptions));
      
      setAffirmations(affirmations.map(aff => ({
        ...aff,
        situation: aff.id === id ? newDescription : aff.situation
      })));
    } catch (error) {
      console.error('Error saving custom description:', error);
    }
  };

  const playAffirmation = (index = currentIndex) => {
    if (audioRef.current) {
      audioRef.current.src = affirmations[index].audioFile;
      audioRef.current.load();
      
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(error => {
            console.error("Error playing audio:", error);
            setIsPlaying(false);
          });
      }
    }
  };

  const handleAudioEnd = () => {
    const pauseDuration = audioDuration * 1.5;
    
    timeoutRef.current = setTimeout(() => {
      if (currentRepetition < repeatCount || repeatCount === Infinity) {
        // Play same affirmation again
        setCurrentRepetition(prev => prev + 1);
        playAffirmation(currentIndex);
      } else {
        // Move to next affirmation
        const newIndex = getNextShuffleIndex();
        setCurrentIndex(newIndex);
        setCurrentRepetition(1);
        playAffirmation(newIndex);
      }
    }, pauseDuration);
  };

  const getNextShuffleIndex = () => {
    const availableIndices = affirmations
      .map((_, index) => index)
      .filter(index => !playHistory.slice(-7).includes(index) && index !== currentIndex);
    
    if (availableIndices.length === 0) {
      return Math.floor(Math.random() * affirmations.length);
    }
    
    const randomIndex = Math.floor(Math.random() * availableIndices.length);
    const newIndex = availableIndices[randomIndex];
    
    setPlayHistory(prev => [...prev, currentIndex].slice(-7));
    return newIndex;
  };

  const togglePlayPause = () => {
    if (!audioRef.current) {
      console.error("Audio element not initialized");
      return;
    }
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    } else {
      playAffirmation();
    }
  };

  const handleSwipe = (newIndex) => {
    // Clear any pending timeouts
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Stop current audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    
    // Set new index and reset repetition
    setCurrentIndex(newIndex);
    setCurrentRepetition(1);
    
    // If was playing, start playing new one
    if (isPlaying) {
      playAffirmation(newIndex);
    }
  };

  const handleListItemPress = (index) => {
    if (index === currentIndex && isPlaying) {
      // Same item clicked while playing - do nothing
      return;
    }
    
    // Clear any pending timeouts
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Stop current audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    
    // Set new index and play
    setCurrentIndex(index);
    setCurrentRepetition(1);
    playAffirmation(index);
  };

  return (
    <div className="app">
      <audio 
        ref={audioRef}
        onEnded={handleAudioEnd}
        onLoadedMetadata={(e) => setAudioDuration(e.target.duration * 1000)}
      />
      
      <header className="header">
        <div className="header-left">
          <RepeatControl 
            repeatCount={repeatCount} 
            onRepeatChange={setRepeatCount} 
          />
        </div>
        
        <button className="play-pause-button" onClick={togglePlayPause}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        
        <button className="voice-toggle" onClick={() => setVoice(voice === 'fiery' ? 'sharp' : 'fiery')}>
          {voice === 'fiery' ? 'Fiery' : 'Sharp'}
        </button>
        
        <button className="view-toggle" onClick={() => setIsListView(!isListView)}>
          {isListView ? 'Full' : 'List'}
        </button>
      </header>
      
      <main className="main-content">
        {isListView ? (
          <ListView
            affirmations={affirmations}
            currentIndex={currentIndex}
            onItemPress={handleListItemPress}
            onDescriptionEdit={saveCustomDescription}
          />
        ) : (
          <FullScreenView
            affirmations={affirmations}
            currentIndex={currentIndex}
            onSwipe={handleSwipe}
            onDescriptionEdit={saveCustomDescription}
          />
        )}
      </main>
    </div>
  );
}

export default App;