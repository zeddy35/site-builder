import { cache } from "react";
import { connectDB } from "./mongodb";
import PageModel from "./models/Page";
import type { PageDocument } from "./types";

// React cache() deduplicates calls within the same request — shared between
// generateMetadata and the page component so the DB is only queried once.
export const getPageData = cache(async (pageId: string): Promise<PageDocument | null> => {
  try {
    await connectDB();
    const page = await PageModel.findOne({ pageId }, { _id: 0 }).lean();
    return page as PageDocument | null;
  } catch {
    return null;
  }
});
