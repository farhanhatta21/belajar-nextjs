// Fetcher function untuk SWR
// Function ini akan dipanggil oleh SWR untuk fetch data

export const fetcher = async (url) => {
  const response = await fetch(url);
  
  if (!response.ok) {
    const error = new Error('An error occurred while fetching the data.');
    error.info = await response.json();
    error.status = response.status;
    throw error;
  }
  
  return response.json();
};

// Fetcher dengan options (untuk POST, PUT, DELETE)
export const fetcherWithOptions = async ([url, options]) => {
  const response = await fetch(url, options);
  
  if (!response.ok) {
    const error = new Error('An error occurred while fetching the data.');
    error.info = await response.json();
    error.status = response.status;
    throw error;
  }
  
  return response.json();
};
