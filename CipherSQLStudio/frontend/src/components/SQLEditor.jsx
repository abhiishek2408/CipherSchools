import React from 'react';
import MonacoEditor from '@monaco-editor/react';

function SQLEditor({ value, onChange }) {
  return (
    <div className="sql-editor-container">
      <div className="sql-editor-header">
        <div className="window-dots">
          <span className="dot red"></span>
          <span className="dot amber"></span>
          <span className="dot green"></span>
        </div>
        <span className="file-name">query.sql</span>
      </div>
      
      <div className="sql-editor-wrapper">
        <MonacoEditor
          height="220px"
          defaultLanguage="sql"
          value={value}
          onChange={onChange}
          options={{
            fontSize: 15,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            cursorSmoothCaretAnimation: "on",
            padding: { top: 16, bottom: 16 },
            fontFamily: "'Fira Code', 'Cascadia Code', monospace",
            fontLigatures: true,
          }}
        />
      </div>
    </div>
  );
}

export default SQLEditor;
