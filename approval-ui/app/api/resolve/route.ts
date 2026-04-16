import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

export const runtime = "nodejs";

type Body = {
  id: string;
  decision: "approved" | "rejected";
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { id, decision } = body;
  if (!id || (decision !== "approved" && decision !== "rejected")) {
    return NextResponse.json(
      { error: "Expected { id: uuid, decision: 'approved' | 'rejected' }" },
      { status: 400 },
    );
  }

  const status = decision === "approved" ? "approved" : "rejected";

  try {
    const sql = getSql();
    const updated = await sql`
      UPDATE approvals
      SET status = ${status},
          resolved_at = now()
      WHERE id = ${id}::uuid AND status = 'pending'
      RETURNING id, status, resolved_at
    `;
    if (updated.length === 0) {
      return NextResponse.json(
        { error: "No pending approval with that id" },
        { status: 404 },
      );
    }
    return NextResponse.json({ ok: true, approval: updated[0] });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
