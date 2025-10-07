import React from 'react';
import './RepeatControl.css';

function RepeatControl({ repeatCount, onRepeatChange }) {
  const cycleOptions = [1, 3, 5, 10, 50, Infinity];
  
  const handleClick = () => {
    const currentIndex = cycleOptions.indexOf(repeatCount);
    const nextIndex = (currentIndex + 1) % cycleOptions.length;
    onRepeatChange(cycleOptions[nextIndex]);
  };

  const getRepeatText = () => {
    if (repeatCount === 1) return 'Repeat 1x';
    if (repeatCount === Infinity) return 'Repeat ∞';
    return `Repeat ${repeatCount}x`;
  };

  return (
    <button className="repeat-button" onClick={handleClick}>
      {getRepeatText()}
    </button>
  );
}

export default RepeatControl;