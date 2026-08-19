import { puppies } from "../../data/puppies";

function FeaturedPuppies() {
  return (
    <section className="featured-puppies">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="eyebrow dark">
              <span></span>
              FIND YOUR COMPANION
            </div>

            <h2>
              Meet Our <em>Available Puppies</em>
            </h2>
          </div>

          <p>
            Every puppy deserves the right family. Explore our available puppies and learn more about each individual personality, care and journey.
          </p>
        </div>

        <div className="puppy-grid">
          {puppies.map((puppy) => (
            <article className="puppy-card" key={puppy.id}>
              <div className="puppy-image">
                <img src={puppy.image} alt={`${puppy.name} - ${puppy.breed}`} />

                <span className="available-badge">{puppy.status}</span>

                <button className="favorite-button" aria-label={`Favorite ${puppy.name}`}>
                  ♡
                </button>
              </div>

              <div className="puppy-info">
                <div className="puppy-heading">
                  <div>
                    <h3>{puppy.name}</h3>
                    <p>{puppy.breed}</p>
                  </div>

                  <span className="puppy-number">01</span>
                </div>

                <div className="puppy-details">
                  <span>{puppy.gender}</span>
                  <span>{puppy.age}</span>
                  <span>{puppy.color}</span>
                </div>

                <a href={`/puppies/${puppy.id}`} className="profile-link">
                  View {puppy.name}'s Profile
                  <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="center-button">
          <a href="/puppies" className="button button-outline">
            View All Available Puppies
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default FeaturedPuppies;
