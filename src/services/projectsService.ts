import { supabase } from '../lib/supabase';
import type { VideoProject, VideoSourceType } from '../types/database';

const ALLOWED_VIDEO_TYPES = [
  'video/mp4',
  'video/quicktime',
  'video/x-matroska',
  'video/webm',
];

export async function uploadUserVideo(userId: string, file: File): Promise<string> {
  if (!ALLOWED_VIDEO_TYPES.includes(file.type)) {
    throw new Error('Unsupported video format. Please upload MP4, MOV, MKV, or WebM.');
  }

  const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `${userId}/${Date.now()}-${sanitizedName}`;

  const { error } = await supabase.storage
    .from('user-videos')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  return filePath;
}

export async function fetchUserProjects(userId: string): Promise<VideoProject[]> {
  const { data, error } = await supabase
    .from('video_projects')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as VideoProject[];
}

export async function createVideoProject(params: {
  userId: string;
  title: string;
  sourceType: VideoSourceType;
  sourceUrl: string;
}): Promise<VideoProject> {
  const { data, error } = await supabase
    .from('video_projects')
    .insert({
      user_id: params.userId,
      title: params.title,
      source_type: params.sourceType,
      source_url: params.sourceUrl,
      status: 'pending',
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as VideoProject;
}

export async function deleteVideoProject(projectId: string): Promise<void> {
  const { error } = await supabase
    .from('video_projects')
    .delete()
    .eq('id', projectId);

  if (error) {
    throw new Error(error.message);
  }
}
