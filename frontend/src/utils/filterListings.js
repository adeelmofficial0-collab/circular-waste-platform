import { ALL_OPTION } from "../constants/listingOptions";

export function filterListings(listings, { search, category, location }) {
  const query = search.trim().toLowerCase();

  return listings.filter((listing) => {
    const matchesSearch =
      !query ||
      listing.title.toLowerCase().includes(query) ||
      listing.description.toLowerCase().includes(query);
    const matchesCategory =
      category === ALL_OPTION || listing.category === category;
    const matchesLocation =
      location === ALL_OPTION || listing.location === location;

    return matchesSearch && matchesCategory && matchesLocation;
  });
}