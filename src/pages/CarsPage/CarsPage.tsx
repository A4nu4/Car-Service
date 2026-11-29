import { useSearchParams } from "react-router-dom";
import { CarCard } from "@/components/cars/CarCard/CarCard";
import { CategoryChips } from "@/components/cars/CategoryChips/CategoryChips";
import { CATEGORY_FILTERS } from "@/data/labels";
import { useCarsSearch } from "@/hooks/useCarsSearch";
import type { CarCategory, CategoryFilter } from "@/types/car";
import "./CarsPage.css";

const PAGE_SIZE = 9;
const CATEGORIES: readonly CarCategory[] = [
  "economy",
  "suv",
  "electric",
  "van",
];
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function parseCategory(value: string | null): CategoryFilter {
  return CATEGORIES.find((c) => c === value) ?? "all";
}

function parseLocationId(value: string | null): string | undefined {
  return value !== null && UUID_RE.test(value) ? value : undefined;
}

function parseDate(value: string | null): string | undefined {
  if (!value || Number.isNaN(Date.parse(value))) return undefined;
  return value;
}

export function CarsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = parseCategory(searchParams.get("type"));
  const locationId = parseLocationId(searchParams.get("location"));
  const pickup = parseDate(searchParams.get("pickup"));
  const dropoff = parseDate(searchParams.get("dropoff"));
  const pageNumber = Math.max(1, Number(searchParams.get("page")) || 1);

  const hasDates = pickup !== undefined && dropoff !== undefined;
  const datesValid = hasDates && Date.parse(dropoff) > Date.parse(pickup);

  const { data, isLoading, error } = useCarsSearch({
    locationId,
    pickupAt: datesValid ? pickup : undefined,
    dropoffAt: datesValid ? dropoff : undefined,
    category: category === "all" ? undefined : category,
    page: pageNumber - 1, // URL is 1-based, API is 0-based
    size: PAGE_SIZE,
  });

  function updateParams(changes: Record<string, string | undefined>) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [key, value] of Object.entries(changes)) {
        if (value === undefined) next.delete(key);
        else next.set(key, value);
      }
      return next;
    });
  }

  function handleCategoryChange(next: CategoryFilter) {
    updateParams({ type: next === "all" ? undefined : next, page: undefined });
  }

  function goToPage(n: number) {
    updateParams({ page: n === 1 ? undefined : String(n) });
  }

  const cars = data?.items ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <>
      <title>Cars - Kerbside</title>

      <section className="cars" aria-labelledby="cars-title">
        <div className="container">
          <h1 id="cars-title" className="cars__title">
            {datesValid ? "Available cars" : "All cars"}
          </h1>

          {hasDates && !datesValid && (
            <p role="alert" className="cars__notice">
              Drop-off must be after pick-up. Showing all cars instead.
            </p>
          )}

          {data && !error && (
            <p className="cars__summary" role="status">
              {data.totalElements} {data.totalElements === 1 ? "car" : "cars"}{" "}
              found
            </p>
          )}

          <div className="cars__chips">
            <CategoryChips
              label="Filter cars by type"
              options={CATEGORY_FILTERS}
              value={category}
              onChange={handleCategoryChange}
            />
          </div>

          {isLoading && <p role="status">Loading cars...</p>}

          {error && <p role="alert">Couldn't load cars. Please try again.</p>}

          {!isLoading && !error && cars.length === 0 && (
            <p>No cars match your search. Try other dates or another type.</p>
          )}

          {!isLoading && !error && cars.length > 0 && (
            <ul className="cars__grid">
              {cars.map((car) => (
                <li key={car.id}>
                  <CarCard car={car} />
                </li>
              ))}
            </ul>
          )}

          {!error && totalPages > 1 && (
            <nav className="cars__pagination" aria-label="Pagination">
              <button
                type="button"
                className="cars__page-btn"
                disabled={pageNumber <= 1}
                onClick={() => goToPage(pageNumber - 1)}
              >
                Previous
              </button>
              <span>
                Page {pageNumber} of {totalPages}
              </span>
              <button
                type="button"
                className="cars__page-btn"
                disabled={pageNumber >= totalPages}
                onClick={() => goToPage(pageNumber + 1)}
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
