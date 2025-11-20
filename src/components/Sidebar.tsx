import React, { useState } from 'react';
import {
    Folder,
    FileText,
    Plus,
    ChevronRight,
    ChevronDown,
    Network,
    Settings,
    Search
} from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

export default function Sidebar({
    projects,
    currentProject,
    currentDocument,
    onSelectProject,
    onSelectDocument,
    onCreateProject,
    onViewMindmap
}: any) {
    const [expandedProjects, setExpandedProjects] = useState<number[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    const toggleProject = (projectId: number, e: React.MouseEvent) => {
        e.stopPropagation();
        setExpandedProjects(prev =>
            prev.includes(projectId)
                ? prev.filter(id => id !== projectId)
                : [...prev, projectId]
        );
    };

    const filteredProjects = projects.filter((p: any) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.documents.some((d: any) => d.title.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-full transition-colors duration-300">
            {/* Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-forest-600 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-lg text-slate-900 dark:text-white">ContractAI</span>
                </div>
                <Button className="w-full justify-start" onClick={onCreateProject}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Project
                </Button>
            </div>

            {/* Search */}
            <div className="p-2">
                <div className="relative">
                    <Search className="absolute left-2 top-2.5 w-4 h-4 text-slate-400" />
                    <Input
                        placeholder="Search..."
                        className="pl-8 h-9 text-sm bg-slate-50 dark:bg-slate-800 border-transparent focus:bg-white dark:focus:bg-slate-900"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-2">
                <div className="px-2 mb-2">
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-slate-600 dark:text-slate-400 hover:text-forest-600 dark:hover:text-forest-400"
                        onClick={onViewMindmap}
                    >
                        <Network className="w-4 h-4 mr-2" />
                        Mindmap Overview
                    </Button>
                </div>

                <div className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Projects
                </div>

                <div className="space-y-0.5 px-2">
                    {filteredProjects.map((project: any) => (
                        <div key={project.id}>
                            <div
                                className={`flex items-center gap-1 p-2 rounded-lg cursor-pointer transition-colors ${currentProject?.id === project.id
                                        ? 'bg-forest-50 dark:bg-forest-900/20 text-forest-700 dark:text-forest-300'
                                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                                    }`}
                                onClick={() => onSelectProject(project)}
                            >
                                <button
                                    className="p-0.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"
                                    onClick={(e) => toggleProject(project.id, e)}
                                >
                                    {expandedProjects.includes(project.id)
                                        ? <ChevronDown className="w-3 h-3" />
                                        : <ChevronRight className="w-3 h-3" />
                                    }
                                </button>
                                <Folder className="w-4 h-4 text-forest-500" />
                                <span className="text-sm font-medium truncate flex-1">{project.name}</span>
                            </div>

                            {expandedProjects.includes(project.id) && (
                                <div className="ml-6 mt-0.5 space-y-0.5 border-l border-slate-200 dark:border-slate-800 pl-2">
                                    {project.documents.map((doc: any) => (
                                        <div
                                            key={doc.id}
                                            className={`flex items-center gap-2 p-1.5 rounded-md cursor-pointer text-sm transition-colors ${currentDocument?.id === doc.id
                                                    ? 'bg-slate-100 dark:bg-slate-800 text-forest-600 dark:text-forest-400 font-medium'
                                                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                                                }`}
                                            onClick={() => onSelectDocument(doc)}
                                        >
                                            <FileText className="w-3.5 h-3.5" />
                                            <span className="truncate">{doc.title}</span>
                                        </div>
                                    ))}
                                    {project.documents.length === 0 && (
                                        <div className="text-xs text-slate-400 italic px-2 py-1">No documents</div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                <Button variant="ghost" className="w-full justify-start text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                </Button>
            </div>
        </div>
    );
}
