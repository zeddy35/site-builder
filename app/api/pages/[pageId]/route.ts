import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import PageModel from "@/lib/models/Page";
import type { Section } from "@/lib/types";

interface RouteParams {
  params: { pageId: string };
}

export async function GET(_req: Request, { params }: RouteParams) {
  try {
    await connectDB();
    const page = await PageModel.findOne({ pageId: params.pageId }, { _id: 0 }).lean();
    if (!page) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }
    return NextResponse.json({ page });
  } catch (err) {
    console.error(`[GET /api/pages/${params.pageId}]`, err);
    return NextResponse.json({ error: "Failed to fetch page" }, { status: 500 });
  }
}

const PAGE_DEFAULTS: Record<string, { title: string; slug: string }> = {
  home:     { title: "Home",     slug: "/" },
  about:    { title: "About",    slug: "/about" },
  services: { title: "Services", slug: "/services" },
  contact:  { title: "Contact",  slug: "/contact" },
};

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    await connectDB();
    const body = await request.json();
    const sections: Section[] = body.sections ?? [];
    const { pageId } = params;
    const defaults = PAGE_DEFAULTS[pageId] ?? { title: pageId, slug: `/${pageId}` };

    const page = await PageModel.findOneAndUpdate(
      { pageId },
      {
        $set: { sections, updatedAt: new Date() },
        $setOnInsert: { title: defaults.title, slug: defaults.slug },
      },
      { new: true, lean: true, projection: { _id: 0 }, upsert: true }
    );

    return NextResponse.json({ page });
  } catch (err) {
    console.error(`[PUT /api/pages/${params.pageId}]`, err);
    return NextResponse.json({ error: "Failed to update page" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: RouteParams) {
  try {
    await connectDB();
    const result = await PageModel.findOneAndDelete({ pageId: params.pageId });
    if (!result) {
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }
    return NextResponse.json({ deleted: params.pageId });
  } catch (err) {
    console.error(`[DELETE /api/pages/${params.pageId}]`, err);
    return NextResponse.json({ error: "Failed to delete page" }, { status: 500 });
  }
}
