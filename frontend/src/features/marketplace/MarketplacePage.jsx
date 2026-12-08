import { useEffect, useState } from "react";
import ListingCard from "./components/ListingCard";
import ListingFilters from "./components/ListingFilters";
import EmptyState from "../../components/common/EmptyState";
import SectionHeading from "../../components/common/SectionHeading";
import { getListings } from "../../services/listingService";
import { filterListings } from "../../utils/filterListings";
import { ALL_OPTION } from "../../constants/listingOptions";

const INITIAL_FILTERS = {
  search: "",
  category: ALL_OPTION,
  location: ALL_OPTION,
};

function MarketplacePage() {
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  useEffect(() => {
    getListings().then((data) => {
      setListings(data);
      setIsLoading(false);
    });
  }, []);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const visibleListings = filterListings(listings, filters);

  const renderListings = () => {
    if (isLoading) {
      return <p className="text-center text-gray-600">Loading listings...</p>;
    }

    if (visibleListings.length === 0) {
      return (
        <EmptyState
          title="No listings found"
          message="Try a different search or change the filters."
        />
      );
    }

    return (
      <>
        <p className="mb-4 text-sm text-gray-600">
          {visibleListings.length} listings found
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleListings.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeading
        title="Marketplace"
        subtitle="Find reusable material near you, or list your own."
      />

      <div className="mt-10">
        <ListingFilters filters={filters} onChange={handleFilterChange} />
      </div>

      <div className="mt-8">{renderListings()}</div>
    </div>
  );
}

export default MarketplacePage;