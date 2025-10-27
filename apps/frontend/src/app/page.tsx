import ClientPage from "./ClientPage";

export const revalidate = 0;

async function getInitialStats() {
  try {
    const res = await fetch("http://localhost:3001/keys/stats", {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch stats");
    return await res.json();
  } catch (error) {
    console.error("Error fetching stats:", error);
    return [];
  }
}

export default async function HomePage() {
  const initialStats = await getInitialStats();

  return <ClientPage initialStats={initialStats} />;
}
