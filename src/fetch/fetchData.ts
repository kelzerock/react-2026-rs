import { API_URL } from '../costant/api';

export const fetchData = async (params: URLSearchParams) => {
  try {
    const response = await fetch(`${API_URL}object?${params.toString()}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
};
