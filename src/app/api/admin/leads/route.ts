import { isAdmin } from "@/lib/admin-auth";
import { leadsToCsv, listLeads } from "@/lib/leads";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }
  const leads = await listLeads();
  const format = new URL(request.url).searchParams.get("format");
  if (format === "csv") {
    return new NextResponse(leadsToCsv(leads), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=celt-leads.csv",
      },
    });
  }
  return NextResponse.json({ leads });
}
