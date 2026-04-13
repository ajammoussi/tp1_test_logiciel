/**
 * Fetches a random user from the Random User Generator API.
 * @returns {Promise<Object>} The first user object from the API response.
 * @throws {Error} If the HTTP response is not OK.
 */
export async function fetchRandomUser() {
  const response = await fetch('https://randomuser.me/api/');
  if (!response.ok) throw new Error('Failed to fetch random user');
  const data = await response.json();
  return data.results[0];
}
