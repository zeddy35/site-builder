import mongoose, { Schema, Model } from "mongoose";
import type { PageDocument } from "@/lib/types";

const SectionSchema = new Schema(
  {
    id: { type: String, required: true },
    type: { type: String, required: true },
    order: { type: Number, required: true },
    content: { type: Schema.Types.Mixed, default: {} },
  },
  { _id: false }
);

const PageSchema = new Schema<PageDocument>(
  {
    pageId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    slug: { type: String, required: true },
    sections: { type: [SectionSchema], default: [] },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: false }
);

// Prevent model recompilation in Next.js hot-reload
const PageModel: Model<PageDocument> =
  mongoose.models.Page ?? mongoose.model<PageDocument>("Page", PageSchema);

export default PageModel;
