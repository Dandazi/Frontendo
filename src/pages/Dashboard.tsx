import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoodForm } from '../components/MoodForm';
import { moodService } from '../services/moodService';
import type { MoodEntry } from '../types';

export const Dashboard: React.FC = () => {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadEntries = async () => {
    try {
      const response = await moodService.getAll();
      setEntries(response.data);
    } catch (error) {
      console.error('Error loading entries:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMood = async (data: any) => {
    try {
      await moodService.create(data);
      await loadEntries();
      alert('¡Estado de ánimo registrado con éxito!');
    } catch (error) {
      alert('Error al registrar');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  useEffect(() => {
    loadEntries();
  }, []);

  const getEmoji = (level: string) => {
    const emojis = {
      ATOPE: '😄',
      BIEN: '🙂',
      REGULAR: '😐',
      BAJO: '😔',
      BURNOUT: '😩'
    };
    return emojis[level as keyof typeof emojis] || '😐';
  };

  // Obtener nombre del usuario
  const userStr = localStorage.getItem('user');
  const userName = userStr ? JSON.parse(userStr).name : 'Usuario';

  return (
    <>
      {/* Navbar simple */}
      <div style={{
        background: 'white',
        padding: '15px 30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>;D Hola carambola</span>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span>Hola, {userName}</span>
          <button
            onClick={handleLogout}
            style={{
              background: '#f0f0f0',
              color: '#333',
              padding: '8px 20px',
              width: 'auto'
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {/* Contenido del dashboard */}
      <div className="container">
        <div className="grid-2">
          <MoodForm onSubmit={handleCreateMood} />
          
          <div>
            <h2 style={{ color: 'white', marginBottom: '20px' }}>📊 Historial reciente</h2>
            {loading ? (
              <div className="spinner">Cargando...</div>
            ) : (
              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                {entries.slice(0, 10).map(entry => (
                  <div key={entry.id} className="card" style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </strong>
                      <span style={{ fontSize: '24px' }}>{getEmoji(entry.level)}</span>
                    </div>
                    <div style={{ marginTop: '10px' }}>
                      {entry.tags.map(tag => (
                        <span
                          key={tag}
                          style={{
                            background: '#f0f0f0',
                            padding: '3px 8px',
                            borderRadius: '5px',
                            fontSize: '12px',
                            marginRight: '5px'
                          }}
                        >
                          {tag.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                    {entry.note && (
                      <p style={{ marginTop: '10px', color: '#666', fontStyle: 'italic' }}>
                        "{entry.note}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};