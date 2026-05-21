import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const playlistId = searchParams.get("playlistId");
  const pageToken = searchParams.get("pageToken") ?? "1";

  if (!playlistId) {
    return NextResponse.json({ videos: [], nextPage: null, prevPage: null });
  }

  try {
    // Fetch rendered HTML from the original iplustv.com and parse out video data
    // We instead scrape the data API from the live site's internal endpoint
    const page = Number(pageToken);
    const res = await fetch(
      `https://www.iplustv.com/home/getYoutubeVideos/${page}/1`,
      { next: { revalidate: 1800 } }
    );

    // The response is a JSON-encoded HTML string – not ideal for parsing
    // Better approach: use the iplustv playlist endpoint directly
    const playlistRes = await fetch(
      `https://www.iplustv.com/videos?playlistId=${playlistId}&pageToken=${page}`,
      { next: { revalidate: 1800 } }
    );

    const html = await playlistRes.text();

    // Parse video IDs and titles from the HTML
    const videos = parseVideosFromHtml(html);
    const nextPage = videos.length >= 12 ? page + 1 : null;
    const prevPage = page > 1 ? page - 1 : null;

    return NextResponse.json({ videos, nextPage, prevPage });
  } catch (err) {
    return NextResponse.json({ videos: [], nextPage: null, prevPage: null }, { status: 500 });
  }
}

function parseVideosFromHtml(html: string) {
  const videos: object[] = [];

  // Match YouTube embed iframes
  const iframeRegex = /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/g;
  // Match paragraph titles near the iframes
  const titleRegex = /<p>(.*?)<\/p>/g;

  const videoIds: string[] = [];
  let m;
  while ((m = iframeRegex.exec(html)) !== null) {
    if (!videoIds.includes(m[1])) videoIds.push(m[1]);
  }

  const titles: string[] = [];
  while ((m = titleRegex.exec(html)) !== null) {
    const clean = m[1].replace(/<[^>]+>/g, "").trim();
    if (clean) titles.push(clean);
  }

  videoIds.forEach((videoId, i) => {
    videos.push({
      snippet: {
        title: titles[i] ?? `Video ${i + 1}`,
        description: "",
        publishedAt: "",
        thumbnails: {
          medium: { url: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`, width: 320, height: 180 },
          high: { url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`, width: 480, height: 360 },
        },
        resourceId: { kind: "youtube#video", videoId },
      },
    });
  });

  return videos;
}
