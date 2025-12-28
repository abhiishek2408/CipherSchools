import React from 'react';

function HintButton({ onHint }) {
  return (
    <button className="hint-btn" onClick={onHint}>
      Get Hint
    </button>
  );
}

export default HintButton;
