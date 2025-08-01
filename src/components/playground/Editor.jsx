import React from 'react';
import AceEditor from 'react-ace';
import ace from 'ace-builds';

import "ace-builds/src-noconflict/mode-html";
import "ace-builds/src-noconflict/mode-css";
import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/theme-monokai";
import "ace-builds/src-noconflict/ext-language_tools";

ace.config.set('basePath', 'https://cdn.jsdelivr.net/npm/ace-builds@1.32.7/src-noconflict/');
ace.config.set('workerPath', 'https://cdn.jsdelivr.net/npm/ace-builds@1.32.7/src-noconflict/');

function Editor({ label, language, value, onChange }) {
  const handleChange = (newValue) => {
    onChange(newValue);
  };

  return (
    <div className="flex flex-col h-[300px] bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
      <div className="bg-gray-700 text-gray-200 py-2 px-4 font-semibold text-sm">
        {label}
      </div>
      <AceEditor
        mode={language}
        theme="monokai"
        value={value}
        onChange={handleChange}
        name={`editor-${label}`}
        editorProps={{ $blockScrolling: true }}
        setOptions={{
          enableBasicAutocompletion: true,
          enableLiveAutocompletion: true,
          enableSnippets: true,
          showLineNumbers: true,
          tabSize: 2,
        }}
        fontSize={14}
        showPrintMargin={false}
        showGutter={true}
        highlightActiveLine={true}
        className="flex-grow"
      />
    </div>
  );
}

export default Editor;