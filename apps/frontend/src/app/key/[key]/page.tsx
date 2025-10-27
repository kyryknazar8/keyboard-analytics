import Link from "next/link";

export const revalidate = 60;

export async function generateStaticParams() {
  const res = await fetch("http://localhost:3001/keys/stats");
  if (!res.ok) return [];
  const keys = await res.json();

  return keys.map((k: any) => ({ key: k.key }));
}

async function getKeyData(key: string) {
  const res = await fetch(`http://localhost:3001/keys/${key}/count`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return await res.json();
}

export default async function KeyPage({ params }: { params: { key: string } }) {
  const { key } = params;
  const current = await getKeyData(key);

  if (!current) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <h2>Key "{key}" Haven't pressed yet</h2>
        <Link href="/">On the main</Link>
      </div>
    );
  }

  const allStatsRes = await fetch("http://localhost:3001/keys/stats", {
    cache: "no-store",
  });
  const allStats = allStatsRes.ok ? await allStatsRes.json() : [];

  const sorted = [...allStats].sort((a, b) => b.count - a.count);
  const index = sorted.findIndex((x) => x.key === key);

  const prevKey = sorted[index - 1]?.key ?? null;
  const nextKey = sorted[index + 1]?.key ?? null;

  return (
    <div
      style={{
        padding: "50px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Key: "{key.toUpperCase()}"</h1>
      <h2>Pressed: {current.count} time(s)</h2>

      <div style={{ marginTop: 40 }}>
        {prevKey && (
          <Link
            href={`/key/${prevKey}`}
            style={{
              marginRight: 20,
              padding: "10px 20px",
              background: "#0070f3",
              color: "white",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Back ({prevKey.toUpperCase()})
          </Link>
        )}

        <Link
          href="/"
          style={{
            padding: "10px 20px",
            background: "#555",
            color: "white",
            borderRadius: 8,
            textDecoration: "none",
          }}
        >
          On main
        </Link>

        {nextKey && (
          <Link
            href={`/key/${nextKey}`}
            style={{
              marginLeft: 20,
              padding: "10px 20px",
              background: "#0070f3",
              color: "white",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Forward ({nextKey.toUpperCase()})
          </Link>
        )}
      </div>
    </div>
  );
}
