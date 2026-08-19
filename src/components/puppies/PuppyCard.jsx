import { Link } from "react-router-dom";

function PuppyCard({ puppy }) {
  const isAvailable = puppy.status === "Available";
  return (
    <article className="puppy-card">
      <Link
        to={`/puppies/${puppy.id}`}
        className="puppy-card-image"
      >
        <img
          src={puppy.image}
          alt={`${puppy.name} - ${puppy.breed}`}
          loading="lazy"
        />
        <span
          className={`puppy-status ${
            isAvailable ? "available" : "reserved"
          }`}
        >
          {puppy.status}
        </span>
      </Link>
      <div className="puppy-card-content">
        <div className="puppy-card-top">
          <div>
            <h3>{puppy.name}</h3>
            <span className="puppy-breed">
              {puppy.breed}
            </span>
          </div>
          <span className="puppy-price">
            {puppy.price}
          </span>
        </div>
        <div className="puppy-meta">
          <span>
            <strong>Sex</strong>
            {puppy.gender}
          </span>
          <span>
            <strong>Age</strong>
            {puppy.age}
          </span>
        </div>
        <p>
          {puppy.description}
        </p>
        <Link
          to={`/puppies/${puppy.id}`}
          className="puppy-card-link"
        >
          View Puppy
          <span>→</span>
        </Link>
      </div>
    </article>
  );
}

export default PuppyCard;
