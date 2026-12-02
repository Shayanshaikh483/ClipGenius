import { supabase } from '../lib/supabase';
import type { VideoProject, VideoSourceType } from '../types/database';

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
