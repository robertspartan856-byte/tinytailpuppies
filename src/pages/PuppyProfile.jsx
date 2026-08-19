import { Link, useParams } from "react-router-dom";
import puppies from "../data/puppies";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import PuppyCard from "../components/puppies/PuppyCard";

function PuppyProfile() {
  const { id } = useParams();

  const puppy = puppies.find((item) => item.id === id);

  if (!puppy) {
    return (
      <>
        <Header />

        <main className="puppy-not-found">
          <div className="container">
            <span className="eyebrow dark">PUPPY NOT FOUND</span>

            <h1>We couldn't find this puppy.</h1>

            <p>
              This puppy may no longer be listed or the link may have changed.
            </p>

            <Link to="/puppies" className="button button-primary">
              View Available Puppies
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  const relatedPuppies = puppies
    .filter(
      (item) => item.id !== puppy.id && item.breedShort === puppy.breedShort
    )
    .slice(0, 3);

  return (
    <>
      <Header />

      <main className="puppy-profile-page">
        <section className="puppy-profile">
          <div className="container puppy-profile-grid">
            <div className="puppy-profile-image">
              <img src={puppy.image} alt={`${puppy.name} - ${puppy.breed}`} />
              <span
                className={`profile-status ${
                  puppy.status === "Available" ? "available" : "reserved"
                }`}
              >
                {puppy.status}
              </span>
            </div>

            <div className="puppy-profile-copy">
              <div className="eyebrow dark">
                <span></span>
                PUPPY PROFILE
              </div>

              <h1>
                {puppy.name}
                <br />
                <small>{puppy.breed}</small>
              </h1>

              <div className="profile-meta">
                <span>
                  <strong>Sex</strong>
                  {puppy.gender}
                </span>
                <span>
                  <strong>Age</strong>
                  {puppy.age}
                </span>
                <span>
                  <strong>Price</strong>
                  {puppy.price}
                </span>
              </div>

              <p>{puppy.description}</p>

              <div className="profile-actions">
                <Link to="/contact" className="button button-primary">
                  Inquire
                </Link>
                <Link to="/puppies" className="button button-outline">
                  Back to Inventory
                </Link>
              </div>
            </div>
          </div>
        </section>

        {relatedPuppies.length > 0 && (
          <section className="related-puppies">
            <div className="container">
              <h2>Related Puppies</h2>
              <div className="puppies-grid">
                {relatedPuppies.map((p) => (
                  <PuppyCard key={p.id} puppy={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default PuppyProfile;
