import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PromptInput from '../components/playground/PromptInput';
import Editor from '../components/playground/Editor';
import LivePreview from '../components/playground/LivePreview';
import { parseCodeBlocks } from '../utils/parser';
import { motion } from 'framer-motion';

function HomePage() {
  const [htmlCode, setHtmlCode] = useState("");
  const [cssCode, setCssCode] = useState("");
  const [jsCode, setJsCode] = useState("");
  const [livePreviewCode, setLivePreviewCode] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const fullCode = `
      <html>
        <head>
          <style>${cssCode}</style>
        </head>
        <body>
          ${htmlCode}
          <script>${jsCode}</script>
        </body>
      </html>
    `;
    setLivePreviewCode(fullCode);
  }, [htmlCode, cssCode, jsCode]);

  const handleCodeGenerated = (aiResponse) => {
    const { html, css, js } = parseCodeBlocks(aiResponse);
    setHtmlCode(html);
    setCssCode(css);
    setJsCode(js);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100">
      <Navbar />
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-16 px-4 bg-gray-800 border-b border-gray-700"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-100 mb-4">
          Code <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Companion</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
          Generate clean, responsive frontend code with a single prompt and see it come to life instantly.
        </p>
        <a href="#playground" className="inline-block">
          <motion.button 
            className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg text-lg shadow-lg hover:bg-blue-700 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Generating
          </motion.button>
        </a>
      </motion.div>

      <main id="playground" className="container mx-auto px-4 py-10 flex-grow grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col space-y-6">
          <PromptInput onCodeGenerated={handleCodeGenerated} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Editor label="HTML" language="html" value={htmlCode} onChange={setHtmlCode} />
            <Editor label="CSS" language="css" value={cssCode} onChange={setCssCode} />
            <Editor label="JS" language="javascript" value={jsCode} onChange={setJsCode} />
          </div>
        </div>
        <div className="flex flex-col">
          <LivePreview code={livePreviewCode} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;