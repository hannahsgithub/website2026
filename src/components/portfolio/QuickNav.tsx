interface QuickNavProps {
  onNavigate: (section: string) => void;
}

const navItems = [
  { id: "about", label: "About", rotation: "-rotate-2" },
  { id: "resume", label: "Resume", rotation: "rotate-1" },
  { id: "draw", label: "Draw", rotation: "-rotate-1" },
  { id: "photos", label: "Photos", rotation: "rotate-2" },
];

const QuickNav = ({ onNavigate }: QuickNavProps) => {
  return (
    <nav className="fixed top-4 left-4 z-50 flex flex-row gap-4">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`
            ${item.rotation}
            sticky-note hand-drawn-border
            bg-card
            px-6 py-3
            font-sketch text-foreground text-lg
            cursor-pointer
          `}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};

export default QuickNav;