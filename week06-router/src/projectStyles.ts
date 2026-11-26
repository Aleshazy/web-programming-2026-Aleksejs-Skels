import type { Project } from './types';

export const categoryColors: Record<Project['category'], string> = {
  Frontend: 'bg-[#e8f0fe] text-[#1a73e8]',
  API: 'bg-[#e6f4ea] text-[#137333]',
  JavaScript: 'bg-[#fef7e0] text-[#b06000]',
  Other: 'bg-[#f1f3f8] text-muted',
};

export const statusColors: Record<Project['status'], string> = {
  active: 'bg-[#e6f4ea] text-[#137333]',
  done: 'bg-[#f1f3f8] text-muted',
};