"use client"; // This component runs in the browser, so it can hold state.

import { useMemo, useState } from "react";
import type { User } from "./types";

export default function UserExplorer({ users }: { users: User[] }) {
  const [query, setQuery] = useState("");

  // Recomputed on every keystroke — React re-renders the list reactively.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.company.name.toLowerCase().includes(q) ||
        u.address.city.toLowerCase().includes(q),
    );
  }, [query, users]);

  return (
    <section>
      <input
        className="search"
        type="search"
        placeholder="Filter by name, company or city…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Filter users"
      />
      <p className="count">
        {filtered.length} of {users.length} users
      </p>
      <ul className="grid">
        {filtered.map((u) => (
          <li key={u.id} className="card">
            <h2>{u.name}</h2>
            <p className="muted">@{u.username}</p>
            <p>{u.email}</p>
            <p className="company">{u.company.name}</p>
            <p className="muted">{u.address.city}</p>
          </li>
        ))}
        {filtered.length === 0 && <li className="empty">No matches.</li>}
      </ul>
    </section>
  );
}
