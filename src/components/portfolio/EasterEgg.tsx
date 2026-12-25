import { useState } from "react";

const textItems = [
  "What is the nicest building on UWaterloo campus? Answer: Engineering 7",
  "I ran out of question ideas",
  "Uhhh",
  "Will I be employed? Answer: yes",
  "What is the best major in the world? Answer: Systems Design Engineering",
];

const EasterEgg = () => {
  const [revealed, setRevealed] = useState(false);
  const [currentText, setCurrentText] = useState("");

  const handleClick = () => {
    const newRevealed = !revealed;
    setRevealed(newRevealed);
    if (newRevealed) {
      const randomText = textItems[Math.floor(Math.random() * textItems.length)];
      setCurrentText(randomText);
    }
  };

  return (
    <section
      id="easter-egg"
      className="min-w-[300px] h-full flex flex-col items-center justify-center px-8 py-8"
    >
      <div
        className={`
          bg-card p-6 sticky-note cursor-pointer
          transition-transform duration-200
          ${revealed ? "rotate-0" : "rotate-6"}
        `}
        onClick={handleClick}
      >
        <h3 className="font-handwritten text-xl text-foreground mb-3">
          {revealed ? "the answer" : "a question"}
        </h3>

        <p className="font-sketch text-sm text-foreground/80">
          {revealed ? currentText : "for random trivia"}
        </p>
      </div>

      {/* End mark */}
      <div className="mt-12 text-center">
        <p className="font-sketch text-muted-foreground text-sm">
          end of the whiteboard
        </p>
      </div>
    </section>
  );
};

export default EasterEgg;