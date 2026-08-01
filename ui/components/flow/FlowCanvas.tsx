'use client';

import React, { useCallback, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Node,
  Edge,
  ReactFlowProvider,
  useReactFlow,
} from '@xyflow/react';

import '@xyflow/react/dist/style.css';

import SystemNode from '@/ui/nodes/SystemNode';
import ContextMenu from '@/ui/components/flow/ContextMenu';
import NodeModal from '@/ui/components/flow/NodeModal';
import { ContextMenuState, ModalState, SystemNodeData } from '@/types/flow';

const nodeTypes = {
  system: SystemNode,
};

function CanvasContent() {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [menu, setMenu] = useState<ContextMenuState>(null);
  const [modal, setModal] = useState<ModalState>(null);

  const { screenToFlowPosition } = useReactFlow();

  // --- Context Menus ---
  const onPaneContextMenu = useCallback(
    (event: React.MouseEvent | MouseEvent) => {
      event.preventDefault();
      const flowPos = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      setMenu({ type: 'pane', x: event.clientX, y: event.clientY, flowX: flowPos.x, flowY: flowPos.y });
    },
    [screenToFlowPosition]
  );

  const onNodeContextMenu = useCallback((event: React.MouseEvent, node: Node) => {
    event.preventDefault();
    setMenu({ type: 'node', id: node.id, x: event.clientX, y: event.clientY });
  }, []);

  const onEdgeContextMenu = useCallback((event: React.MouseEvent, edge: Edge) => {
    event.preventDefault();
    setMenu({ type: 'edge', id: edge.id, x: event.clientX, y: event.clientY });
  }, []);

  const onPaneClick = useCallback(() => setMenu(null), []);

  // --- Modal Openers ---
  const handleOpenCreateModal = useCallback(() => {
    if (!menu || menu.type !== 'pane') return;
    setModal({ mode: 'create', flowX: menu.flowX, flowY: menu.flowY });
    setMenu(null);
  }, [menu]);

  const onNodeDoubleClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setModal({ mode: 'edit', nodeId: node.id });
  }, []);

  // --- Data Actions ---
  const handleModalSubmit = (label: string, description: string, bodyItems: string[]) => {
    if (!modal) return;

    if (modal.mode === 'create') {
      const newNode: Node = {
        id: `node_${Date.now()}`,
        type: 'system',
        position: { x: modal.flowX, y: modal.flowY },
        data: {
          label,
          description: description || undefined,
          body: bodyItems,
        },
      };
      setNodes((nds) => nds.concat(newNode));
    } else if (modal.mode === 'edit') {
      setNodes((nds) =>
        nds.map((n) => {
          if (n.id === modal.nodeId) {
            return {
              ...n,
              data: {
                ...n.data,
                label,
                description: description || undefined,
                body: bodyItems,
              },
            };
          }
          return n;
        })
      );
    }

    setModal(null);
  };

  const handleDeleteNode = useCallback(() => {
    if (!menu || menu.type !== 'node') return;
    setNodes((nds) => nds.filter((n) => n.id !== menu.id));
    setEdges((eds) => eds.filter((e) => e.source !== menu.id && e.target !== menu.id));
    setMenu(null);
  }, [menu, setNodes, setEdges]);

  const handleDeleteEdge = useCallback(() => {
    if (!menu || menu.type !== 'edge') return;
    setEdges((eds) => eds.filter((e) => e.id !== menu.id));
    setMenu(null);
  }, [menu, setEdges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) =>
        addEdge(
          { ...connection, animated: true, style: { stroke: '#38bdf8', strokeWidth: 2 } },
          eds
        )
      );
    },
    [setEdges]
  );

  // Данные выбранной ноды для редактирования
  const activeEditingNode =
    modal?.mode === 'edit' ? nodes.find((n) => n.id === modal.nodeId) : null;

  return (
    <div className="h-screen w-screen relative overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onPaneContextMenu={onPaneContextMenu}
        onNodeContextMenu={onNodeContextMenu}
        onEdgeContextMenu={onEdgeContextMenu}
        onNodeDoubleClick={onNodeDoubleClick}
        onPaneClick={onPaneClick}
        deleteKeyCode={['Backspace', 'Delete']}
        fitView
        colorMode="system"
      >
        <Background gap={20} />
        <Controls />
        <MiniMap />
      </ReactFlow>

      {/* Вынесенный UI */}
      <ContextMenu
        menu={menu}
        onCreateNode={handleOpenCreateModal}
        onDeleteNode={handleDeleteNode}
        onDeleteEdge={handleDeleteEdge}
      />

      <NodeModal
        modal={modal}
        initialData={activeEditingNode?.data as SystemNodeData}
        onClose={() => setModal(null)}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
}

export default function FlowCanvas() {
  return (
    <ReactFlowProvider>
      <CanvasContent />
    </ReactFlowProvider>
  );
}