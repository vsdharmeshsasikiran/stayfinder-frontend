import Hero from "../components/Hero.jsx";
import SearchBar from "../components/SearchBar.jsx";
import ListingCard from "../components/ListingCard.jsx";
import listings from "../data/listing.js";
import Loading from "../components/Loading.jsx";

function Home() {
  const loading = false;

  if (loading) return <Loading />;

  return (
    <>
      <Hero />
      <SearchBar />
      <section className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold mb-8">Featured Properties</h2>
        {listings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => (
              <ListingCard
                key={listing.id}
                title={listing.title}
                location={listing.location}
                price={listing.price}
                rating={listing.rating}
                image={listing.image}
              />
            ))}
          </div>
        ) : (
          <h2 className="text-center text-gray-500">No Properties Found</h2>
        )}
      </section>
    </>
  );
}

export default Home;
