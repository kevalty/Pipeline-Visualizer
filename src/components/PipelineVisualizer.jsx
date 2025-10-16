// src/components/PipelineVisualizer.jsx
import React from 'react';

// --- DATA: Information for each pipeline stage ---
const pipelineStages = [
  {
    name: 'Push to GitHub',
    icon: (props) => <svg {...props} fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.565 22.092 24 17.592 24 12.294 24 5.522 18.627 0 12 0z"/></svg>,
    code: `on:
  push:
    branches: [ main ]`
  },
  {
    name: 'Build Project',
    icon: (props) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>,
    code: `steps:
- uses: actions/checkout@v3
- uses: actions/setup-node@v3
  with:
    node-version: '18'
- name: Install Dependencies
  run: npm install
- name: Build
  run: npm run build`
  },
  {
    name: 'Run Tests',
    icon: (props) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
    code: `- name: Run Tests
  run: npm test`
  },
  {
    name: 'Deploy',
    icon: (props) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>,
    code: `- name: Deploy to Netlify
  uses: nwtgck/actions-netlify@v1.2
  with:
    publish-dir: './dist'
    production-branch: main
    github-token: \${{ secrets.GITHUB_TOKEN }}
    deploy-message: "Deploy from GitHub Actions"
  env:
    NETLIFY_AUTH_TOKEN: \${{ secrets.NETLIFY_AUTH_TOKEN }}
    NETLIFY_SITE_ID: \${{ secrets.NETLIFY_SITE_ID }}`
  }
];

// --- Sub-component for syntax-highlighted code tooltip ---
const CodeTooltip = ({ code }) => {
  const highlightSyntax = (text) => {
    return text.replace(/^(on|push|branches|steps|uses|with|name|run|env):/gm, '<span class="text-purple-400">$&</span>')
               .replace(/(\$\{{.*?}})/g, '<span class="text-amber-400">$&</span>')
               .replace(/(\[.*?\]|'.*?'|".*?")/g, '<span class="text-emerald-400">$&</span>')
               .replace(/(- uses:|- name:|- run:)/g, '<span class="text-slate-400">$&</span>');
  };

  return (
    <div className="absolute bottom-full mb-4 w-80 bg-slate-900 border border-slate-700 rounded-lg shadow-xl p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
      <pre className="text-sm text-slate-200 font-mono whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: highlightSyntax(code) }} />
      <div className="absolute left-1/2 -bottom-2 w-4 h-4 bg-slate-900 border-r border-b border-slate-700 transform -translate-x-1/2 rotate-45"></div>
    </div>
  );
};

// --- Sub-component for a single pipeline stage ---
const PipelineStage = ({ stage, isLast }) => (
  <div className="flex items-center group">
    <div className="relative flex flex-col items-center">
      <div className="w-24 h-24 bg-slate-800 border-4 border-slate-900 rounded-full flex items-center justify-center transition-all duration-300 group-hover:border-primary shadow-lg">
        {stage.icon({ className: "w-12 h-12 text-slate-400 transition-colors group-hover:text-primary" })}
      </div>
      <p className="mt-3 text-md font-bold text-slate-400 transition-colors group-hover:text-slate-200">{stage.name}</p>
      
      {/* Success Checkmark */}
      <div className="absolute -top-1 -right-1 w-7 h-7 bg-success rounded-full flex items-center justify-center border-4 border-slate-900">
        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
      </div>

      <CodeTooltip code={stage.code} />
    </div>
    
    {/* Connector */}
    {!isLast && (
      <div className="flex-1 h-2 bg-gradient-to-r from-slate-700 to-slate-800 mx-2 rounded-full">
        <div className="h-2 bg-primary rounded-full transition-all duration-500 w-0 group-hover:w-full"></div>
      </div>
    )}
  </div>
);

// --- Main Visualizer Component ---
function PipelineVisualizer() {
  return (
    <div className="flex items-center justify-center p-4 bg-slate-800/50 border border-slate-700 rounded-2xl shadow-inner">
      {pipelineStages.map((stage, index) => (
        <PipelineStage key={stage.name} stage={stage} isLast={index === pipelineStages.length - 1} />
      ))}
    </div>
  );
}

export default PipelineVisualizer;