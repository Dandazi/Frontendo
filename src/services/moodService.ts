import api from '../api/axios';
import type { MoodEntry, CreateMoodEntryDto } from '../types';

export const moodService = {
  getAll: () => api.get<MoodEntry[]>('/mood-entries'),
  create: (data: CreateMoodEntryDto) => api.post<MoodEntry>('/mood-entries', data),
};