const TMDB_CONFIG = {
  READ_ACCESS_TOKEN: process.env.EXPO_PUBLIC_TMDB_API_READ_ACCESS_TOKEN,
  BASE_URL: "https://api.themoviedb.org/3",
  IMAGE_BASE_URL: "https://image.tmdb.org/t/p/w500",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_TMDB_API_READ_ACCESS_TOKEN}`,
  },
};

// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyZWJhZTAzMzEwZDU3ZGM1NDZkOTkwMGExNGIyMWE3YSIsIm5iZiI6MTc2OTY3Nzc3MC41NTYsInN1YiI6IjY5N2IyM2NhNzI2YTFkZDQ2OGI4MWIxYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.UnkkANIsi1d9C1w9FHLUm2UIQDpuNC2le3y79meO4g0'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));

export const fetchMovies = async ({ query }: { query: string }) => {
  try {
    const endpoint = query
      ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1&sort_by=popularity.desc`
      : `${TMDB_CONFIG.BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&sort_by=popularity.desc`;

    console.log("Fetching movies from endpoint:", endpoint);
    const response = await fetch(endpoint, {
      method: "GET",
      headers: TMDB_CONFIG.headers,
    });

    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }

    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error;
  }
};
