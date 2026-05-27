import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import PageModel from "@/lib/models/Page";

export async function GET() {
  try {
    await connectDB();
    const pages = await PageModel.find(
      {},
      { pageId: 1, title: 1, slug: 1, updatedAt: 1, _id: 0 }
    ).lean();
    return NextResponse.json({ pages });
  } catch (err) {
    console.error("[GET /api/pages]", err);
    return NextResponse.json({ error: "Failed to fetch pages" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const page = await PageModel.create({
      pageId: body.pageId,
      title: body.title,
      slug: body.slug,
      sections: body.sections ?? [],
      updatedAt: new Date(),
    });
    return NextResponse.json({ page }, { status: 201 });
  } catch (err: unknown) {
    console.error("[POST /api/pages]", err);
    const code = (err as { code?: number }).code;
    if (code === 11000) {
      return NextResponse.json({ error: "Page with that pageId already exists" }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to create page" }, { status: 500 });
  }
}
