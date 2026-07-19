// Shared type used by both the Server Component (page.tsx) and the
// Client Component (UserExplorer.tsx). Keeping it in its own file avoids
// importing runtime code across the server/client boundary.
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string };
}
