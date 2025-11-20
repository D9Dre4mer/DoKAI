import React from 'react';
import { ArrowLeft, FileText, Plus, FileBarChart, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';

export default function ProjectDetail({ project, onBack, onOpenDocument, onCreateDocument }: any) {
    return (
        <div className="p-8 max-w-5xl mx-auto">
            <Button variant="ghost" onClick={onBack} className="mb-6 pl-0 hover:bg-transparent hover:text-forest-600 dark:hover:text-forest-400">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
            </Button>

            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{project.name}</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Project Documents</p>
                </div>
                <Button onClick={onCreateDocument}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Document
                </Button>
            </div>

            <div className="space-y-4">
                {project.documents.length === 0 ? (
                    <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                        <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileText className="w-6 h-6 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white">No documents yet</h3>
                        <p className="text-slate-500 dark:text-slate-400 mb-4">Create your first contract or report to get started.</p>
                        <Button onClick={onCreateDocument}>Create Document</Button>
                    </div>
                ) : (
                    project.documents.map((doc: any) => (
                        <Card
                            key={doc.id}
                            className="cursor-pointer hover:border-forest-300 dark:hover:border-forest-700 transition-colors group border-slate-200 dark:border-slate-800"
                            onClick={() => onOpenDocument(doc)}
                        >
                            <CardContent className="flex items-center justify-between p-4">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-lg ${doc.type === 'contract'
                                            ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                                            : 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400'
                                        }`}>
                                        {doc.type === 'contract' ? <FileText className="w-5 h-5" /> : <FileBarChart className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900 dark:text-slate-50 group-hover:text-forest-600 dark:group-hover:text-forest-400 transition-colors">
                                            {doc.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Created {new Date(doc.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
