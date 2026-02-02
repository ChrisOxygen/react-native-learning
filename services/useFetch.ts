import { useCallback, useEffect, useState } from "react";

const useFetch = <T>({
  fetchFuction,
  autoFetch = true,
}: {
  fetchFuction: () => Promise<T>;
  autoFetch?: boolean;
}) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFuction();

      // Only update data if content has actually changed
      setData((prevData) => {
        if (JSON.stringify(prevData) === JSON.stringify(result)) {
          return prevData; // Keep the same reference
        }
        return result; // Update with new data
      });
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }, [fetchFuction]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(autoFetch);
  }, [autoFetch]);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [fetchData, autoFetch]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    reset,
  };
};

export default useFetch;
