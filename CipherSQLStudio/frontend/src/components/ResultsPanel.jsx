import React from 'react';

function ResultsPanel({ result }) {
  if (!result) return null;
  return (
    <div className="results-panel">
      <h4 className="results-panel__heading">Results</h4>
      <div className="results-panel__table-wrapper">
        <table className="results-panel__table">
          <thead>
            <tr>
              {result.fields.map(f => <th key={f}>{f}</th>)}
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, i) => (
              <tr key={i}>
                {result.fields.map(f => <td key={f}>{row[f]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ResultsPanel;
