function AboutPreview() {
  return (
    <section className="about-preview">
      <div className="container about-layout">
        <div className="about-image-wrap">
          <div className="about-image">
            <img
              src="/images/gallery/about-tinytail.jpg"
              alt="TinyTail puppy being cared for"
            />
          </div>

          <div className="about-stamp">
            <span>♥</span>
            <strong>TinyTail</strong>
            <small>Raised With Love</small>
          </div>
        </div>

        <div className="about-content">
          <div className="eyebrow dark">
            <span></span>
            OUR STORY
          </div>

          <h2>
            Small Tails.
            <br />
            <em>Big Love.</em>
          </h2>

          <p className="about-lead">
            At TinyTail Puppies, we believe every puppy deserves a thoughtful beginning and every family deserves a trusted breeder.
          </p>

          <p>
            Our approach centers around responsible breeding, attentive daily care, appropriate socialization, and helping each puppy find a family that is prepared for the lifelong commitment of dog ownership.
          </p>

          <div className="about-values">
            <div>
              <strong>01</strong>
              <span>Responsible Breeding</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Individual Care</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Family Matching</span>
            </div>
          </div>

          <a href="/about" className="button button-outline">
            Meet TinyTail
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
