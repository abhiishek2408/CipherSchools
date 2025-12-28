import React, { useEffect, useState } from 'react';
import { fetchAssignment, executeQuery, getHint } from '../api';
import SampleDataViewer from './SampleDataViewer';
import SQLEditor from './SQLEditor';
import ResultsPanel from './ResultsPanel';
import HintButton from './HintButton';

function AssignmentAttempt({ assignmentId, onBack }) {
  const [assignment, setAssignment] = useState(null);
  const [sql, setSQL] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [hint, setHint] = useState('');

  useEffect(() => {
    fetchAssignment(assignmentId).then(setAssignment);
  }, [assignmentId]);

  const handleExecute = async () => {
    setError('');
    setResult(null);
    if (!sql.trim()) return;
    const res = await executeQuery(sql, 'workspace_demo');
    if (res.error) setError(res.error);
    else setResult(res);
  };

  const handleHint = async () => {
    if (!assignment) return;
    setHint('');
    setError('');
    try {
      const res = await getHint(assignment.question, sql);
      if (res.error) {
        setError(res.details ? `Hint Error: ${res.details}` : 'Hint Error: Unable to fetch hint.');
        setHint('');
      } else {
        setHint(res.hint);
      }
    } catch (err) {
      setError('Hint Error: Unable to fetch hint.');
      setHint('');
    }
  };

  if (!assignment) return <div>Loading...</div>;

  return (
    <div className="assignment-attempt">
      <button onClick={onBack}>Back</button>
      <div className="question-panel">
        <h3>{assignment.title}</h3>
        <p>{assignment.question}</p>
      </div>
      <SampleDataViewer tables={assignment.sampleTables} />
      <SQLEditor value={sql} onChange={setSQL} />
      <button onClick={handleExecute}>Execute Query</button>
      <HintButton onHint={handleHint} />
      {hint && <div className="hint">{hint}</div>}
      {error && <div className="error">{error}</div>}
      <ResultsPanel result={result} />
    </div>
  );
}

export default AssignmentAttempt;
