import React, { useState } from 'react';
import AssignmentList from './components/AssignmentList';
import AssignmentAttempt from './components/AssignmentAttempt';
import './styles/main.scss';

function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="app">
      {!selectedId ? (
        <AssignmentList onSelect={setSelectedId} />
      ) : (
        <AssignmentAttempt assignmentId={selectedId} onBack={() => setSelectedId(null)} />
      )}
    </div>
  );
}

export default App;
