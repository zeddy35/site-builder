# Site Builder

A Next.js 14 page builder with a visual dashboard for managing content across multiple public pages. Content is stored in MongoDB, media is served from Cloudflare R2, and the dashboard is protected by NextAuth v5 credentials authentication.

---

## Local development

```bash
# 1. Clone the repository
git clone <repo-url>
cd site-builder

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.local.example .env.local
# Edit .env.local and fill in all required values (see below)

# 4. Seed the database with default pages
npm run seed

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the public site and [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the editor.

### Required environment variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string (e.g. `mongodb+srv://...`) |
| `MONGODB_DB_NAME` | Database name |
| `NEXTAUTH_SECRET` | Random secret for JWT signing (`openssl rand -base64 32`) |
| `DASHBOARD_USERNAME` | Admin username for dashboard login |
| `DASHBOARD_PASSWORD` | Admin password for dashboard login |
| `R2_ACCOUNT_ID` | Cloudflare account ID |
| `R2_ACCESS_KEY_ID` | R2 API token key ID |
| `R2_SECRET_ACCESS_KEY` | R2 API token secret |
| `R2_BUCKET_NAME` | Name of the R2 bucket |
| `R2_PUBLIC_URL` | Public URL for the R2 bucket (e.g. `https://pub-xxx.r2.dev`) |

---

## Seeding the database

The seed script creates the four default pages (home, about, services, contact) with empty section lists. Run it once after setting up your MongoDB connection:

```bash
npm run seed
```

Re-running is safe — it uses `upsert` so existing pages are not overwritten.

---

## How to add a new block type

### 1. Create the component

Create `components/blocks/MyBlock.tsx`:

```tsx
import type { SectionContent } from "@/lib/types";

interface Props {
  content: SectionContent;
}

export default function MyBlock({ content }: Props) {
  const title = (content.title as string) || "";
  // ... extract other fields

  return (
    <section className="w-full py-20 px-6">
      <h2>{title}</h2>
    </section>
  );
}
```

### 2. Add to `BLOCK_REGISTRY`

In `components/blocks/index.ts`, import the component and add an entry to `BLOCK_REGISTRY`:

```ts
import MyBlock from "./MyBlock";

export const BLOCK_REGISTRY: Record<string, React.ComponentType<{ content: SectionContent }>> = {
  // ... existing blocks
  myBlock: MyBlock,
};
```

### 3. Add to `BLOCK_META`

In the same file, add an entry to `BLOCK_META`:

```ts
export const BLOCK_META: Record<string, { label: string; description: string; icon: string }> = {
  // ... existing blocks
  myBlock: {
    label: "My Block",
    description: "A short description for the dashboard",
    icon: "Layers", // any Lucide icon name
  },
};
```

### 4. Add to `BLOCK_DEFAULTS`

In the same file, add default content values to `BLOCK_DEFAULTS`:

```ts
export const BLOCK_DEFAULTS: Record<string, SectionContent> = {
  // ... existing blocks
  myBlock: {
    title: "My Block Title",
    // ... other fields with sensible defaults
  },
};
```

The block will now appear in the "Add block" panel in the dashboard and render on public pages.

---

## Deployment on Vercel

### 1. Push to GitHub and import in Vercel

Connect your repository in the [Vercel dashboard](https://vercel.com/new). The `vercel.json` in this repo sets `framework: "nextjs"` so no additional framework configuration is needed.

### 2. Set environment variables

Add all variables from the table above in **Project → Settings → Environment Variables**.

### 3. MongoDB Atlas

- Use a free M0 cluster or paid tier on [MongoDB Atlas](https://cloud.mongodb.com).
- Whitelist Vercel's IP ranges, or set the network access to `0.0.0.0/0` for simplicity.
- Your `MONGODB_URI` will look like: `mongodb+srv://<user>:<pass>@cluster.mongodb.net`

### 4. Cloudflare R2 CORS configuration

To allow image uploads from the dashboard origin, apply this CORS policy to your R2 bucket via the Cloudflare dashboard (**R2 → your bucket → Settings → CORS policy**):

```json
[
  {
    "AllowedOrigins": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST"],
    "AllowedHeaders": ["*"]
  }
]
```

For production, replace `"*"` in `AllowedOrigins` with your actual domain (e.g. `"https://yourdomain.com"`).

### 5. Run the seed script after first deploy

After deploying, run the seed script once against your production database to create the default pages:

```bash
MONGODB_URI=<prod-uri> MONGODB_DB_NAME=<prod-db> npm run seed
```
