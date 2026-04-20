import React, { useState } from 'react';
import axios from 'axios';
import { Languages, Loader2, Copy, CheckCircle2, ArrowRightLeft } from 'lucide-react';

const Translator = () => {
  const [sourceText, setSourceText] = useState('');
  const [targetText, setTargetText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;

    setIsLoading(true);
    setError('');
    
    try {
      // Typically it should point to http://localhost:5000/api/translate if backend runs on 5000
      const response = await axios.post('http://localhost:5000/api/translate', {
        text: sourceText,
      });
      setTargetText(response.data.translation);
    } catch (err) {
      console.error(err);
      setError('Failed to translate text. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (targetText) {
      navigator.clipboard.writeText(targetText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 text-center space-y-2">
        <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-2">
          <Languages className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          Kannada to English Translator
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Translate Kannada text to English instantly with our intelligent translation engine.
        </p>
      </div>

      {/* Main Translation Interface */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Language Bars */}
        <div className="flex flex-col md:flex-row border-b border-gray-100">
          <div className="flex-1 px-6 py-4 border-b md:border-b-0 md:border-r border-gray-100 bg-gray-50/50">
            <span className="font-medium text-gray-700 flex items-center gap-2">
              Kannada
            </span>
          </div>
          <div className="hidden md:flex items-center justify-center px-4 bg-gray-50/50 border-r border-gray-100">
            <ArrowRightLeft className="w-5 h-5 text-gray-400" />
          </div>
          <div className="flex-1 px-6 py-4 bg-gray-50/50">
            <span className="font-medium text-gray-700 flex items-center gap-2">
              English
            </span>
          </div>
        </div>

        {/* Text Areas */}
        <div className="flex flex-col md:flex-row min-h-[300px]">
          {/* Source Text Area */}
          <div className="flex-1 p-6 relative group">
            <textarea
              className="w-full h-full min-h-[250px] resize-none border-none outline-none text-lg md:text-xl text-gray-800 placeholder-gray-400 bg-transparent"
              placeholder="Type or paste Kannada text here..."
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              dir="auto"
            />
            {sourceText && (
              <button 
                onClick={() => setSourceText('')}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 p-1"
                aria-label="Clear text"
              >
                ✕
              </button>
            )}
          </div>

          <div className="hidden md:block w-px bg-gray-100" />

          {/* Target Text Area */}
          <div className="flex-1 p-6 relative bg-gray-50/30">
            <textarea
              className="w-full h-full min-h-[250px] resize-none border-none outline-none text-lg md:text-xl text-gray-800 placeholder-gray-400 bg-transparent"
              placeholder="Translation will appear here"
              value={targetText}
              readOnly
              dir="auto"
            />
            
            {/* Action Buttons for Target */}
            {targetText && (
              <div className="absolute bottom-6 right-6 flex gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors flex items-center gap-2 bg-white shadow-sm border border-gray-200"
                  title="Copy translation"
                >
                  {copied ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                  <span className="text-sm font-medium pr-1 hidden sm:inline-block">
                    {copied ? 'Copied!' : 'Copy'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-red-500 font-medium">
            {error && <p>{error}</p>}
          </div>
          
          <button
            onClick={handleTranslate}
            disabled={isLoading || !sourceText.trim()}
            className={`
              w-full sm:w-auto px-8 py-3 rounded-full font-semibold text-white
              flex items-center justify-center gap-2 transition-all shadow-md
              ${(!sourceText.trim() || isLoading) 
                ? 'bg-blue-300 cursor-not-allowed shadow-none' 
                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-95'}
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Translating...
              </>
            ) : (
              'Translate to English'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Translator;
