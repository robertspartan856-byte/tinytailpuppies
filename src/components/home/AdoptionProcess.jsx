const steps = [
  {
    number: "01",
    title: "Explore Our Puppies",
    text: "Browse our available puppies and learn about their breed, personality, development, and current availability.",
  },
  {
    number: "02",
    title: "Submit an Application",
    text: "Tell us about your household, lifestyle, experience, and what you are looking for in a companion.",
  },
  {
    number: "03",
    title: "Connect With Us",
    text: "We review applications carefully and communicate with prospective families to help determine a suitable match.",
  },
  {
    number: "04",
    title: "Welcome Them Home",
    text: "Once everything is ready, you can prepare for your puppy's transition and begin your life together.",
  },
];

function AdoptionProcess() {
  return (
    <section className="adoption-process">
      <div className="container">

        <div className="adoption-header">

          <div>
            <div className="eyebrow dark">
              <span></span>
              YOUR JOURNEY
            </div>

            <h2>
              From First Hello
              <br />
              <em>To Forever Home.</em>
            </h2>
          </div>

          <p>
            We want the process of welcoming a puppy into your family
            to feel clear, thoughtful, and personal from beginning to end.
          </p>

        </div>

        <div className="adoption-steps">

          {steps.map((step, index) => (
            <article
              className="adoption-step"
              key={step.number}
            >

              <div className="step-top">
                <span className="step-number">
                  {step.number}
                </span>

                {index < steps.length - 1 && (
                  <span className="step-line"></span>
                )}
              </div>

              <h3>{step.title}</h3>

              <p>{step.text}</p>

            </article>
          ))}

        </div>

        <div className="adoption-cta">

          <div>
            <span>READY TO TAKE THE NEXT STEP?</span>

            <h3>
              Your new best friend may be waiting.
            </h3>
          </div>

          <a
            href="/puppies"
            className="button button-primary"
          >
            View Available Puppies
            <span>→</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default AdoptionProcess;
