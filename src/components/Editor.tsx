import React, { useState } from 'react';
import { ArrowLeft, Save, Download, Copy, Check, Share2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

export default function Editor({ document, onBack, onSave }: any) {
    const [content, setContent] = useState(document.content);
    const [isSaving, setIsSaving] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleSave = () => {
        setIsSaving(true);
        // Simulate save
        setTimeout(() => {
            onSave({ ...document, content });
            setIsSaving(false);
        }, 1000);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
            <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={onBack} className="pl-0 hover:bg-transparent hover:text-forest-600 dark:hover:text-forest-400">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                    </Button>
                    <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />
                    <div>
                        <h1 className="text-lg font-semibold text-slate-900 dark:text-white">{document.title}</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Last edited just now</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="secondary" onClick={handleCopy} className="dark:text-slate-300 dark:hover:text-white">
                        {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                        {copied ? 'Copied' : 'Copy Text'}
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                        <Download className="w-4 h-4" />
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving ? (
                            <>
                                <Save className="w-4 h-4 mr-2 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="w-4 h-4 mr-2" />
                                Save Changes
                            </>
                        )}
                    </Button>
                </div>
            </div>

            <div className="flex-1 overflow-auto p-8">
                <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 rounded-xl min-h-[800px] p-12">
                    <textarea
                        className="w-full h-full min-h-[700px] resize-none focus:outline-none text-slate-800 dark:text-slate-200 leading-relaxed font-serif text-lg bg-transparent placeholder:text-slate-300 dark:placeholder:text-slate-600"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Start typing your document..."
                        spellCheck={false}
                    />
                </div>
            </div>
        </div>
    );
}
