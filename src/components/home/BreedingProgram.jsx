const programItems = [
  {
    number: "01",
    title: "Responsible Breeding",
    text: "We prioritize thoughtful breeding practices, sound care, and the long-term wellbeing of both puppies and adult dogs.",
  },
  {
    number: "02",
    title: "Early Development",
    text: "Puppies receive age-appropriate handling, enrichment, and positive experiences as they grow.",
  },
  {
    number: "03",
    title: "Health & Wellness",
    text: "We work to provide appropriate veterinary care and transparent information so families can make informed decisions.",
  },
  {
    number: "04",
    title: "Prepared for Home",
    text: "Our goal is to help each puppy transition confidently into their new family and begin their next chapter.",
  },
];

function BreedingProgram() {
  return (
    <section className="breeding-program">

      <div className="container">

        <div className="breeding-header">

          <div>
            <div className="eyebrow">
              <span></span>
              OUR APPROACH
            </div>

            <h2>
              A Thoughtful Beginning
              <br />
              <em>For Every Puppy.</em>
            </h2>
          </div>

          <p>
            From the earliest stages of development to the day a puppy
            joins their forever family, we focus on responsible care,
            healthy development, and positive experiences.
          </p>

        </div>

        <div className="program-grid">

          {programItems.map((item) => (
            <article
              className="program-card"
              key={item.number}
            >

              <span className="program-number">
                {item.number}
              </span>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

              <span className="program-arrow">
                →
              </span>

            </article>
          ))}

        </div>

        <div className="breeding-bottom">

          <span>
            HEALTHY PUPPIES RAISED WITH LOVE & CARE
          </span>

          <a href="/program">
            Explore Our Program →
          </a>

        </div>

      </div>

    </section>
  );
}

export default BreedingProgram;
