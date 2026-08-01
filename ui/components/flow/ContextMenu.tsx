'use client';

import React from 'react';
import { ContextMenuState } from '@/types/flow';

interface ContextMenuProps {
  menu: ContextMenuState;
  onCreateNode: () => void;
  onDeleteNode: () => void;
  onDeleteEdge: () => void;
}

export default function ContextMenu({
  menu,
  onCreateNode,
  onDeleteNode,
  onDeleteEdge,
}: ContextMenuProps) {
  if (!menu) return null;

  return (
    <div
      style={{ top: menu.y, left: menu.x }}
      className="fixed z-40 min-w-[160px] bg-slate-900 border border-slate-700 rounded-lg shadow-2xl py-1 text-sm text-slate-200 backdrop-blur-md"
    >
      {menu.type === 'pane' && (
        <button
          onClick={onCreateNode}
          className="w-full text-left px-4 py-2 hover:bg-slate-800 hover:text-sky-400 flex items-center gap-2 transition-colors"
        >
          <span>✨</span> Создать блок здесь
        </button>
      )}

      {menu.type === 'node' && (
        <button
          onClick={onDeleteNode}
          className="w-full text-left px-4 py-2 hover:bg-slate-800 hover:text-red-400 flex items-center gap-2 transition-colors"
        >
          <span>🗑️</span> Удалить блок
        </button>
      )}

      {menu.type === 'edge' && (
        <button
          onClick={onDeleteEdge}
          className="w-full text-left px-4 py-2 hover:bg-slate-800 hover:text-red-400 flex items-center gap-2 transition-colors"
        >
          <span>✂️</span> Удалить связь
        </button>
      )}
    </div>
  );
}