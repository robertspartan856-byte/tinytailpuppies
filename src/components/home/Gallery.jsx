const galleryImages = [
  {
    src: "/images/gallery/gallery-01.jpg",
    alt: "TinyTail puppy",
    size: "large",
  },
  {
    src: "/images/gallery/gallery-02.jpg",
    alt: "TinyTail puppy relaxing",
    size: "small",
  },
  {
    src: "/images/gallery/gallery-03.jpg",
    alt: "TinyTail puppy with family",
    size: "small",
  },
  {
    src: "/images/gallery/gallery-04.jpg",
    alt: "TinyTail puppy outdoors",
    size: "small",
  },
  {
    src: "/images/gallery/gallery-05.jpg",
    alt: "TinyTail puppy being cared for",
    size: "small",
  },
];

function Gallery() {
  return (
    <section className="gallery-section">
      <div className="container">

        <div className="gallery-heading">
          <div>
            <div className="eyebrow dark">
              <span></span>
              LIFE AT TINYTAIL
            </div>

            <h2>
              Little Moments.
              <br />
              <em>Big Memories.</em>
            </h2>
          </div>

          <p>
            A glimpse into the happy, playful moments that make
            raising puppies so special.
          </p>
        </div>

        <div className="gallery-grid">

          {galleryImages.map((image, index) => (
            <div
              className={`gallery-item gallery-${image.size}`}
              key={image.src}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}

        </div>

        <div className="gallery-bottom">
          <span>
            FOLLOW OUR JOURNEY
          </span>

          <a href="#" aria-label="Follow TinyTail Puppies on social media">
            @TinyTailPuppies →
          </a>
        </div>

      </div>
    </section>
  );
}

export default Gallery;
