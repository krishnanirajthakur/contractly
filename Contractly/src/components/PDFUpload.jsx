import { useState } from 'react';
import { extractFromPDF } from '../services/gemini';

const PDFUpload = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    const text = await file.text(); // Simple text extraction (use pdf.js for full)
    const data = await extractFromPDF(text);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto bg-slate-800/50 border border-slate-700 rounded-xl p-6">
      <h3 className="text-xl font-bold text-white mb-4">Upload Contract PDF</h3>
      <form onSubmit={handleUpload}>
        <input 
          type="file" 
          accept=".pdf" 
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg text-slate-300 file:bg-emerald-500 file:text-slate-900 file:rounded file:border-0 file:px-4 file:py-2 file:cursor-pointer"
        />
        <button 
          type="submit" 
          disabled={loading || !file}
          className="mt-4 w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-slate-900 font-bold py-3 rounded-lg transition-colors"
        >
          {loading ? 'Extracting...' : 'Extract Data'}
        </button>
      </form>
      {result && (
        <div className="mt-6 p-4 bg-slate-700 rounded-lg">
          <pre className="text-sm text-slate-300">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default PDFUpload;

