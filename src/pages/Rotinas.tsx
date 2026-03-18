import React, { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonRefresher, IonRefresherContent,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { Rotina, CATEGORIES, WEEK_DAYS } from '../types';
import { getRotinas, deleteRotina } from '../utils/storage';
import './Rotinas.css';

const Rotinas: React.FC = () => {
  const [rotinas, setRotinas] = useState<Rotina[]>([]);
  const history = useHistory();

  const load = () => setRotinas(getRotinas());

  useEffect(() => {
    load();
    const unsub = history.listen(load);
    return unsub;
  }, []);

  const handleDelete = (id: string) => {
    deleteRotina(id);
    load();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle className="app-title">DATABASE<span className="cursor">_</span></IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={e => { load(); e.detail.complete(); }}>
          <IonRefresherContent />
        </IonRefresher>

        <div className="db-header">
          <span>&gt; ROTINAS_DATABASE.DB</span>
          <span className="db-count">{rotinas.length} RECORDS</span>
        </div>

        {rotinas.length === 0 ? (
          <div className="empty-db">
            <div>// DATABASE VAZIA</div>
            <div className="empty-hint">// USE A ABA [NOVO] PARA INSERIR</div>
          </div>
        ) : (
          rotinas.map(r => {
            const cat = CATEGORIES[r.category];
            return (
              <div key={r.id} className="rotina-row" style={{ '--cat-color': cat.color } as React.CSSProperties}>
                <div className="row-top">
                  <div className="row-info">
                    <div className="row-title">{r.title}</div>
                    <div className="row-meta">
                      <span className="row-time">[{r.time}]</span>
                      <span className="row-sep"> &gt; </span>
                      <span className="row-cat" style={{ color: cat.color }}>{cat.label}</span>
                    </div>
                    {r.desc && <div className="row-desc">// {r.desc}</div>}
                  </div>
                  <div className="row-actions">
                    <button className="act-btn btn-blue"  onClick={() => history.push(`/form/${r.id}`)}>EDIT</button>
                    <button className="act-btn btn-red"   onClick={() => handleDelete(r.id)}>DEL</button>
                  </div>
                </div>

                <div className="days-row">
                  {WEEK_DAYS.map((d, i) => (
                    <div key={i} className={`day-chip ${r.days.includes(i) ? 'on' : ''}`}>
                      {d}
                    </div>
                  ))}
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

export default Rotinas;
