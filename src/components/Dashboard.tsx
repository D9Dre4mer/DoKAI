import React, { useState } from 'react';
import { Plus, Folder, FileText, MoreVertical } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Modal } from './ui/Modal';

export default function Dashboard({ projects, onCreateProject, onSelectProject }: any) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');

    const handleCreate = () => {
        if (newProjectName.trim()) {
            onCreateProject(newProjectName);
            setNewProjectName('');
            setIsModalOpen(false);
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Projects</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your contracts and reports</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Project
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project: any) => (
                    <Card
                        key={project.id}
                        className="hover:shadow-md transition-shadow cursor-pointer group border-slate-200 dark:border-slate-800"
                        onClick={() => onSelectProject(project.id)}
                    >
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <div className="p-2 bg-forest-50 dark:bg-forest-900/20 text-forest-600 dark:text-forest-400 rounded-lg group-hover:bg-forest-100 dark:group-hover:bg-forest-900/40 transition-colors">
                                <Folder className="w-6 h-6" />
                            </div>
                            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                                {project.documents.length} docs
                            </span>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="mb-2 group-hover:text-forest-600 dark:group-hover:text-forest-400 transition-colors">{project.name}</CardTitle>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Last updated {new Date().toLocaleDateString()}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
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
                        <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleCreate}>Create Project</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
