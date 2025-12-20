export interface AuthenticatedRequest extends Request {
  user?: {
    userId: number;
    email: string;
    role: string;
  };
}

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  created_at: Date;
}

export interface Project {
  id: number;
  title: string;
  subject: string;
  description?: string;
  requirements?: string;
  teacher_id: number;
  due_date?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface Submission {
  id: number;
  student_id: number;
  project_id: number;
  status: string;
  submission_date?: Date;
  feedback?: string;
  grade?: number;
  created_at: Date;
  updated_at: Date;
}

export interface VideoSubmission {
  id: number;
  submission_id: number;
  video_path: string;
  upload_status: string;
  file_size?: number;
  duration?: number;
  thumbnail_path?: string;
  uploaded_at?: Date;
  created_at: Date;
  updated_at: Date;
}