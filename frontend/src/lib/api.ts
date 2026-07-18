const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export async function fetchPortfolio() {
  const res = await fetch(`${API_BASE_URL}/portfolio`);
  if (!res.ok) throw new Error("Failed to fetch portfolio");
  return res.json();
}

export async function fetchSignals() {
  const res = await fetch(`${API_BASE_URL}/signals`);
  if (!res.ok) throw new Error("Failed to fetch signals");
  return res.json();
}
