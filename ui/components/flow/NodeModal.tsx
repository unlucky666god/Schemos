'use client';

import React, { useState, useEffect } from 'react';
import { ModalState } from '@/types/flow';

interface NodeModalProps {
  modal: ModalState;
  initialData?: { label: string; description?: string; body?: string[] };
  onClose: () => void;
  onSubmit: (label: string, description: string, bodyItems: string[]) => void;
}

export default function NodeModal({
  modal,
  initialData,
  onClose,
  onSubmit,
}: NodeModalProps) {
  const [label, setLabel] = useState('');
  const [description, setDescription] = useState('');
  const [bodyItems, setBodyItems] = useState<string[]>(['']);

  useEffect(() => {
    if (modal?.mode === 'edit' && initialData) {
      setLabel(initialData.label || '');
      setDescription(initialData.description || '');
      setBodyItems(initialData.body?.length ? [...initialData.body] : ['']);
    } else if (modal?.mode === 'create') {
      setLabel('Новый Девайс');
      setDescription('');
      setBodyItems(['Параметр 1', 'Параметр 2']);
    }
  }, [modal, initialData]);

  if (!modal) return null;

  const handleAddBodyItem = () => setBodyItems((prev) => [...prev, '']);
  const handleRemoveBodyItem = (index: number) =>
    setBodyItems((prev) => prev.filter((_, i) => i !== index));
  const handleBodyChange = (index: number, value: string) => {
    setBodyItems((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) return;
    const filteredBody = bodyItems.filter((item) => item.trim() !== '');
    onSubmit(label.trim(), description.trim(), filteredBody);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center">
          <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider font-mono">
            {modal.mode === 'create' ? '✨ Новый системный блок' : '✏️ Редактирование блока'}
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 text-lg leading-none"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              НАЗВАНИЕ (LABEL) *
            </label>
            <input
              type="text"
              required
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Например: Датчик протечки"
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">
              ОПИСАНИЕ (DESCRIPTION)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Необязательно..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500 font-mono"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-mono text-slate-400">
                ПОЛЯ / ПОДПУНКТЫ
              </label>
              <button
                type="button"
                onClick={handleAddBodyItem}
                className="text-xs text-sky-400 hover:text-sky-300 font-mono"
              >
                + Добавить поле
              </button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {bodyItems.map((item, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => handleBodyChange(index, e.target.value)}
                    placeholder={`Параметр ${index + 1}`}
                    className="w-full bg-slate-950 border border-slate-800 rounded-md px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-500 font-mono"
                  />
                  {bodyItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveBodyItem(index)}
                      className="text-slate-500 hover:text-red-400 text-sm px-1"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-medium transition-colors shadow-lg shadow-sky-950/50"
            >
              {modal.mode === 'create' ? 'Создать блок' : 'Сохранить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}