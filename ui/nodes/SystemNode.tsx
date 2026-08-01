'use client';

import { Handle, Position } from '@xyflow/react';
import { SystemNodeData } from '@/types/flow';

export default function SystemNode({ data }: { data: SystemNodeData }) {
  return (
    <div className="min-w-[220px] bg-slate-900 border border-slate-700 rounded-xl shadow-xl overflow-hidden">
      {/* Top Input Port */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-6 !h-2 !bg-sky-500 !border-none !rounded-sm -top-1"
      />

      {/* Header */}
      <div className="px-4 py-2 border-b border-slate-800 bg-slate-800/60">
        <span className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
          {data.label}
        </span>
      </div>

      {/* Description */}
      {data.description && (
        <div className="px-4 py-2 text-xs text-slate-400 border-b border-slate-800/40">
          {data.description}
        </div>
      )}

      {/* Body Items */}
      <div className="p-3 space-y-1.5">
        {data.body && data.body.length > 0 ? (
          data.body.map((item, index) => (
            <div
              key={index}
              className="px-2.5 py-1.5 rounded-md bg-slate-950/70 border border-slate-800/80 text-xs font-mono text-slate-300"
            >
              {item}
            </div>
          ))
        ) : (
          <div className="text-xs text-slate-500 italic">Нет подпунктов</div>
        )}
      </div>

      {/* Bottom Output Port */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-6 !h-2 !bg-amber-500 !border-none !rounded-sm -bottom-1"
      />
    </div>
  );
}