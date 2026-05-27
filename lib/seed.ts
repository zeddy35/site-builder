import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./mongodb";
import PageModel from "./models/Page";

const DEFAULT_PAGES = [
  { pageId: "home", title: "Home", slug: "/" },
  { pageId: "about", title: "About", slug: "/about" },
  { pageId: "services", title: "Services", slug: "/services" },
  { pageId: "contact", title: "Contact", slug: "/contact" },
];

async function seed() {
  await connectDB();

  for (const page of DEFAULT_PAGES) {
    const exists = await PageModel.findOne({ pageId: page.pageId });
    if (!exists) {
      await PageModel.create({ ...page, sections: [], updatedAt: new Date() });
      console.log(`Created page: ${page.pageId}`);
    } else {
      console.log(`Skipped (already exists): ${page.pageId}`);
    }
  }

  await mongoose.disconnect();
  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
