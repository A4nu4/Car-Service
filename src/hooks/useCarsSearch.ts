import { useEffect, useState } from "react";
import { fetchCarsPage, type CarSearchParams } from "@/api/cars";
import type { Car } from "@/types/car";
import type { Page } from "@/types/page";

export function useCarsSearch(params: CarSearchParams) {
  const { locationId, pickupAt, dropoffAt, category, page, size } = params;

  const [data, setData] = useState<Page<Car> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchCarsPage({ locationId, pickupAt, dropoffAt, category, page, size })
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((err: unknown) => {
        console.error("fetchCarsPage failed:", err);
        if (!cancelled) {
          setError(
            err instanceof Error ? err : new Error("Failed to load cars"),
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [locationId, pickupAt, dropoffAt, category, page, size]);

  return { data, isLoading, error };
}
