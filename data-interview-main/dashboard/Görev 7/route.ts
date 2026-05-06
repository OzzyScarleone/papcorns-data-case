import Database from "better-sqlite3";
import path from "path";
import { NextResponse } from "next/server";

type RevenueRow = {
  country: string;
  arppu: number;
};

export async function GET() {
  const db = new Database(path.join(process.cwd(), "..", "papcorns.sqlite"), {
    readonly: true,
  });

  try {
    const rows = db
      .prepare(
        `
        SELECT 
          u.country,
          SUM(e.amount_usd) * 1.0 / COUNT(DISTINCT e.user_id) AS arppu
        FROM user_events e
        JOIN users u ON u.id = e.user_id
        WHERE e.event_name IN ('subscription_started', 'subscription_renewed')
        GROUP BY u.country
        ORDER BY u.country
        `
      )
      .all() as RevenueRow[];

    return NextResponse.json({ rows });
  } finally {
    db.close();
  }
}