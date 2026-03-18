import React, { useEffect, useState } from 'react';
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonBackButton, IonButtons,
} from '@ionic/react';
import { useHistory, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { Rotina, Category, CATEGORIES, WEEK_DAYS } from '../types';
import { getRotinas, addRotina, updateRotina } from '../utils/storage';
import './FormRotina.css';

interface Params { id?: string }

const EMPTY: Omit<Rotina, 'id' | 'completedDates'> = {
  title:    '',
  time:     '08:00',
  category: 'trabalho',
  days:     [1, 2, 3, 4, 5],
  desc:     '',
};

const FormRotina: React.FC = () => {
  const { id } = useParams<Params>();
  const history = useHistory();
  const isEdit  = Boolean(id);

  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      const found = getRotinas().find(r => r.id === id);
      if (found) {
        setForm({
          title:    found.title,
          time:     found.time,
          category: found.category,
          days:     [...found.days],
          desc:     found.desc,
        });
      }
    } else {
      setForm(EMPTY);
    }
    setError('');
  }, [id]);

  const toggleDay = (d: number) =>
    setForm(f => ({
      ...f,
      days: f.days.includes(d) ? f.days.filter(x => x !== d) : [...f.days, d],
    }));

  const handleSave = () => {
    if (!form.title.trim()) { setError('// ERRO: TÍTULO OBRIGATÓRIO'); return; }
    if (form.days.length === 0) { setError('// ERRO: SELECIONE AO MENOS UM DIA'); return; }

    if (isEdit && id) {
      const existing = getRotinas().find(r => r.id === id)!;
      updateRotina({ ...existing, ...form });
    } else {
      addRotina({ ...form, id: uuidv4(), completedDates: [] });
    }

    history.goBack();
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/rotinas" text="&lt; BACK" />
          </IonButtons>
          <IonTitle className="app-title">
            {isEdit ? 'EDITAR.EXE' : 'NOVA_ROTINA.EXE'}<span className="cursor">_</span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="form-container">

          {/* Title */}
          <div className="field">
            <label className="field-label">IDENTIFICADOR / TÍTULO</label>
            <input
              className="field-input"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="nome da atividade..."
              maxLength={60}
            />
          </div>

          {/* Time */}
          <div className="field">
            <label className="field-label">TIMESTAMP / HORÁRIO</label>
            <input
              type="time"
              className="field-input"
              value={form.time}
              onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
            />
          </div>

          {/* Category */}
          <div className="field">
            <label className="field-label">CATEGORIA / CLASS</label>
            <select
              className="field-input"
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))}
            >
              {Object.entries(CATEGORIES).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          {/* Days */}
          <div className="field">
            <label className="field-label">RECORRÊNCIA / DIAS_ATIVOS[]</label>
            <div className="days-grid">
              {WEEK_DAYS.map((d, i) => (
                <button
                  key={i}
                  className={`day-btn ${form.days.includes(i) ? 'active' : ''}`}
                  onClick={() => toggleDay(i)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="field">
            <label className="field-label">METADATA / DESCRIÇÃO</label>
            <textarea
              className="field-input"
              value={form.desc}
              onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
              placeholder="// notas opcionais..."
              maxLength={120}
              rows={2}
            />
          </div>

          {/* Category preview */}
          {form.category && (
            <div className="cat-preview" style={{ color: CATEGORIES[form.category].color, borderColor: CATEGORIES[form.category].color }}>
              &gt; CATEGORIA_SELECIONADA: {CATEGORIES[form.category].label}
            </div>
          )}

          {/* Error */}
          {error && <div className="form-error">{error}</div>}

          {/* Save */}
          <button className="save-btn" onClick={handleSave}>
            {isEdit ? '[ SALVAR ALTERAÇÕES ]' : '[ CADASTRAR ROTINA ]'}
          </button>

          {/* Cancel */}
          <button className="cancel-btn" onClick={() => history.goBack()}>
            &lt; CANCELAR / ABORT
          </button>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default FormRotina;
