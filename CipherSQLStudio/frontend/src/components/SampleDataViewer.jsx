import React from 'react';

function SampleDataViewer({ tables }) {
  return (
    <div className="sample-data-viewer">
      <h4 className="sample-data-viewer__heading">Sample Data</h4>
      <div className="sample-data-viewer__tables">
        {tables.map(table => (
          <div className="sample-data-viewer__card" key={table.tableName}>
            <div className="sample-data-viewer__table-title">
              <span className="sample-data-viewer__icon">📋</span>
              <strong>{table.tableName}</strong>
            </div>
            <div className="sample-data-viewer__table-wrapper">
              <table className="sample-data-viewer__table">
                <thead>
                  <tr>
                    {table.columns.map(col => (
                      <th key={col.columnName}>{col.columnName}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, i) => (
                    <tr key={i}>
                      {table.columns.map(col => (
                        <td key={col.columnName}>{row[col.columnName]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SampleDataViewer;
