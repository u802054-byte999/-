
import React, { useState, useCallback, useEffect } from 'react';
import { AppStatus } from './types';
import { solveProblemFromImage } from './services/geminiService';
import Header from './components/Header';
import ImageInput from './components/ImageInput';
import Loader from './components/Loader';
import SolutionDisplay from './components/SolutionDisplay';

// Helper function to convert a File to a base64 string
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string; } }> => {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        if (typeof reader.result === 'string') {
            resolve(reader.result.split(',')[1]);
        } else {
            reject(new Error("Failed to read file as base64 string."));
        }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
  const data = await base64EncodedDataPromise;
  return {
    inlineData: {
      mimeType: file.type,
      data,
    },
  };
};


const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [solution, setSolution] = useState<string>('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!imageFile) {
      setImagePreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreviewUrl(objectUrl);

    // Free memory when the component unmounts
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);


  const handleImageChange = (file: File) => {
    setImageFile(file);
    setStatus(AppStatus.IDLE);
    setSolution('');
    setError('');
  };

  const handleSubmit = useCallback(async () => {
    if (!imageFile) {
      setError('請先選擇一張圖片。');
      setStatus(AppStatus.ERROR);
      return;
    }

    setStatus(AppStatus.PROCESSING);
    setError('');
    setSolution('');

    try {
      const imagePart = await fileToGenerativePart(imageFile);
      const result = await solveProblemFromImage(imagePart);
      setSolution(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '發生未知錯誤。';
      setError(`解題失敗：${errorMessage}`);
      setStatus(AppStatus.ERROR);
    }
  }, [imageFile]);
  
  const isProcessing = status === AppStatus.PROCESSING;

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-200 transition-colors duration-300">
      <Header />
      <main className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col items-center">
            <ImageInput onImageChange={handleImageChange} disabled={isProcessing} />

            {imagePreviewUrl && (
                <div className="mt-8 w-full">
                    <h3 className="text-lg font-semibold text-center mb-4 text-slate-700 dark:text-slate-300">題目預覽</h3>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
                        <img src={imagePreviewUrl} alt="Problem preview" className="rounded-lg max-h-96 mx-auto" />
                    </div>
                </div>
            )}
            
            {imageFile && (
                 <button 
                    onClick={handleSubmit}
                    disabled={isProcessing}
                    className="mt-6 w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 dark:disabled:bg-blue-800 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900 transition-all transform hover:scale-105"
                 >
                   {isProcessing ? '解題中...' : '開始解題'}
                 </button>
            )}

            <div className="w-full mt-4">
              {status === AppStatus.PROCESSING && <Loader />}
              {status === AppStatus.SUCCESS && solution && <SolutionDisplay solution={solution} />}
              {status === AppStatus.ERROR && error && (
                <div className="w-full mt-6 text-center p-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg">
                    <p>{error}</p>
                </div>
              )}
               {status === AppStatus.IDLE && !imageFile && (
                  <div className="text-center p-8 mt-4 bg-white/50 dark:bg-slate-800/50 rounded-lg">
                    <p className="text-slate-500 dark:text-slate-400">請上傳或拍攝一張數學或化學題目照片開始解題。</p>
                  </div>
                )}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;
