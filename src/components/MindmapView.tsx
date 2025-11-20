import React, { useMemo } from 'react';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    Handle,
    Position,
    ConnectionMode
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Folder, FileText } from 'lucide-react';

// Custom Node Components
const ProjectNode = ({ data }: any) => (
    <div
        className="px-4 py-3 shadow-lg rounded-xl bg-white dark:bg-slate-900 border-2 border-forest-500 dark:border-forest-600 min-w-[150px] cursor-pointer"
        onDoubleClick={data.onDoubleClick}
    >
        <Handle
            type="source"
            position={Position.Right}
            className="w-4 h-4 bg-forest-500 cursor-grab active:cursor-grabbing"
            isConnectable={true}
        />
        <div className="flex items-center gap-2">
            <div className="p-1.5 bg-forest-50 dark:bg-forest-900/20 text-forest-600 dark:text-forest-400 rounded-md">
                <Folder className="w-4 h-4" />
            </div>
            <div className="font-semibold text-slate-900 dark:text-white">{data.label}</div>
        </div>
    </div>
);

const DocumentNode = ({ data }: any) => (
    <div className="px-4 py-3 shadow-md rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 min-w-[150px] hover:border-forest-300 dark:hover:border-forest-500 transition-colors cursor-pointer" onClick={data.onClick}>
        <Handle type="target" position={Position.Left} className="w-3 h-3 bg-slate-300 dark:bg-slate-600" />
        <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-md ${data.type === 'Contract'
                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                : 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400'
                }`}>
                <FileText className="w-4 h-4" />
            </div>
            <div>
                <div className="font-medium text-slate-900 dark:text-white text-sm">{data.label}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{data.type}</div>
            </div>
        </div>
    </div>
);

const nodeTypes = {
    project: ProjectNode,
    document: DocumentNode,
};

export default function MindmapView({ projects, onSelectDocument }: any) {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    const [menu, setMenu] = React.useState<{ x: number; y: number; sourceId: string } | null>(null);
    const connectingNodeId = React.useRef<string | null>(null);
    const justSetMenu = React.useRef(false);

    // Transform projects data into nodes and edges
    React.useEffect(() => {
        const newNodes: any[] = [];
        const newEdges: any[] = [];
        let yOffset = 0;

        projects.forEach((project: any) => {
            const projectId = `p-${project.id}`;
            const projectHeight = Math.max(project.documents.length * 100, 100);
            const projectY = yOffset + (projectHeight / 2);

            // Project Node (Left)
            newNodes.push({
                id: projectId,
                type: 'project',
                position: { x: 0, y: projectY },
                data: {
                    label: project.name,
                    onDoubleClick: (e: any) => {
                        e.stopPropagation();
                        // Get the position of the node element
                        const rect = e.currentTarget.getBoundingClientRect();
                        justSetMenu.current = true;
                        setMenu({
                            x: rect.right + 10, // Position menu to the right of the node
                            y: rect.top,
                            sourceId: projectId,
                        });
                        setTimeout(() => {
                            justSetMenu.current = false;
                        }, 100);
                    }
                },
            });

            // Document Nodes (Right)
            project.documents.forEach((doc: any, dIndex: number) => {
                const docId = `d-${doc.id}`;
                newNodes.push({
                    id: docId,
                    type: 'document',
                    position: { x: 350, y: yOffset + (dIndex * 100) + 50 },
                    data: {
                        label: doc.title,
                        type: doc.type === 'contract' ? 'Contract' : 'Report',
                        onClick: () => onSelectDocument(doc)
                    },
                });

                newEdges.push({
                    id: `e-${projectId}-${docId}`,
                    source: projectId,
                    target: docId,
                    type: 'smoothstep',
                    animated: true,
                    style: { stroke: '#22c55e' }, // Forest green edge
                });
            });

            yOffset += projectHeight + 50; // Add spacing between projects
        });

        setNodes(newNodes);
        setEdges(newEdges);
    }, [projects, onSelectDocument, setNodes, setEdges]);

    const onConnectStart = React.useCallback((_: any, { nodeId }: any) => {
        connectingNodeId.current = nodeId;
    }, []);

    const onConnectEnd = React.useCallback(
        (event: any) => {
            if (!connectingNodeId.current) return;

            // Check multiple possible class names for the pane
            const classList = event.target?.classList || [];
            const targetIsPane =
                classList.contains('react-flow__pane') ||
                classList.contains('react-flow__renderer') ||
                classList.contains('react-flow__container');

            if (targetIsPane) {
                justSetMenu.current = true;
                // Get position relative to viewport for the fixed menu
                setMenu({
                    x: event.clientX,
                    y: event.clientY,
                    sourceId: connectingNodeId.current,
                });

                // Reset flag after a short delay
                setTimeout(() => {
                    justSetMenu.current = false;
                }, 100);
            }

            connectingNodeId.current = null;
        },
        []
    );

    // Prevent automatic edge creation
    const onConnect = React.useCallback(() => {
        // Do nothing - we handle connection manually
    }, []);

    const onPaneClick = React.useCallback(() => {
        if (!justSetMenu.current) {
            setMenu(null);
        }
    }, []);

    return (
        <>
            <div className="h-full w-full bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden relative">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onConnectStart={onConnectStart}
                    onConnectEnd={onConnectEnd}
                    onPaneClick={onPaneClick}
                    nodeTypes={nodeTypes}
                    connectionMode={ConnectionMode.Loose}
                    fitView
                    attributionPosition="bottom-right"
                >
                    <Background color="#cbd5e1" gap={16} className="dark:bg-slate-950" />
                    <Controls className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white" />
                    <MiniMap
                        nodeColor="#e2e8f0"
                        maskColor="rgba(241, 245, 249, 0.7)"
                        className="dark:bg-slate-900 dark:border-slate-800"
                    />
                </ReactFlow>
            </div>

            {menu && (
                <div
                    className="fixed z-[9999] bg-white dark:bg-slate-900 border-2 border-forest-500 shadow-2xl rounded-lg py-2 min-w-[180px]"
                    style={{ top: menu.y, left: menu.x }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 mb-1">
                        Create New...
                    </div>
                    <button
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-forest-900/20 hover:text-forest-600 dark:hover:text-forest-400 flex items-center gap-2"
                        onClick={() => {
                            onSelectDocument({ type: 'create-contract', projectId: menu.sourceId.replace('p-', '') });
                            setMenu(null);
                        }}
                    >
                        <FileText className="w-4 h-4" /> Contract
                    </button>
                    <button
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-forest-900/20 hover:text-forest-600 dark:hover:text-forest-400 flex items-center gap-2"
                        onClick={() => {
                            onSelectDocument({ type: 'create-report', projectId: menu.sourceId.replace('p-', '') });
                            setMenu(null);
                        }}
                    >
                        <FileText className="w-4 h-4" /> Report
                    </button>
                    <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
                    <button
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-forest-900/20 hover:text-forest-600 dark:hover:text-forest-400 flex items-center gap-2"
                        onClick={() => {
                            onSelectDocument({ type: 'create-project' });
                            setMenu(null);
                        }}
                    >
                        <Folder className="w-4 h-4" /> New Project
                    </button>
                </div>
            )}
        </>
    );
}
