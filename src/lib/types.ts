export interface Speaker {
  id: string; // YouTube playlist ID
  speaker_name: string;
  image_url: string;
}

export interface Program {
  id: string; // YouTube playlist ID
  program_name: string;
  image_url: string;
}

export interface VideoSnippet {
  title: string;
  description: string;
  publishedAt: string;
  thumbnails: {
    default?: { url: string; width: number; height: number };
    medium?: { url: string; width: number; height: number };
    high?: { url: string; width: number; height: number };
    standard?: { url: string; width: number; height: number };
    maxres?: { url: string; width: number; height: number };
  };
  resourceId: {
    kind: string;
    videoId: string;
  };
  channelTitle?: string;
  playlistId?: string;
}

export interface Video {
  kind?: string;
  etag?: string;
  id?: string;
  snippet: VideoSnippet;
}

export interface ScheduleItem {
  telecastTime: string;       // "HH:MM"
  programName: string;
  anchorSpeakerName: string;
}

export interface DaySchedule {
  schedules: ScheduleItem[];
}

export interface ScheduleResponse {
  status: number;
  response: DaySchedule[];
}

export interface QuestionAnswer {
  question_id: string;
  answer_id: string;
  answer: string;
  isCorrect?: string;
}

export interface PreviousQuestion {
  question_id: string;
  question: string;
  date: string;
  answers: QuestionAnswer[];
  correctAnswer: QuestionAnswer;
}

export interface TodayQuestionWinner {
  winner_name: string;
  city: string;
  contact_number: string;
  winner_status: string;
}

export interface TodayQuestionResponse {
  todayQuestion: string;
  message: string;
  previousQuestion: PreviousQuestion | null;
  winner: {
    msg_code: number;
    message: string;
    winnerDetail: TodayQuestionWinner[];
  } | null;
}

export interface Testimonial {
  id: number;
  cname: string;
  email: string;
  description: string;
  image?: string;
  add_date: string;
}

export interface Slider {
  id: number;
  image1: string;
  url?: string;
  status: number;
}
