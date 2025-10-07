import React, { useState } from 'react';
import './ListView.css';

function ListView({ affirmations, currentIndex, onItemPress, onDescriptionEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const startEditing = (e, affirmation) => {
    e.stopPropagation();
    setEditingId(affirmation.id);
    setEditText(affirmation.situation);
  };

  const saveEdit = (e) => {
    e.stopPropagation();
    if (editingId && editText.trim()) {
      onDescriptionEdit(editingId, editText.trim());
    }
    setEditingId(null);
    setEditText('');
  };

  const cancelEdit = (e) => {
    e.stopPropagation();
    setEditingId(null);
    setEditText('');
  };

  const handleKeyPress = (e, affirmation) => {
    if (e.key === 'Enter' && e.shiftKey) {
      startEditing(e, affirmation);
    }
  };

  return (
    <div className="list-view-container">
      {affirmations.map((affirmation, index) => (
        <div key={affirmation.id}>
          {editingId === affirmation.id ? (
            <div className="edit-item">
              <input
                type="text"
                className="edit-list-input"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    saveEdit(e);
                  }
                }}
                autoFocus
                onClick={(e) => e.stopPropagation()}
              />
              <div className="edit-list-buttons">
                <button className="edit-list-button" onClick={saveEdit}>Save</button>
                <button className="edit-list-button" onClick={cancelEdit}>Cancel</button>
              </div>
            </div>
          ) : (
            <div
              className={`list-item ${index === currentIndex ? 'current' : ''}`}
              onClick={() => onItemPress(index)}
              onDoubleClick={(e) => startEditing(e, affirmation)}
              onKeyPress={(e) => handleKeyPress(e, affirmation)}
              tabIndex={0}
            >
              <span className="item-text">{affirmation.situation}</span>
            </div>
          )}
        </div>
      ))}
      <div className="list-hint">Double-click to edit • Click to play</div>
    </div>
  );
}

export default ListView;