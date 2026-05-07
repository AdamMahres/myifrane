import { NextRequest, NextResponse } from "next/server";
import { withRole } from "@/lib/middleware";
import { setIssueReward } from "@/controllers/issueController";
import { apiError } from "@/lib/api-error";
import { Role } from "@prisma/client";

export const PATCH = withRole([Role.ADMIN], async (req: NextRequest, session) => {
  try {
    const id = req.nextUrl.pathname.split("/").at(-2)!;
    const { rewardPoints } = await req.json();

    if (typeof rewardPoints !== "number") {
      return NextResponse.json({ error: "rewardPoints must be a number" }, { status: 400 });
    }

    const updated = await setIssueReward(id, rewardPoints, session);
    return NextResponse.json(updated);
  } catch (err: unknown) {
    return NextResponse.json({ error: apiError(err, "Failed to set reward") }, { status: 400 });
  }
});
