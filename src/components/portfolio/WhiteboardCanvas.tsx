import { useEffect, useRef, useState } from "react";
import { Canvas as FabricCanvas, PencilBrush } from "fabric";
import { Eraser, Trash2, Save, Upload } from "lucide-react";

const COLORS = [
  { name: "black", value: "hsl(0, 0%, 15%)" },
  { name: "blue", value: "hsl(210, 90%, 50%)" },
  { name: "red", value: "hsl(0, 80%, 55%)" },
  { name: "green", value: "hsl(140, 70%, 40%)" },
  { name: "yellow", value: "hsl(50, 95%, 55%)" },
  { name: "orange", value: "hsl(30, 90%, 55%)" },
  { name: "pink", value: "hsl(330, 80%, 65%)" },
  { name: "purple", value: "hsl(270, 70%, 60%)" },
];

const WhiteboardCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeColor, setActiveColor] = useState(COLORS[0].value);
  const [brushSize, setBrushSize] = useState(3);
  const [isErasing, setIsErasing] = useState(false);
  const [published, setPublished] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 500,
      height: 500,
      backgroundColor: "white",
      isDrawingMode: true,
    });

    const brush = new PencilBrush(canvas);
    brush.color = activeColor;
    brush.width = brushSize;
    canvas.freeDrawingBrush = brush;

    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
    };
  }, []);

  useEffect(() => {
    if (!fabricCanvas || !fabricCanvas.freeDrawingBrush) return;

    if (isErasing) {
      fabricCanvas.freeDrawingBrush.color = 'rgba(255,255,255,1)';
      fabricCanvas.freeDrawingBrush.width = brushSize;
    } else {
      fabricCanvas.freeDrawingBrush.color = activeColor;
      fabricCanvas.freeDrawingBrush.width = brushSize;
    }
  }, [activeColor, brushSize, fabricCanvas, isErasing]);

  const handleClear = () => {
    if (!fabricCanvas) return;
    fabricCanvas.clear();
    fabricCanvas.backgroundColor = "white";
    fabricCanvas.renderAll();
  };

  const handleSave = () => {
    if (!fabricCanvas) return;

    const dataURL = fabricCanvas.toDataURL({ format: 'png', multiplier: 1 });

    const link = document.createElement('a');
    link.href = dataURL;
    link.download = 'whiteboard-drawing.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePublish = () => {
    if (!fabricCanvas) return;

    const dataURL = fabricCanvas.toDataURL({ format: 'png', multiplier: 1 });

    const publishedDrawings = JSON.parse(localStorage.getItem('publishedDrawings') || '[]');

    const newDrawing = {
      id: Date.now().toString(),
      dataURL,
      timestamp: new Date().toISOString()
    };

    publishedDrawings.push(newDrawing);

    localStorage.setItem('publishedDrawings', JSON.stringify(publishedDrawings));

    window.dispatchEvent(new CustomEvent('drawingPublished'));

    // Quiet inline feedback instead of alert()
    setPublished(true);
    window.setTimeout(() => setPublished(false), 2500);
  };

  return (
    <section
      id="draw"
      className="min-w-[600px] h-full flex flex-col items-center justify-center px-8 pb-8"
    >
      <div className="relative">
        {/* Title */}
        <h2 className="text-3xl font-handwritten text-foreground mb-4 text-center">
          draw anything and save it
        </h2>

        {/* Canvas - the bright moment on the site */}
        <div className="flex justify-center items-center w-full">
          <div
            ref={containerRef}
            className="relative bg-white rounded-lg border-2 border-foreground/20 shadow-sm overflow-hidden"
            style={{ width: '500px', height: '500px' }}
          >
            <canvas
              ref={canvasRef}
              className="relative z-10 cursor-crosshair w-full h-full"
            />
          </div>
        </div>

        {/* Color palette */}
        <div className="mt-4 flex items-center justify-center gap-4 flex-wrap">
          {COLORS.map((color) => (
            <button
              key={color.name}
              onClick={() => setActiveColor(color.value)}
              className={`
                w-8 h-8 rounded-full border-2 transition-colors
                ${activeColor === color.value
                  ? "border-foreground"
                  : "border-foreground/30"
                }
              `}
              style={{ backgroundColor: color.value }}
              aria-label={`Select ${color.name} color`}
              aria-pressed={activeColor === color.value}
            />
          ))}

          {/* Brush size */}
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="1"
              max="20"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-20 accent-primary"
            />
            <span className="font-sketch text-sm text-foreground/70">{brushSize}px</span>
          </div>

          {/* Eraser toggle */}
          <button
            onClick={() => setIsErasing(!isErasing)}
            className={`p-2 rounded-lg hand-drawn-border transition-colors ${isErasing ? 'bg-secondary' : 'bg-card'
              }`}
            aria-label={isErasing ? "Switch to drawing mode" : "Switch to eraser mode"}
          >
            <Eraser size={20} className="text-foreground" />
          </button>

          {/* Save button */}
          <button
            onClick={handleSave}
            className="p-2 bg-card rounded-lg hand-drawn-border transition-colors"
            aria-label="Save drawing as PNG"
          >
            <Save size={20} className="text-foreground" />
          </button>
          {/* Publish button */}
          <button
            onClick={handlePublish}
            className="p-2 bg-card rounded-lg hand-drawn-border transition-colors"
            aria-label="Publish drawing to the page"
          >
            <Upload size={20} className="text-foreground" />
          </button>
          {/* Clear button */}
          <button
            onClick={handleClear}
            className="p-2 bg-card rounded-lg hand-drawn-border transition-colors"
            aria-label="Clear canvas"
          >
            <Trash2 size={20} className="text-foreground" />
          </button>

          {published && (
            <span className="font-sketch text-sm text-muted-foreground" role="status">
              published
            </span>
          )}
        </div>

        {/* Sticky note - inside the moment, color allowed */}
        <div className="absolute -top-4 -right-8 bg-sticky-green p-2 sticky-note rotate-12">
          <p className="font-sketch text-xs text-foreground/80">draw something</p>
        </div>
      </div>
    </section>
  );
};

export default WhiteboardCanvas;