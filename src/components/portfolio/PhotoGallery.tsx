const PHOTOS = [
  {
    id: 1,
    src: "/images/mushroom.jpg",
    caption: "do not eat this",
    rotation: "-rotate-3",
  },
  {
    id: 2,
    src: "/images/cookies.jpg",
    caption: "holiday cookies",
    rotation: "rotate-2",
  },
  {
    id: 3,
    src: "/images/climbing.jpg",
    caption: "climbing",
    rotation: "-rotate-1",
  },
  {
    id: 4,
    src: "/images/penguins.jpg",
    caption: "crochet penguins",
    rotation: "rotate-3",
  },
  {
    id: 5,
    src: "/images/lake.jpg",
    caption: "moraine lake",
    rotation: "-rotate-2",
  },
];

const PhotoGallery = () => {
  return (
    <section
      id="photos"
      className="min-w-[700px] h-full flex flex-col justify-center px-8 py-8"
    >
      <h2 className="text-4xl font-handwritten text-foreground mb-8 text-center">
        pictures from my adventures
      </h2>

      <div className="flex flex-wrap gap-6 justify-center items-center max-w-[600px]">
        {PHOTOS.map((photo, index) => (
          <div
            key={photo.id}
            className={`
              polaroid ${photo.rotation}
              hover:rotate-0 transition-transform
              ${index % 2 === 0 ? "mt-5" : ""}
            `}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-36 h-36 object-cover"
            />

            <p className="font-sketch text-sm text-foreground/80 mt-2 text-center">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Tape holding the wall */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-6 bg-sticky-yellow/60 rotate-3" />
    </section>
  );
};

export default PhotoGallery;