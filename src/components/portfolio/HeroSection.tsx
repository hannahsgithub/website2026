import { Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";

interface PublishedDrawing {
  id: string;
  dataURL: string;
  timestamp: string;
}

const HeroSection = () => {
  const [publishedDrawings, setPublishedDrawings] = useState<PublishedDrawing[]>([]);

  useEffect(() => {
    // Load published drawings from localStorage
    const loadDrawings = () => {
      const drawings = JSON.parse(localStorage.getItem('publishedDrawings') || '[]');
      setPublishedDrawings(drawings);
    };

    loadDrawings();

    // Listen for custom event when drawings are published
    const handleDrawingPublished = () => loadDrawings();

    window.addEventListener('drawingPublished', handleDrawingPublished);
    return () => window.removeEventListener('drawingPublished', handleDrawingPublished);
  }, []);

  return (
    <section
      id="about"
      className="min-w-[600px] h-full flex flex-col justify-center px-8 py-8"
    >
      <div className="flex flex-col items-start gap-6">
        <div className="flex items-center justify-center w-40 h-40 rounded-full overflow-hidden hand-drawn-border">
          <img
            src="/images/me.png"
            alt="Hannah Song"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-handwritten text-foreground">
            Hannah Song
          </h1>

          <ul className="font-sketch text-xl text-foreground/80 space-y-2 ml-6 list-disc">
            <li>Systems Design Engineering @ UWaterloo</li>
            <li>Looking for Summer 2026 internships and 2027 new grad roles</li>
          </ul>
        </div>

        {/* Social links - quiet paper, ink on hover */}
        <div className="flex gap-4 mt-4">
          <a
            href="https://github.com/hannahsgithub"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-3 bg-card rounded-lg hand-drawn-border text-foreground/70 hover:text-primary transition-colors"
          >
            <Github size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/hannah-song-uw"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-3 bg-card rounded-lg hand-drawn-border text-foreground/70 hover:text-primary transition-colors"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:h9song@uwaterloo.ca"
            aria-label="Email"
            className="p-3 bg-card rounded-lg hand-drawn-border text-foreground/70 hover:text-primary transition-colors"
          >
            <Mail size={24} />
          </a>
        </div>

        {/* Published drawings */}
        {publishedDrawings.length > 0 && (
          <div className="mt-8">
            <h3 className="font-handwritten text-2xl text-foreground mb-4">
              Visitor drawings{" "}
              <a
                href="#draw"
                className="underline cursor-pointer text-primary"
              >
                make your own
              </a>
            </h3>

            <div className="grid grid-cols-4 gap-4 max-w-md">
              {publishedDrawings.slice(-8).reverse().map((drawing: PublishedDrawing) => (
                <div
                  key={drawing.id}
                  className="w-20 h-20 border-2 border-foreground/20 rounded-lg overflow-hidden"
                  title={`Created ${new Date(drawing.timestamp).toLocaleDateString()}`}
                >
                  <img
                    src={drawing.dataURL}
                    alt="Published drawing"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            {publishedDrawings.length > 8 && (
              <p className="font-sketch text-sm text-muted-foreground mt-2">
                Showing the latest 8
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;