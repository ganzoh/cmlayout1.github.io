import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-cm-green text-cm-paper py-16 border-t border-white/10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="text-center md:text-left">
          <h2 className="font-display text-4xl uppercase mb-2">Create Media</h2>
          <p className="font-mono text-sm opacity-60">Visual Storytelling for the Modern Age.</p>
        </div>

        <div className="flex gap-6">
           {['Instagram', 'Vimeo', 'LinkedIn'].map(social => (
             <a key={social} href="#" className="font-mono text-sm hover:text-cm-yellow hover:underline decoration-wavy underline-offset-4 transition-all">
                {social}
             </a>
           ))}
        </div>

        <div className="text-center md:text-right">
             <a href="mailto:hello@createmedia.com" className="font-display text-2xl hover:text-cm-yellow transition-colors">
                hello@createmedia.com
             </a>
        </div>
      </div>
    </footer>
  );
};