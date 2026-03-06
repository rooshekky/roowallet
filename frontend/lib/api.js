
export const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function api(path) {
  const res = await fetch(`${API_URL}${path}`);
  return res.json();
}
