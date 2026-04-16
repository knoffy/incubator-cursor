import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    const sql = getSql();
    const rows = await sql`
      SELECT id, title, description, requested_by, status, created_at
      FROM approvals
      WHERE status = 'pending'
      ORDER BY created_at DESC
    `;
    return NextResponse.json({ approvals: rows });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
