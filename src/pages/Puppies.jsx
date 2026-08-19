import { useMemo, useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import PuppyCard from "../components/puppies/PuppyCard";
import puppies from "../data/puppies";

function Puppies() {
  const [breedFilter, setBreedFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");

  const breeds = useMemo(() => {
    const set = new Set(puppies.map((p) => p.breedShort || p.breed));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredPuppies = useMemo(() => {
    return puppies.filter((p) => {
      if (breedFilter !== "All" && (p.breedShort || p.breed) !== breedFilter)
        return false;
      if (genderFilter !== "All" && p.gender !== genderFilter) return false;
      return true;
    });
  }, [breedFilter, genderFilter]);

  return (
    <>
      <Header />

      <main>
        <section className="puppies-hero">
          <div className="container">
            <h1>Available Puppies</h1>
            <p>Find your next companion — browse our current litters.</p>
          </div>
        </section>

        <section className="puppies-inventory">
          <div className="container">
            <div className="inventory-header">
              <h2>Inventory</h2>

              <div className="inventory-filters">
                <div>
                  <label>Breed</label>
                  <select
                    value={breedFilter}
                    onChange={(e) => setBreedFilter(e.target.value)}
                  >
                    {breeds.map((b) => (
                      <option value={b} key={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label>Gender</label>
                  <select
                    value={genderFilter}
                    onChange={(e) => setGenderFilter(e.target.value)}
                  >
                    <option value="All">All</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>
              </div>
            </div>

            {filteredPuppies.length > 0 ? (
              <div className="puppies-grid">
                {filteredPuppies.map((puppy) => (
                  <PuppyCard key={puppy.id} puppy={puppy} />
                ))}
              </div>
            ) : (
              <div className="no-puppies">
                <h3>No puppies found</h3>
                <p>Try adjusting your filters or check back for new arrivals.</p>
                <button
                  onClick={() => {
                    setBreedFilter("All");
                    setGenderFilter("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Puppies;
