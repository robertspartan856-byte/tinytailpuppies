import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import puppies from "../data/puppies";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function Apply() {
  const [searchParams] = useSearchParams();
  const puppyId = searchParams.get("puppy");
  const selectedPuppy = puppies.find((puppy) => puppy.id === puppyId);

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    puppy: selectedPuppy?.name || "",
    housing: "",
    household: "",
    experience: "",
    currentPets: "",
    schedule: "",
    veterinarian: "",
    whyPuppy: "",
    agreement: false,
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.agreement) {
      alert("Please confirm that you understand the responsible ownership commitment.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <>
      <Header />

      <main className="application-page">
        <section className="application-hero">
          <div className="container">
            <div className="eyebrow dark">
              <span></span>
              Puppy Application
            </div>
            <h1>Start your family’s next chapter.</h1>
            <p>
              We match each puppy with thoughtful, prepared homes that can offer
              love, structure, and a lifetime of care.
            </p>
          </div>
        </section>

        <section className="application-section">
          <div className="container">
            {submitted ? (
              <div className="application-success">
                <h1>Application Received</h1>
                <p>
                  Thank you, {formData.firstName || "friend"}! We’ve received your
                  interest in {formData.puppy || "our puppies"} and will be in touch
                  soon.
                </p>

                <div className="success-actions">
                  <Link to="/puppies" className="button button-primary">
                    View Puppies
                  </Link>
                  <Link to="/" className="button button-outline">
                    Back Home
                  </Link>
                </div>
              </div>
            ) : (
              <div className="application-layout">
                <aside className="application-sidebar">
                  <div className="sidebar-card">
                    <p className="sidebar-label">Selected puppy</p>
                    <h2>{selectedPuppy ? selectedPuppy.name : "General inquiry"}</h2>
                    <p>
                      {selectedPuppy
                        ? `${selectedPuppy.breed} • ${selectedPuppy.age}`
                        : "We’ll match you with the best fit for your home."}
                    </p>

                    <ul>
                      <li>Ideal homes with thoughtful routines</li>
                      <li>Prior experience is welcome, not required</li>
                      <li>We prioritize safety, enrichment, and lifelong care</li>
                    </ul>
                  </div>

                  <div className="sidebar-note">
                    <strong>What happens next?</strong>
                    <p>
                      We review every application carefully and follow up within
                      48 hours to schedule a conversation.
                    </p>
                    <Link to="/puppies" className="text-link">
                      Browse puppies <span>→</span>
                    </Link>
                  </div>
                </aside>

                <div className="application-form-wrap">
                  <form className="application-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                      <label className="form-field">
                        <span>First name</span>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="First name"
                          required
                        />
                      </label>

                      <label className="form-field">
                        <span>Last name</span>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="Last name"
                          required
                        />
                      </label>

                      <label className="form-field">
                        <span>Email</span>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                        />
                      </label>

                      <label className="form-field">
                        <span>Phone</span>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(555) 123-4567"
                          required
                        />
                      </label>

                      <label className="form-field">
                        <span>City</span>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="City"
                          required
                        />
                      </label>

                      <label className="form-field">
                        <span>State</span>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          placeholder="State"
                          required
                        />
                      </label>

                      <label className="form-field full-width">
                        <span>Preferred puppy</span>
                        <input
                          type="text"
                          name="puppy"
                          value={formData.puppy}
                          onChange={handleChange}
                          placeholder="Which puppy are you interested in?"
                          readOnly={Boolean(selectedPuppy)}
                        />
                      </label>

                      <label className="form-field">
                        <span>Housing type</span>
                        <select
                          name="housing"
                          value={formData.housing}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select</option>
                          <option value="House">House</option>
                          <option value="Apartment">Apartment</option>
                          <option value="Townhome">Townhome</option>
                          <option value="Condo">Condo</option>
                        </select>
                      </label>

                      <label className="form-field">
                        <span>Household</span>
                        <select
                          name="household"
                          value={formData.household}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select</option>
                          <option value="Single adult">Single adult</option>
                          <option value="Couple">Couple</option>
                          <option value="Family with children">Family with children</option>
                          <option value="Multi-generational">Multi-generational</option>
                        </select>
                      </label>

                      <label className="form-field">
                        <span>Dog experience</span>
                        <select
                          name="experience"
                          value={formData.experience}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select</option>
                          <option value="No prior experience">No prior experience</option>
                          <option value="Some experience">Some experience</option>
                          <option value="Experienced owner">Experienced owner</option>
                        </select>
                      </label>

                      <label className="form-field">
                        <span>Current pets</span>
                        <input
                          type="text"
                          name="currentPets"
                          value={formData.currentPets}
                          onChange={handleChange}
                          placeholder="None or list current pets"
                        />
                      </label>

                      <label className="form-field">
                        <span>Preferred schedule</span>
                        <input
                          type="text"
                          name="schedule"
                          value={formData.schedule}
                          onChange={handleChange}
                          placeholder="e.g. Home most weekdays"
                          required
                        />
                      </label>

                      <label className="form-field">
                        <span>Veterinarian</span>
                        <input
                          type="text"
                          name="veterinarian"
                          value={formData.veterinarian}
                          onChange={handleChange}
                          placeholder="Clinic or vet name"
                        />
                      </label>

                      <label className="form-field full-width">
                        <span>Why this puppy?</span>
                        <textarea
                          name="whyPuppy"
                          value={formData.whyPuppy}
                          onChange={handleChange}
                          placeholder="Tell us what attracted you to this puppy and how you plan to care for them."
                          required
                        />
                      </label>
                    </div>

                    <label className="checkbox-row">
                      <input
                        type="checkbox"
                        name="agreement"
                        checked={formData.agreement}
                        onChange={handleChange}
                      />
                      <span>
                        I understand the responsibility of owning a puppy and agree to
                        provide proper care, training, socialization, and veterinary
                        attention.
                      </span>
                    </label>

                    <button type="submit" className="button button-primary">
                      Submit Application
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Apply;
