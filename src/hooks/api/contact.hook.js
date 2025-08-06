import { axiosPrivate } from "@/lib/axios.config";
import { useQuery } from "@tanstack/react-query";

export const useFetchData = (
  endpoint,
  queryKey,
  { params = {}, ...options } = {}
) => {
  const { data, isLoading, error, isFetching } = useQuery({
    queryKey: [queryKey, params], // unique per query
    queryFn: async () => {
      try {
        const res = await axiosPrivate.get(endpoint, { params });
        return res?.data?.data || [];
      } catch (error) {
        throw error || "Failed to fetch data";
        // throw new Error(error || "Failed to fetch data");
      }
    },
    ...options,
  });

  return { data, isLoading, error, isFetching };
};
