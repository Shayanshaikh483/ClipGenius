export interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export type VideoProjectStatus = 'pending' | 'processing' | 'completed' | 'failed';
export type VideoSourceType = 'url' | 'upload';

export interface VideoProject {
  id: string;
  user_id: string;
  title: string;
  source_type: VideoSourceType;
  source_url: string;
  status: VideoProjectStatus;
  created_at: string;
  updated_at: string;
}

export type GeneratedClipStatus = 'pending' | 'processing' | 'ready' | 'failed';

export interface GeneratedClip {
  id: string;
  project_id: string;
  user_id: string;
  title: string;
  start_seconds: number;
  end_seconds: number;
  storage_path: string | null;
  status: GeneratedClipStatus;
  created_at: string;
}
