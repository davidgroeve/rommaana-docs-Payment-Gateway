import React, { useState, useRef, useCallback } from 'react';
import { ArrowUpTrayIcon, SparklesIcon, XMarkIcon, ArrowDownTrayIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/outline';
import { Button } from './Button';
import { editImage } from '../services/geminiService';

interface ImageData {
  url: string;
  mimeType: string;
}

export const ImageEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageData | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle File Upload
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate image type
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setOriginalImage({
        url: result,
        mimeType: file.type
      });
      setGeneratedImage(null); // Reset generated image when new image uploaded
      setError(null);
    };
    reader.onerror = () => setError('Failed to read file.');
    reader.readAsDataURL(file);
  };

  // Handle Generate
  const handleGenerate = async () => {
    if (!originalImage || !prompt.trim()) return;

    setIsGenerating(true);
    setError(null);

    try {
      const result = await editImage(originalImage.url, originalImage.mimeType, prompt);
      setGeneratedImage(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Reset
  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setPrompt('');
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Download
  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `nanoedit-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Render Upload State
  if (!originalImage) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[60vh] border-2 border-dashed border-slate-700 rounded-3xl bg-slate-800/30 p-12 text-center transition-colors hover:bg-slate-800/50 hover:border-indigo-500/50">
        <div className="bg-slate-800 p-6 rounded-full mb-6 shadow-xl border border-slate-700">
          <ArrowUpTrayIcon className="w-12 h-12 text-indigo-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">Upload an Image</h2>
        <p className="text-slate-400 mb-8 max-w-md text-lg">
          Start by uploading a photo you want to edit. We'll use AI to transform it based on your instructions.
        </p>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
        <Button onClick={() => fileInputRef.current?.click()} size="lg" className="text-lg px-8 py-3">
          Select Image
        </Button>
      </div>
    );
  }

  // Render Editor State
  return (
    <div className="flex flex-col h-full space-y-6">
      {/* Toolbar */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <Button variant="secondary" onClick={handleReset} className="text-sm">
            <XMarkIcon className="w-4 h-4 mr-1" />
            Start Over
        </Button>
        {generatedImage && (
            <Button variant="secondary" onClick={handleDownload} className="text-sm text-indigo-300 border-indigo-900/50 bg-indigo-900/20 hover:bg-indigo-900/40">
                <ArrowDownTrayIcon className="w-4 h-4 mr-1" />
                Download Result
            </Button>
        )}
      </div>

      {/* Image Area */}
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[500px]">
        {/* Original */}
        <div className="relative group rounded-2xl overflow-hidden bg-black/40 border border-slate-800 flex items-center justify-center">
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium z-10 border border-white/10">
            Original
          </div>
          <img 
            src={originalImage.url} 
            alt="Original" 
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Generated / Loading / Placeholder */}
        <div className="relative group rounded-2xl overflow-hidden bg-black/40 border border-slate-800 flex items-center justify-center">
           <div className="absolute top-4 left-4 bg-indigo-600/80 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium z-10 border border-white/10">
            AI Result
          </div>
          
          {isGenerating ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-20">
              <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-indigo-200 animate-pulse font-medium">Transforming your image...</p>
            </div>
          ) : null}

          {generatedImage ? (
             <img 
             src={generatedImage} 
             alt="Generated" 
             className="max-w-full max-h-full object-contain"
           />
          ) : (
            !isGenerating && (
                <div className="flex flex-col items-center text-slate-500 p-8 text-center">
                    <SparklesIcon className="w-16 h-16 mb-4 opacity-20" />
                    <p className="text-lg">Your edited image will appear here</p>
                </div>
            )
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-2xl shadow-lg sticky bottom-4 backdrop-blur-xl">
        {error && (
            <div className="mb-4 p-3 bg-red-900/30 border border-red-800/50 rounded-lg text-red-200 text-sm flex items-center">
                <span className="mr-2">⚠️</span> {error}
            </div>
        )}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-grow relative">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your edit (e.g., 'Make it look like a vintage painting', 'Add sunglasses to the cat')..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              onKeyDown={(e) => e.key === 'Enter' && !isGenerating && handleGenerate()}
            />
             <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hidden sm:block">
                Gemini 2.5 Flash
             </div>
          </div>
          <Button 
            onClick={handleGenerate} 
            disabled={!prompt.trim() || isGenerating} 
            isLoading={isGenerating}
            className="sm:w-auto w-full py-3 px-6 text-base"
            icon={<SparklesIcon className="w-5 h-5" />}
          >
            Generate
          </Button>
        </div>
      </div>
    </div>
  );
};