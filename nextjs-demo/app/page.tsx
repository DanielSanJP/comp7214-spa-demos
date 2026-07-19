// app/page.tsx — a React Server Component (it runs on the server, not the browser).
// This shows the distinctive Next.js data-fetching model: the data is fetched
// on the server with async/await BEFORE any HTML is sent to the browser. Any
// API keys or credentials would stay on the server and never reach the client.
import type { User } from "./types";
import UserExplorer from "./UserExplorer";

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store", // fetch fresh on every request for this demo
  });
  if (!res.ok) throw new Error(`API responded with ${res.status}`);
  return res.json();
}

export default async function Home() {
  const users = await getUsers(); // awaited on the server

  return (
    <main className="page">
      <header className="hero">
        <span className="badge">COMP.7214 · Next.js + React demo</span>
        <h1>SPA Directory</h1>
        <p>
          The user list below is fetched <strong>on the server</strong> by a
          React Server Component, then made interactive in the browser by a
          Client Component — the two halves of the Next.js rendering model.
        </p>
      </header>

      {/* Server-fetched data is handed to a Client Component for interactivity */}
      <UserExplorer users={users} />

      <footer className="foot">
        Data source: jsonplaceholder.typicode.com · Next.js App Router
      </footer>
    </main>
  );
}
