import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Lead } from "@/models/Lead";

export async function GET(request: NextRequest) {
  const apiKey = request.headers.get("x-api-key");
  if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

    const [totalLeads, todayLeads, weekLeads, stateDistribution, routingStats] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ timestamp: { $gte: todayStart } }),
      Lead.countDocuments({ timestamp: { $gte: weekAgo } }),
      Lead.aggregate([
        { $group: { _id: "$state", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 20 },
      ]),
      Lead.aggregate([
        { $group: { _id: "$routingStatus", count: { $sum: 1 } } },
      ]),
    ]);

    const turning65Count = await Lead.countDocuments({ turning65: true });
    const conversionRate = totalLeads > 0 ? ((turning65Count / totalLeads) * 100).toFixed(1) : "0";

    return NextResponse.json({
      totalLeads,
      todayLeads,
      weekLeads,
      conversionRate: `${conversionRate}%`,
      qualityRate: conversionRate,
      stateDistribution: stateDistribution.map((s) => ({
        state: s._id || "Unknown",
        count: s.count,
      })),
      routingStats: routingStats.reduce(
        (acc, r) => ({ ...acc, [r._id]: r.count }),
        {} as Record<string, number>
      ),
    });
  } catch (err) {
    console.error("Admin stats error:", err);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
