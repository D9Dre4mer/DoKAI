import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DocumentCreator from './components/DocumentCreator';
import Generator from './components/Generator';
import Editor from './components/Editor';
import MindmapView from './components/MindmapView';
import { Button } from './components/ui/Button';
import { Modal } from './components/ui/Modal';
import { Input } from './components/ui/Input';

// Mock Data
const initialProjects = [
    {
        id: 1,
        name: 'House Lease 2024',
        documents: [
            { id: 101, title: 'Lease Agreement', type: 'contract', content: 'Sample Lease Content...', createdAt: '2024-11-15' },
            { id: 102, title: 'Condition Report', type: 'report', content: 'Sample Report Content...', createdAt: '2024-11-16' },
        ]
    },
    {
        id: 2,
        name: 'Startup Incorporation',
        documents: [
            { id: 201, title: 'Co-founder Agreement', type: 'contract', content: 'Sample Agreement...', createdAt: '2024-10-01' },
        ]
    }
];

function App() {
    const [view, setView] = useState('mindmap'); // mindmap, creator, generator, editor
    const [projects, setProjects] = useState<any[]>(initialProjects);
    const [currentProject, setCurrentProject] = useState<any>(null);
    const [currentDocument, setCurrentDocument] = useState<any>(null);
    const [generationRequest, setGenerationRequest] = useState<any>(null);
    const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');
    const [theme, setTheme] = useState('light');

    // Theme Management
    React.useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    // Navigation Handlers
    const handleCreateProject = () => {
        if (newProjectName.trim()) {
            const newProject = {
                id: Date.now(),
                name: newProjectName,
                documents: []
            };
            setProjects([...projects, newProject]);
            setNewProjectName('');
            setIsCreateProjectOpen(false);
            setCurrentProject(newProject);
        }
    };

    const handleSelectProject = (project: any) => {
        setCurrentProject(project);
        setView('mindmap');
    };

    const [creatorType, setCreatorType] = useState<string | null>(null);

    const handleSelectDocument = (doc: any) => {
        // Handle special actions from Mindmap context menu
        if (doc.type === 'create-contract' || doc.type === 'create-report') {
            const projectId = parseInt(doc.projectId);
            const project = projects.find(p => p.id === projectId);
            if (project) {
                setCurrentProject(project);
                setCreatorType(doc.type === 'create-contract' ? 'contract' : 'report');
                setView('creator');
            }
            return;
        }
        if (doc.type === 'create-project') {
            setIsCreateProjectOpen(true);
            return;
        }

        // Find project for this doc if not set
        if (!currentProject) {
            const project = projects.find(p => p.documents.find((d: any) => d.id === doc.id));
            setCurrentProject(project);
        }
        setCurrentDocument(doc);
        setView('editor');
    };

    const handleCreateDocument = () => {
        setCreatorType(null); // Reset for manual creation
        setView('creator');
    };

    const handleGenerate = (request: any) => {
        setGenerationRequest(request);
        setView('generator');
    };

    const handleGenerationComplete = (content: string) => {
        const newDoc = {
            id: Date.now(),
            title: generationRequest.title,
            type: generationRequest.type,
            content: content,
            createdAt: new Date().toISOString()
        };

        // Add to current project
        const updatedProjects = projects.map(p => {
            if (p.id === currentProject.id) {
                return { ...p, documents: [...p.documents, newDoc] };
            }
            return p;
        });

        setProjects(updatedProjects);
        setCurrentProject(updatedProjects.find(p => p.id === currentProject.id));
        setCurrentDocument(newDoc);
        setView('editor');
    };

    const handleSaveDocument = (updatedDoc: any) => {
        const updatedProjects = projects.map(p => {
            if (p.id === currentProject.id) {
                const updatedDocs = p.documents.map((d: any) => d.id === updatedDoc.id ? updatedDoc : d);
                return { ...p, documents: updatedDocs };
            }
            return p;
        });
        setProjects(updatedProjects);
        setCurrentProject(updatedProjects.find(p => p.id === currentProject.id));
        setCurrentDocument(updatedDoc);
    };

    return (
        <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans transition-colors duration-300 overflow-hidden">
            {/* Sidebar */}
            <Sidebar
                projects={projects}
                currentProject={currentProject}
                currentDocument={currentDocument}
                onSelectProject={handleSelectProject}
                onSelectDocument={handleSelectDocument}
                onCreateProject={() => setIsCreateProjectOpen(true)}
                onViewMindmap={() => {
                    setCurrentProject(null);
                    setView('mindmap');
                }}
            />

            {/* Main Content */}
            <div className="flex-1 flex flex-col relative overflow-hidden">
                {/* Theme Toggle (Absolute) */}
                <div className="absolute top-4 right-4 z-50">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 shadow-sm"
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </Button>
                </div>

                {/* Views */}
                {view === 'mindmap' && (
                    <div className="flex-1 h-full relative">
                        <MindmapView
                            projects={currentProject ? [currentProject] : projects}
                            onSelectDocument={handleSelectDocument}
                        />
                    </div>
                )}

                {view === 'creator' && (
                    <div className="flex-1 overflow-auto">
                        <DocumentCreator
                            onGenerate={handleGenerate}
                            onCancel={() => setView('mindmap')}
                            initialType={creatorType}
                        />
                    </div>
                )}

                {view === 'generator' && generationRequest && (
                    <div className="flex-1 overflow-auto">
                        <Generator
                            request={generationRequest}
                            onComplete={handleGenerationComplete}
                        />
                    </div>
                )}

                {view === 'editor' && currentDocument && (
                    <div className="flex-1 h-full">
                        <Editor
                            document={currentDocument}
                            onBack={() => setView('mindmap')}
                            onSave={handleSaveDocument}
                        />
                    </div>
                )}
            </div>

            {/* Create Project Modal */}
            <Modal
                isOpen={isCreateProjectOpen}
                onClose={() => setIsCreateProjectOpen(false)}
                title="Create New Project"
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Project Name</label>
                        <Input
                            placeholder="e.g., House Lease 2024"
                            value={newProjectName}
                            onChange={(e: any) => setNewProjectName(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="ghost" onClick={() => setIsCreateProjectOpen(false)}>Cancel</Button>
                        <Button onClick={handleCreateProject}>Create Project</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}

export default App;
