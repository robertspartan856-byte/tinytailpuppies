function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <div className="hero-copy">
          <div className="eyebrow">
            <span></span>
            TINYTAIL PUPPIES
          </div>

          <h1>
            Healthy Puppies.
            <br />
            <em>Raised With Love.</em>
          </h1>

          <p>
            Thoughtfully raised, lovingly cared for, and prepared for life with their forever families.
          </p>

          <div className="hero-buttons">
            <a href="/puppies" className="button button-primary">
              Meet Our Puppies
              <span>→</span>
            </a>

            <a href="/program" className="button button-outline-light">
              Our Breeding Program
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
