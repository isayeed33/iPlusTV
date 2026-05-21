const LOLLYPOPY_BASE = "https://lollypopy.in/iplus-admin/index.php/Service";

const FALLBACK_STREAM_URL =
  "https://5dd3981940faa.streamlock.net:443/iplustv/iplustv/playlist.m3u8";

async function postLollypopy<T>(endpoint: string, revalidate = 3600): Promise<T> {
  const res = await fetch(`${LOLLYPOPY_BASE}/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "",
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`API error ${res.status} on ${endpoint}`);
  return res.json();
}

// ── Speakers ────────────────────────────────────────────────────────────────

export async function fetchSpeakers() {
  const data = await postLollypopy<{ status: boolean | number; response: import("./types").Speaker[] }>(
    "speakerList"
  );
  if (!data.status) return [];
  return data.response.map(cleanSpeaker);
}

function cleanSpeaker(s: import("./types").Speaker): import("./types").Speaker {
  const name = s.speaker_name
    .replace(/\s*[-–|]\s*All\s*Videos?/gi, "")
    .replace(/\s+iPlus\s+TV$/gi, "")
    .replace(/\s+Videos?$/gi, "")
    .trim();
  return { ...s, speaker_name: name, image_url: normaliseImageUrl(s.image_url) };
}

// ── Programs ─────────────────────────────────────────────────────────────────

export async function fetchPrograms() {
  const data = await postLollypopy<{ status: boolean | number; response: import("./types").Program[] }>(
    "programNameList"
  );
  return data.status ? data.response.map(cleanProgram) : [];
}

function cleanProgram(p: import("./types").Program): import("./types").Program {
  const name = p.program_name
    .replace(/\s*\|\s*[^|]+iPlus\s*TV[^|]*/gi, "")
    .replace(/\s+iPlus\s+TV(\s+\w+)?$/gi, "")
    .replace(/\s*[-–]\s*(All\s+)?(Video|Episode)s?$/gi, "")
    .replace(/\s+(All\s+)?(Video|Episode)s?$/gi, "")
    .trim();
  return { ...p, program_name: name, image_url: normaliseImageUrl(p.image_url) };
}

// ── Schedule (direct API — no scraping) ──────────────────────────────────────

type ApiDaySchedule = {
  day: string;
  day_id: string;
  schedules: import("./types").ScheduleItem[];
};

export async function fetchSchedule(): Promise<import("./types").ScheduleResponse> {
  const data = await postLollypopy<{ status: boolean | number; response: ApiDaySchedule[] }>(
    "programSchedules"
  );
  if (!data.status || !data.response?.length) return { status: 0, response: [] };

  // API returns days sorted 0=Mon…6=Sun; map to DaySchedule[]
  const sorted = [...data.response].sort((a, b) => Number(a.day) - Number(b.day));
  const response = sorted.map((d) => ({
    schedules: d.schedules.map((s) => ({
      telecastTime: s.telecastTime,
      programName: s.programName,
      anchorSpeakerName: s.anchorSpeakerName,
    })),
  }));
  return { status: 1, response };
}

// ── Live Stream URL (dynamic from admin panel) ───────────────────────────────

export async function fetchLiveStreamUrl(): Promise<string> {
  try {
    const data = await postLollypopy<{
      status: boolean | number;
      response: { id: string; url: string };
    }>("liveStreamUrl", 300); // 5-min cache — URL can change
    if (data.status && data.response?.url) return data.response.url;
  } catch {}
  return FALLBACK_STREAM_URL;
}

// ── Today's Question ─────────────────────────────────────────────────────────

export async function fetchTodayQuestion() {
  const data = await postLollypopy<{
    status: boolean | number;
    response: import("./types").TodayQuestionResponse;
  }>("todayQuestion", 300);
  if (!data.status) return null;
  return data.response;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function normaliseImageUrl(url: string): string {
  const fixed = url
    .replace(/^http:\/\//, "https://")
    .replace(/([a-z])\/\/(?!\/)/gi, "$1/");
  return fixed.startsWith("https://") ? fixed : "";
}

export const PLAYLIST_IDS = {
  shortClips: "PLsF39TzFrYcUkqi3rmJJsSbRQN7CNHTkH",
  promos: "PLsF39TzFrYcX4I8Nh8bWDmYTP83KUrLat",
};

export const YOUTUBE_CHANNEL_ID = "UCMrY03_3_WjnF67hcy_uIEQ";

export function getYoutubeThumbnail(videoId: string, quality: "hq" | "mq" | "sd" = "hq") {
  return `https://i.ytimg.com/vi/${videoId}/${quality}default.jpg`;
}

export function getYoutubeEmbedUrl(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`;
}

export function getYoutubeWatchUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}
