export interface Joke {
  id: number;
  content: string;
}

export interface JokesApiResponse {
  success: boolean;
  message: string;
  data: {
    page: number;
    limit: number;
    totalPages: number;
    nextPage: boolean;
    previousPage: boolean;
    currentPageItems: number;
    data: Joke[];
  };
}

export interface PaginatedJokes {
  jokes: Joke[];
  page: number;
  totalPages: number;
  hasNextPage: boolean;
}
