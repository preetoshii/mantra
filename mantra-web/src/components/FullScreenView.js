import React, { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import './FullScreenView.css';

function FullScreenView({ affirmations, currentIndex, onSwipe, onDescriptionEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    setTranslateX(-currentIndex * 100);
  }, [currentIndex]);

  const handlers = useSwipeable({
    onSwipedLeft: () => {
      if (currentIndex < affirmations.length - 1) {
        onSwipe(currentIndex + 1);
      }
    },
    onSwipedRight: () => {
      if (currentIndex > 0) {
        onSwipe(currentIndex - 1);
      }
    },
    preventDefaultTouchmoveEvent: true,
    trackMouse: true
  });

  const startEditing = (affirmation) => {
    setEditingId(affirmation.id);
    setEditText(affirmation.situation);
  };

  const saveEdit = () => {
    if (editingId && editText.trim()) {
      onDescriptionEdit(editingId, editText.trim());
    }
    setEditingId(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const handleDoubleClick = (affirmation) => {
    startEditing(affirmation);
  };

  return (
    <div className="full-screen-container" {...handlers}>
      <div 
        className="slides-wrapper"
        style={{ transform: `translateX(${translateX}%)` }}
      >
        {affirmations.map((affirmation) => (
          <div key={affirmation.id} className="slide">
            {editingId === affirmation.id ? (
              <div className="edit-container">
                <textarea
                  className="edit-input"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  autoFocus
                />
                <div className="edit-buttons">
                  <button className="edit-button" onClick={saveEdit}>Save</button>
                  <button className="edit-button" onClick={cancelEdit}>Cancel</button>
                </div>
              </div>
            ) : (
              <div 
                className="text-container"
                onDoubleClick={() => handleDoubleClick(affirmation)}
              >
                <h2 className="situation-text">{affirmation.situation}</h2>
                <p className="edit-hint">Double-click to edit</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="navigation-dots">
        {affirmations.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => onSwipe(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default FullScreenView;