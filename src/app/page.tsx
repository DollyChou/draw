"use client";

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [brushSize, setBrushSize] = useState(5);
  const [brushColor, setBrushColor] = useState('#000000');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Toggle sidebar on mobile
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    // Set initial canvas size
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
        // Fill with white background
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Drawing functions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    context.beginPath();
    context.moveTo(x, y);
    context.lineWidth = brushSize;
    context.strokeStyle = brushColor;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    context.lineTo(x, y);
    context.stroke();
  };

  const stopDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;
    
    context.closePath();
    setIsDrawing(false);
  };

  // Clear canvas
  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;
    
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
  };

  // Export canvas
  const exportCanvas = (format: 'png' | 'jpeg' | 'webp') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    let mimeType: string;
    switch (format) {
      case 'png':
        mimeType = 'image/png';
        break;
      case 'jpeg':
        mimeType = 'image/jpeg';
        break;
      case 'webp':
        mimeType = 'image/webp';
        break;
      default:
        mimeType = 'image/png';
    }
    
    const dataUrl = canvas.toDataURL(mimeType);
    const link = document.createElement('a');
    link.download = `canvas.${format}`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="container">
      {/* Sidebar - Hidden on mobile by default */}
      <div className={`sidebar ${isSidebarOpen ? 'active' : ''}`}>
        <h2 className="text-xl font-bold mb-4">Drawing Tools</h2>
        
        <div className="mb-4">
          <label className="block mb-2">Brush Size: {brushSize}px</label>
          <input 
            type="range" 
            min="1" 
            max="50" 
            value={brushSize} 
            onChange={(e) => setBrushSize(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        
        <div className="mb-4">
          <label className="block mb-2">Brush Color:</label>
          <input 
            type="color" 
            value={brushColor} 
            onChange={(e) => setBrushColor(e.target.value)}
            className="w-full h-10"
          />
        </div>
        
        <div className="mb-4">
          <button 
            onClick={clearCanvas}
            className="btn btn-secondary w-full mb-2"
          >
            Clear Canvas
          </button>
        </div>
        
        <div className="mb-4">
          <h3 className="font-bold mb-2">Export As</h3>
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => exportCanvas('png')}
              className="btn btn-primary w-full"
            >
              Export as PNG
            </button>
            <button 
              onClick={() => exportCanvas('jpeg')}
              className="btn btn-primary w-full"
            >
              Export as JPEG
            </button>
            <button 
              onClick={() => exportCanvas('webp')}
              className="btn btn-primary w-full"
            >
              Export as WebP
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Header - Only visible on mobile */}
        <div className="header">
          <button 
            className="btn btn-primary md:hidden"
            onClick={toggleSidebar}
          >
            ☰ Menu
          </button>
          <div className="hidden md:block">
            <h1 className="text-lg font-bold">AI Canvas</h1>
          </div>
        </div>
        
        {/* Canvas Area */}
        <div className="canvas-area">
          <div className="canvas-container">
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              className="canvas"
            />
          </div>
        </div>
      </div>
    </div>
  );
}