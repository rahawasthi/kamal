import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileCode, 
  Download, 
  Cpu, 
  Database, 
  CheckCircle2, 
  AlertCircle,
  Github,
  ExternalLink,
  Info,
  Layers
} from 'lucide-react';

export default function App() {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    // Simulate download or provide the actual file link if possible
    // In this environment, we can just point to the file in the repo
    const link = document.createElement('a');
    link.href = '/cifar10_animals_cnn.ipynb';
    link.download = 'cifar10_animals_cnn.ipynb';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => setIsDownloading(false), 1000);
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#141414 1px, transparent 1px), linear-gradient(90deg, #141414 1px, transparent 1px)', size: '20px 20px' }}>
      </div>

      <header className="border-b border-[#141414] p-6 flex justify-between items-center sticky top-0 bg-[#E4E3E0] z-10">
        <div className="flex items-center gap-3">
          <div className="bg-[#141414] p-2 rounded-sm">
            <Cpu className="text-[#E4E3E0] w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif italic text-xl tracking-tight">CIFAR-10 Animal CNN</h1>
            <p className="font-mono text-[10px] uppercase opacity-50 tracking-widest">Model Explorer / v1.0.0</p>
          </div>
        </div>
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:opacity-60 transition-opacity">
            <Github className="w-5 h-5" />
          </a>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 bg-[#141414] text-[#E4E3E0] px-4 py-2 rounded-sm text-sm font-mono hover:bg-opacity-90 transition-all active:scale-95"
          >
            {isDownloading ? <CheckCircle2 className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            {isDownloading ? 'DOWNLOADED' : 'GET .IPYNB'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Info & Stats */}
        <div className="lg:col-span-4 space-y-8">
          <section className="border border-[#141414] p-6 rounded-sm bg-white/50 backdrop-blur-sm">
            <h2 className="font-mono text-[11px] uppercase opacity-50 mb-4 flex items-center gap-2">
              <Info className="w-3 h-3" /> Project Overview
            </h2>
            <p className="text-lg leading-relaxed mb-4">
              Implementation of a Convolutional Neural Network optimized for classifying animal species within the CIFAR-10 dataset.
            </p>
            <div className="space-y-3">
              <div className="flex justify-between border-b border-[#141414]/10 py-2">
                <span className="font-mono text-xs opacity-60">Dataset</span>
                <span className="font-mono text-xs font-bold">CIFAR-10 (Filtered)</span>
              </div>
              <div className="flex justify-between border-b border-[#141414]/10 py-2">
                <span className="font-mono text-xs opacity-60">Classes</span>
                <span className="font-mono text-xs font-bold">6 (Animals Only)</span>
              </div>
              <div className="flex justify-between border-b border-[#141414]/10 py-2">
                <span className="font-mono text-xs opacity-60">Architecture</span>
                <span className="font-mono text-xs font-bold">CNN (3 Conv Layers)</span>
              </div>
            </div>
          </section>

          <section className="border border-[#141414] p-6 rounded-sm">
            <h2 className="font-mono text-[11px] uppercase opacity-50 mb-4">Target Classes</h2>
            <div className="grid grid-cols-2 gap-2">
              {['Bird', 'Cat', 'Deer', 'Dog', 'Frog', 'Horse'].map((cls) => (
                <div key={cls} className="font-mono text-xs border border-[#141414]/20 p-2 rounded-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-[#141414] rounded-full"></div>
                  {cls}
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[#141414] text-[#E4E3E0] p-6 rounded-sm">
            <h2 className="font-mono text-[11px] uppercase opacity-50 mb-4 flex items-center gap-2">
              <AlertCircle className="w-3 h-3" /> Build Optimization
            </h2>
            <p className="text-xs font-mono leading-relaxed opacity-80">
              Vite configuration updated with <code className="bg-white/10 px-1 rounded">chunkSizeWarningLimit: 1000</code> to suppress deployment warnings and optimize asset delivery.
            </p>
          </section>
        </div>

        {/* Right Column: Notebook Content Preview */}
        <div className="lg:col-span-8 space-y-8">
          <div className="border border-[#141414] rounded-sm overflow-hidden bg-white shadow-xl">
            <div className="bg-[#141414] p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode className="text-[#E4E3E0] w-4 h-4" />
                <span className="text-[#E4E3E0] font-mono text-xs">cifar10_animals_cnn.ipynb</span>
              </div>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-[#E4E3E0]/20"></div>
                <div className="w-2 h-2 rounded-full bg-[#E4E3E0]/20"></div>
                <div className="w-2 h-2 rounded-full bg-[#E4E3E0]/20"></div>
              </div>
            </div>
            
            <div className="p-8 font-mono text-sm space-y-6 max-h-[600px] overflow-y-auto custom-scrollbar">
              <div className="space-y-2">
                <span className="text-blue-600">import</span> tensorflow <span className="text-blue-600">as</span> tf
                <br />
                <span className="text-blue-600">from</span> tensorflow.keras <span className="text-blue-600">import</span> datasets, layers, models
              </div>

              <div className="p-4 bg-gray-50 border-l-4 border-green-500 italic text-gray-500">
                # Load and filter CIFAR-10 for animal classes [2, 3, 4, 5, 6, 7]
              </div>

              <div className="space-y-2">
                <span className="text-purple-600">def</span> <span className="text-yellow-600">filter_animals</span>(images, labels):
                <div className="pl-4">
                  mask = np.isin(labels, [2, 3, 4, 5, 6, 7]).flatten()
                  <br />
                  <span className="text-blue-600">return</span> images[mask], labels[mask]
                </div>
              </div>

              <div className="p-4 bg-gray-50 border-l-4 border-blue-500 italic text-gray-500">
                # Build CNN Architecture
              </div>

              <div className="space-y-2">
                model = models.Sequential([
                <div className="pl-4">
                  layers.Conv2D(32, (3, 3), activation=<span className="text-orange-600">'relu'</span>, input_shape=(32, 32, 3)),
                  <br />
                  layers.MaxPooling2D((2, 2)),
                  <br />
                  layers.Conv2D(64, (3, 3), activation=<span className="text-orange-600">'relu'</span>),
                  <br />
                  layers.Flatten(),
                  <br />
                  layers.Dense(64, activation=<span className="text-orange-600">'relu'</span>),
                  <br />
                  layers.Dense(6)
                </div>
                ])
              </div>

              <div className="flex justify-center py-8">
                <button 
                  onClick={handleDownload}
                  className="group flex flex-col items-center gap-4 p-8 border-2 border-dashed border-[#141414]/20 rounded-lg hover:border-[#141414]/40 transition-all cursor-pointer"
                >
                  <div className="bg-[#141414] text-[#E4E3E0] p-4 rounded-full group-hover:scale-110 transition-transform">
                    <Download className="w-8 h-8" />
                  </div>
                  <span className="font-serif italic text-lg">Download Full Notebook</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-[#141414] p-4 rounded-sm flex items-start gap-4">
              <div className="bg-[#141414] text-[#E4E3E0] p-2 rounded-sm">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Vercel Ready</h3>
                <p className="text-xs opacity-60 mt-1">Optimized configuration for seamless deployment on Vercel edge network.</p>
              </div>
            </div>
            <div className="border border-[#141414] p-4 rounded-sm flex items-start gap-4">
              <div className="bg-[#141414] text-[#E4E3E0] p-2 rounded-sm">
                <ExternalLink className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm">GitHub Compatible</h3>
                <p className="text-xs opacity-60 mt-1">Standard repository structure for easy version control and collaboration.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#141414] mt-12 p-8 text-center">
        <p className="font-mono text-[10px] uppercase opacity-40 tracking-[0.2em]">
          Built for AI Studio / 2026 / Rah Awasthi
        </p>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #E4E3E0;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #141414;
        }
      `}</style>
    </div>
  );
}
