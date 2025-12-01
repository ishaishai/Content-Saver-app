import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { query } from "@/lib/db";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { category, search } = body;

  let sql = `
    SELECT sc.*, c.name as category_name, c.slug as category_slug,
    json_agg(json_build_object('name', ct.name)) FILTER (WHERE ct.name IS NOT NULL) as tags
    FROM saved_content sc
    LEFT JOIN categories c ON sc.category_id = c.id
    LEFT JOIN content_tags ct ON sc.id = ct.content_id
    WHERE sc.user_id = $1
  `;

  const params = [(session.user as any).id];

  if (category && category !== "all") {
    sql += " AND c.id = $2";
    params.push(category);
  }

  if (search) {
    sql += params.length === 1 ? " AND" : " AND";
    sql += ` (sc.title ILIKE $${params.length + 1} OR sc.description ILIKE $${
      params.length + 1
    })`;
    params.push(`%${search}%`);
  }

  sql += " GROUP BY sc.id, c.name, c.slug ORDER BY sc.saved_date DESC";
  console.log("🚀 ~ POST ~ sql:", sql)

  console.log("🚀 ~ POST ~ params:", params)
  const result = await query(sql, params);
  const contents = result.rows.map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    thumbnail: row.thumbnail,
    source_url: row.source_url,
    platform: row.platform,
    saved_date: row.saved_date,
    category: row.category_name
      ? { name: row.category_name, slug: row.category_slug }
      : null,
    tags: row.tags || [],
  }));

  return NextResponse.json(contents);
}

export async function DELETE(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  await query("DELETE FROM saved_content WHERE id = $1 AND user_id = $2", [
    id,
    (session.user as any).id,
  ]);
  return NextResponse.json({ success: true });
}
