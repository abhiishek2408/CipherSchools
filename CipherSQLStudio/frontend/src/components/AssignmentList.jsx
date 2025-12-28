import React, { useEffect, useState } from 'react';
import { fetchAssignments } from '../api';

function AssignmentList({ onSelect }) {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    fetchAssignments().then(setAssignments);
  }, []);

  return (
    <div className="assignment-list">
      <h2 className="assignment-list__heading">SQL Assignments</h2>
      <div className="assignment-list__grid">
        {assignments.map(a => (
          <div className="assignment-card" key={a._id} onClick={() => onSelect(a._id)}>
            <div className="assignment-card__header">
              <span className={`assignment-card__difficulty assignment-card__difficulty--${a.description.toLowerCase()}`}>{a.description}</span>
              <h3 className="assignment-card__title">{a.title}</h3>
            </div>
            <div className="assignment-card__question">{a.question}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AssignmentList;
