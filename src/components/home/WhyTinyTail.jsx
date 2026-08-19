const benefits = [
  {
    number: "01",
    title: "Raised With Love",
    text: "Our puppies receive attentive daily care in a clean, nurturing environment designed to help them grow into confident companions.",
  },
  {
    number: "02",
    title: "Early Socialization",
    text: "We introduce age-appropriate handling, household experiences, and positive interactions to help puppies develop confidence.",
  },
  {
    number: "03",
    title: "Health Focused",
    text: "We prioritize responsible breeding practices, appropriate veterinary care, and transparent health information for every puppy.",
  },
  {
    number: "04",
    title: "Forever Support",
    text: "Our relationship does not end when a puppy joins your family. We remain available to provide guidance throughout their journey.",
  },
];

function WhyTinyTail() {
  return (
    <section className="why-tinytail">
      <div className="container">
        <div className="why-intro">
          <div className="why-heading">
            <div className="eyebrow dark">
              <span></span>
              THE TINYTAIL DIFFERENCE
            </div>

            <h2>
              More Than a Puppy.
              <br />
              <em>A Lifetime Companion.</em>
            </h2>
          </div>

          <div className="why-description">
            <p>
              We believe bringing a puppy home should be a thoughtful,
              transparent, and joyful experience. Our goal is to give every
              puppy the best possible beginning while helping families find
              the right companion for their lifestyle.
            </p>

            <a href="/about" className="text-link">
              Discover Our Story
              <span>→</span>
            </a>
          </div>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.number}>
              <span className="benefit-number">{benefit.number}</span>
              <div className="benefit-icon">♡</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyTinyTail;
