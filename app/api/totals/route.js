
import { Client } from "@notionhq/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const notion = new Client({
      auth: process.env.NOTION_API_KEY,
      notionVersion: "2025-09-03",
    });

    const dataSourceId = process.env.CALENDAR_DATA_SOURCE_ID;

    if (!process.env.NOTION_API_KEY || !dataSourceId) {
      return Response.json(
        { error: "Server configuration is incomplete." },
        { status: 500 }
      );
    }

    // Use the user's Central Time date.
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Chicago",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    const result = await notion.dataSources.query({
      data_source_id: dataSourceId,
      filter: {
        property: "Date",
        date: { equals: today },
      },
      page_size: 10,
    });

    const page = result.results[0];

    if (!page) {
      return Response.json({
        date: today,
        found: false,
        studyTime: "0m",
        breakTime: "0m",
      });
    }

    const properties = page.properties;

    return Response.json(
      {
        date: today,
        found: true,
        studyTime:
          properties["Study Time"]?.formula?.string ?? "0m",
        breakTime:
          properties["Break Time"]?.formula?.string ?? "0m",
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Notion totals error:", error);

    return Response.json(
      { error: "Unable to retrieve today's study totals." },
      { status: 500 }
    );
  }
}
