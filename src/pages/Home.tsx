import React, { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonRefresher, IonRefresherContent,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { Rotina, CATEGORIES, WEEK_DAYS } from '../types';
import {
  getRotinas, toggleComplete, deleteRotina, isCompletedToday,
} from '../utils/storage';
import './Home.css';

const Home: React.FC = () => {
  const [rotinas, setRotinas] = useState<Rotina[]>([]);
  const history = useHistory();
  const today = new Date().getDay();
  const todayName = WEEK_DAYS[today];
  const dateLabel = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'long',
  }).toUpperCase();

  const load = () => {
    const all = getRotinas();
    const todayList = all
      .filter(r => r.days.includes(today))
      .sort((a, b) => a.time.localeCompare(b.time));
    setRotinas(todayList);
  };

  useEffect(() => {
    load();
    const unsub = history.listen(load);
    return unsub;
  }, []);

  const handleToggle = (id: string) => {
    toggleComplete(id);
    load();
  };

  const handleDelete = (id: string) => {
    deleteRotina(id);
    load();
  };

  const done  = rotinas.filter(r => isCompletedToday(r)).length;
  const total = rotinas.length;
  const pct   = total ? Math.round((done / total) * 100) : 0;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle className="app-title">AGENDA.SYS<span className="cursor">_</span></IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={e => { load(); e.detail.complete(); }}>
          <IonRefresherContent />
        </IonRefresher>

        {/* Date banner */}
        <div className="date-banner">
          <span className="date-label">&gt; {dateLabel}</span>
          <span className="day-badge">{todayName}</span>
        </div>

        {/* Progress */}
        <div className="progress-section">
          <div className="progress-header">
            <span>&gt; PROGRESSO_HOJE.LOG</span>
            <span className="pct-value">{done}/{total} [{pct}%]</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="progress-blocks">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className={`prog-block ${i < Math.round(pct / 10) ? 'filled' : ''}`}
              />
            ))}
          </div>
        </div>

        {/* Section header */}
        <div className="section-header">&gt; ATIVIDADES_AGENDADAS[] <span className="rec-count">{total} RECORDS</span></div>

        {/* Activity list */}
        {rotinas.length === 0 ? (
          <div className="empty-state">
            <div>// NENHUMA ATIVIDADE</div>
            <div>// PARA HOJE [{todayName}]</div>
            <div className="empty-hint">// USE A ABA [NOVO] PARA INSERIR</div>
          </div>
        ) : (
          rotinas.map(r => {
            const cat  = CATEGORIES[r.category];
            const done = isCompletedToday(r);
            return (
              <div key={r.id} className={`activity-card ${done ? 'completed' : ''}`} style={{ '--cat-color': cat.color } as React.CSSProperties}>
                <div className="card-top">
                  <div className="card-left">
                    <div className="card-time">[{r.time}]</div>
                    <div className="card-title">{r.title}</div>
                    {r.desc && <div className="card-desc">// {r.desc}</div>}
                  </div>
                  <span className="cat-badge" style={{ color: cat.color, borderColor: cat.color }}>
                    {cat.label}
                  </span>
                </div>
                <div className="card-actions">
                  <button className="act-btn btn-green" onClick={() => handleToggle(r.id)}>
                    {done ? '[ REABRIR ]' : '[ CONCLUIR ]'}
                  </button>
                  <button className="act-btn btn-blue" onClick={() => history.push(`/form/${r.id}`)}>
                    [ EDIT ]
                  </button>
                  <button className="act-btn btn-red" onClick={() => handleDelete(r.id)}>
                    [ DEL ]
                  </button>
                </div>
              </div>
            );
          })
        )}

        <div style={{ height: 32 }} />
      </IonContent>
    </IonPage>
  );
};

export default Home;
