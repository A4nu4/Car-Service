import { Link } from "react-router-dom";
import { useLocations } from "@/hooks/useLocations";
import "./LocationsPage.css";

export function LocationsPage() {
  const { data: locations = [], isLoading, error } = useLocations();

  const activeLocations = locations.filter((location) => location.active);

  return (
    <>
      <title>Locations - Kerbside</title>

      <section className="locations" aria-labelledby="locations-title">
        <div className="container">
          <h1 id="locations-title" className="locations__title">
            Our locations
          </h1>
          <p className="locations__lead">
            Pick up and drop off your car at any of our branches.
          </p>

          {isLoading && <p role="status">Loading locations...</p>}

          {error && (
            <p role="alert">Couldn't load locations. Please try again.</p>
          )}

          {!isLoading && !error && activeLocations.length === 0 && (
            <p>No locations are available right now.</p>
          )}

          {!isLoading && !error && activeLocations.length > 0 && (
            <ul className="locations__grid">
              {activeLocations.map((location) => (
                <li key={location.id} className="location-card">
                  <h2 className="location-card__name">{location.name}</h2>

                  <address className="location-card__address">
                    {location.addressLine}
                    <br />
                    {location.postalCode} {location.city}
                    <br />
                    {location.country}
                  </address>

                  <dl className="location-card__details">
                    <div>
                      <dt>Phone</dt>
                      <dd>
                        <a href={`tel:${location.phone.replace(/\s+/g, "")}`}>
                          {location.phone}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt>Opening hours</dt>
                      <dd>{location.openingHours}</dd>
                    </div>
                  </dl>

                  <Link
                    className="location-card__link"
                    to={{
                      pathname: "/cars",
                      search: new URLSearchParams({
                        location: location.id,
                      }).toString(),
                    }}
                  >
                    View cars at this location
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
