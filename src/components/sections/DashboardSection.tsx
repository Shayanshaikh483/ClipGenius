import React, { useEffect, useState, useCallback } from 'react';
import {
  FileVideo,
  Link as LinkIcon,
  Clock,
  AlertCircle,
  Sparkles,
  X
} from '../common/Icons';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { useAuth } from '../../context/AuthContext';
import {
  fetchUserProjects,
  deleteVideoProject
} from '../../services/projectsService';
import type { VideoProject } from '../../types/database';

interface DashboardSectionProps {
  refreshTrigger: number;
}

export const DashboardSection: React.FC<DashboardSectionProps> = ({ refreshTrigger }) => {
  const { user, profile } = useAuth();
  const [projects, setProjects] = useState<VideoProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUserProjects(user.id);
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load video projects.');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects, refreshTrigger]);

  const handleDelete = async (projectId: string) => {
    setDeletingId(projectId);
    setError(null);
    try {
      await deleteVideoProject(projectId);
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project.');
    } finally {
      setDeletingId(null);
    }
  };

  if (!user) return null;

  const displayName = profile?.full_name || user.email?.split('@')[0] || 'Creator';

  return (
    <section id="dashboard" className="py-12 sm:py-16 relative bg-[#0A0C14] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Badge variant="emerald" size="sm" pulseDot>
              Authenticated Workspace
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
              Welcome back, <span className="gradient-accent-text">{displayName}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Your saved video projects. Add a new project from the input card above.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={loadProjects} isLoading={loading}>
              Refresh Projects
            </Button>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-6 flex items-start gap-2.5 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs sm:text-sm text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <strong>Error:</strong> {error}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="p-5 rounded-2xl bg-[#0F121E] border border-white/8 animate-pulse space-y-3"
              >
                <div className="h-4 bg-white/10 rounded w-1/3" />
                <div className="h-5 bg-white/10 rounded w-3/4" />
                <div className="h-3 bg-white/5 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          /* Empty State */
          <div className="p-8 sm:p-12 rounded-2xl bg-[#0F121E]/80 border border-white/8 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">No video projects yet</h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              Paste an authorized YouTube/video URL or select a file in the hero input card above to save your first project.
            </p>
            <div className="pt-2">
              <a href="#hero-input">
                <Button variant="primary" size="sm">
                  Create First Project
                </Button>
              </a>
            </div>
          </div>
        ) : (
          /* Projects Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="p-5 rounded-2xl bg-[#0F121E] border border-white/8 hover:border-indigo-500/30 transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      {project.source_type === 'url' ? (
                        <LinkIcon className="w-3 h-3" />
                      ) : (
                        <FileVideo className="w-3 h-3" />
                      )}
                      {project.source_type === 'url' ? 'Video URL' : 'File Upload'}
                    </span>

                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 capitalize">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 truncate" title={project.source_url}>
                    {project.source_url}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(project.created_at).toLocaleDateString()}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleDelete(project.id)}
                    disabled={deletingId === project.id}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors cursor-pointer disabled:opacity-50"
                    aria-label={`Delete ${project.title}`}
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>{deletingId === project.id ? 'Deleting...' : 'Delete'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
