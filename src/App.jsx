// src/App.jsx
import PipelineVisualizer from './components/PipelineVisualizer';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 font-sans flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Aurora Background Effect */}
      <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-[1000px] h-[1000px] bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-[1000px] h-[1000px] bg-success/20 rounded-full blur-3xl animate-pulse [animation-delay:1s]"></div>

      <div className="text-center mb-16 z-10">
        <h1 className="text-5xl font-bold text-slate-200 mb-3">CI/CD Pipeline Visualizer</h1>
        <p className="text-lg text-slate-400">An interactive diagram of the automated deployment process for my portfolio.</p>
        <p className="text-sm text-slate-400 mt-2">(Hover over each stage to see the configuration code)</p>
      </div>
      
      <div className="z-10">
        <PipelineVisualizer />
      </div>
    </div>
  );
}

export default App;