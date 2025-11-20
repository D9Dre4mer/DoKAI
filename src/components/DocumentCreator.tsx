import React, { useState } from 'react';
import { FileText, FileBarChart, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';
import { Input } from './ui/Input';

export default function DocumentCreator({ onGenerate, onCancel, initialType }: any) {
    const [step, setStep] = useState(initialType ? 2 : 1);
    const [type, setType] = useState(initialType || ''); // 'contract' or 'report'
    const [title, setTitle] = useState('');
    const [requirements, setRequirements] = useState('');

    // Reset state if initialType changes (optional, but good for re-use)
    React.useEffect(() => {
        if (initialType) {
            setType(initialType);
            setStep(2);
        }
    }, [initialType]);

    const handleTypeSelect = (selectedType: string) => {
        setType(selectedType);
        setStep(2);
    };

    const handleGenerate = () => {
        if (title && requirements) {
            onGenerate({ type, title, requirements });
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-8">
            <div className="mb-8">
                <Button variant="ghost" onClick={onCancel} className="pl-0 hover:bg-transparent hover:text-forest-600 dark:hover:text-forest-400 mb-4">
                    Cancel
                </Button>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                    {step === 1 ? 'What would you like to create?' : 'Tell us more'}
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-2">
                    {step === 1 ? 'Choose the type of document you need.' : 'Provide some details for the AI to generate your document.'}
                </p>
            </div>

            {step === 1 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card
                        className="cursor-pointer hover:border-forest-500 hover:shadow-md transition-all group border-slate-200 dark:border-slate-800"
                        onClick={() => handleTypeSelect('contract')}
                    >
                        <CardContent className="p-8 text-center">
                            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <FileText className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Contract</h3>
                            <p className="text-slate-500 dark:text-slate-400">
                                Legal agreements, leases, NDAs, and employment contracts.
                            </p>
                        </CardContent>
                    </Card>

                    <Card
                        className="cursor-pointer hover:border-forest-500 hover:shadow-md transition-all group border-slate-200 dark:border-slate-800"
                        onClick={() => handleTypeSelect('report')}
                    >
                        <CardContent className="p-8 text-center">
                            <div className="w-16 h-16 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <FileBarChart className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Report</h3>
                            <p className="text-slate-500 dark:text-slate-400">
                                Business reports, summaries, audits, and analysis documents.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            ) : (
                <div className="space-y-6">
                    <Card className="border-slate-200 dark:border-slate-800">
                        <CardContent className="space-y-6 pt-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Document Title</label>
                                <Input
                                    placeholder="e.g., Residential Lease Agreement"
                                    value={title}
                                    onChange={(e: any) => setTitle(e.target.value)}
                                    autoFocus
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                    Requirements & Key Points
                                </label>
                                <textarea
                                    className="w-full min-h-[150px] rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-forest-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-50"
                                    placeholder="Describe what should be included in the document..."
                                    value={requirements}
                                    onChange={(e) => setRequirements(e.target.value)}
                                />
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                                    <Sparkles className="w-3 h-3 inline mr-1 text-forest-500" />
                                    AI will use these details to draft your document.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                        <Button onClick={handleGenerate} disabled={!title || !requirements}>
                            Generate Draft <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
