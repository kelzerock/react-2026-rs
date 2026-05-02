import { API_URL } from '../costant/api';

export const fetchData = async (params: URLSearchParams) => {
  try {
    const response = await fetch(`${API_URL}object?${params.toString()}`);
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    } else {
      throw new Error('Failed to fetch data');
    }
  }
};
