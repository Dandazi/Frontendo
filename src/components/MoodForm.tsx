import React, { useState } from 'react';
import type { MoodLevel, MoodTag, CreateMoodEntryDto } from '../types';

const moodLevels = [
  { value: 'ATOPE' as MoodLevel, label: 'A tope', emoji: ':D' },
  { value: 'BIEN' as MoodLevel, label: 'Bien', emoji: ':>' },
  { value: 'REGULAR' as MoodLevel, label: 'Regular', emoji: ':|' },
  { value: 'BAJO' as MoodLevel, label: 'Bajo', emoji: ':(' },
  { value: 'BURNOUT' as MoodLevel, label: 'Burnout', emoji: 'D:' }
];

const tags: MoodTag[] = ['EXAMENES', 'FALTA_DE_SUENO', 'PROBLEMAS_PERSONALES', 'CARGA_DE_TAREAS'];

interface Props {
  onSubmit: (data: CreateMoodEntryDto) => Promise<void>;
}

export const MoodForm: React.FC<Props> = ({ onSubmit }) => {
  const [level, setLevel] = useState<MoodLevel>('BIEN');
  const [selectedTags, setSelectedTags] = useState<MoodTag[]>([]);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleTag = (tag: MoodTag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ level, tags: selectedTags, note: note || undefined });
    setSelectedTags([]);
    setNote('');
    setLoading(false);
  };

  return (
    <div className="form-container">
      <h2>¿Cómo estuvo el día?</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Estado de ánimo:</label>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'space-around' }}>
            {moodLevels.map(m => (
              <button
                key={m.value}
                type="button"
                onClick={() => setLevel(m.value)}
                style={{
                  background: level === m.value ? '#667eea' : '#f0f0f0',
                  color: level === m.value ? 'white' : '#333',
                  width: 'auto',
                  padding: '10px'
                }}
              >
                {m.emoji} {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Factores estresantes:</label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {tags.map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                style={{
                  background: selectedTags.includes(tag) ? '#667eea' : '#f0f0f0',
                  color: selectedTags.includes(tag) ? 'white' : '#333',
                  width: 'auto',
                  padding: '8px 15px'
                }}
              >
                {tag.replace(/_/g, ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Nota (opcional):</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="Que pato cua cua?"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrar estado de ánimo'}
        </button>
      </form>
    </div>
  );
};