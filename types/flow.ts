export type SystemNodeData = {
  label: string;
  description?: string;
  body?: string[];
};

export type ContextMenuState =
  | { type: 'pane'; x: number; y: number; flowX: number; flowY: number }
  | { type: 'node'; id: string; x: number; y: number }
  | { type: 'edge'; id: string; x: number; y: number }
  | null;

export type ModalState =
  | { mode: 'create'; flowX: number; flowY: number }
  | { mode: 'edit'; nodeId: string }
  | null;