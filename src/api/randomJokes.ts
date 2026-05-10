import type { JokesApiResponse, PaginatedJokes } from '../types/joke';

export async function fetchRandomJokes(page = 1): Promise<PaginatedJokes> {
  const response = await fetch(`https://api.freeapi.app/api/v1/public/randomjokes?page=${page}`);
  
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  
  const json: JokesApiResponse = await response.json();
  
  if (!json.success) {
    throw new Error(`API error: ${json.message}`);
  }
  
  return {
    jokes: json.data.data,
    page: json.data.page,
    totalPages: json.data.totalPages,
    hasNextPage: json.data.nextPage,
  };
}
