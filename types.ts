
export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: string;
  level: '초급' | '중급' | '고급';
  duration: string;
  thumbnail?: string;
  seed?: string; // For mock images if thumbnail irrelevant
  tags: string[];
  description?: string;
  created_at?: string;
}

export interface Column {
  id: string;
  author: string;
  role: string;
  title: string;
  avatar_url?: string;
  seed?: string;
  content?: string;
  created_at?: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  section_title?: string;
  order_index: number;
  duration?: string;
  is_locked: boolean;
}

export interface Profile {
  id: string;
  full_name: string;
  avatar_url?: string;
  points: number;
}

export type Page = 'home' | 'details' | 'membership' | 'profile' | 'settings' | 'payment-register' | 'payment-success' | 'column-detail';
