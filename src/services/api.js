import axios from "axios";

const API_KEY = "YOUR_API_KEY"; // replace with your OMDB API key
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query, page, type) => {
  const response = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      s: query,
      page: page,
      type: type || undefined,
    },
  });
  return response.data;
};

export const getMovieDetails = async (id) => {
  const response = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      i: id,
      plot: "full",
    },
  });
  return response.data;
};