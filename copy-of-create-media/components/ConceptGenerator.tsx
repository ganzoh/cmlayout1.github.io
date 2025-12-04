import React, { useState } from 'react';
import { generateConcept } from '../services/gemini';
import { Sparkles, Loader2, Send } from 'lucide-react';

export const ConceptGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [concept, setConcept] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    const result = await generateConcept(topic);
    setConcept(result);
    setLoading(false);
  };

  return (
    <section id="ai-lab" className="py-24 bg-cm-paper border-b-4 border-cm-green">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white border-2 border-black shadow-[8px_8px_0px_0px_#1A2E26] overflow-hidden rounded-lg">
          
          {/* Header */}
          <div className="bg-cm-green p-6 flex items-center justify-between">
            <h3 className="font-mono text-cm-yellow text-xl flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              AI STORYBOARD LAB
            </h3>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
          </div>

          {/* Body */}
          <div className="p-8 md:p-12 bg-grid-dark bg-[size:20px_20px]">
            <p className="font-display text-3xl mb-6 text-cm-green uppercase">
              Stuck? Let's brainstorm your next culture video.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Remote team bonding, sustainability initiative..."
                className="flex-1 bg-transparent border-b-4 border-gray-300 focus:border-cm-green outline-none font-mono text-lg py-2 px-2 transition-colors placeholder:text-gray-400"
              />
              <button 
                onClick={handleGenerate}
                disabled={loading || !topic}
                className="bg-cm-green text-white px-8 py-3 font-mono font-bold hover:bg-cm-yellow hover:text-cm-green transition-colors disabled:opacity-50 flex items-center justify-center gap-2 border-2 border-transparent hover:border-black"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                GENERATE
              </button>
            </div>

            {/* Output Area */}
            {concept && (
              <div className="relative mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="absolute -top-3 -left-2 bg-yellow-200 px-2 py-1 font-mono text-xs font-bold transform -rotate-2 border border-black shadow-sm z-10">
                  GENERATED CONCEPT
                </div>
                <div className="bg-gray-50 p-6 border-l-4 border-cm-yellow font-mono text-sm md:text-base whitespace-pre-wrap leading-relaxed">
                  {concept}
                </div>
              </div>
            )}
            
             <p className="mt-6 text-xs font-mono text-gray-400 text-center">
                Powered by Google Gemini 2.5 Flash
             </p>
          </div>
        </div>
      </div>
    </section>
  );
};