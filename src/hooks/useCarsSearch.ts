import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchCarsPage, type CarSearchParams } from "@/api/cars";

export function useCarsSearch(params: CarSearchParams) {
  return useQuery({
    queryKey: ["cars", "search", params],
    queryFn: () => fetchCarsPage(params),
    placeholderData: keepPreviousData,
  });
}
