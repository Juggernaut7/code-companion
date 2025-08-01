import React from 'react';

function LivePreview({ code }) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 flex flex-col h-full">
      <h2 className="text-xl font-semibold mb-4 text-gray-200">
        Live Preview
      </h2>
      <div className="bg-white flex-grow rounded-lg overflow-hidden border border-gray-700">
        <iframe
          srcDoc={code}
          title="live-preview"
          sandbox="allow-scripts"
          className="w-full h-full"
        />
      </div>
    </div>
  );
}

export default LivePreview;