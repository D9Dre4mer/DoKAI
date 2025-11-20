import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, BrainCircuit, PenTool, Bot } from 'lucide-react';
import { Card, CardContent } from './ui/Card';

export default function Generator({ request, onComplete }: any) {
    const [status, setStatus] = useState('analyzing'); // analyzing -> drafting -> refining -> complete
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timers: any[] = [];

        timers.push(setTimeout(() => setStatus('drafting'), 2000));
        timers.push(setTimeout(() => setStatus('refining'), 4500));
        timers.push(setTimeout(() => setStatus('complete'), 6500));
        timers.push(setTimeout(() => {
            onComplete(generateMockContent(request));
        }, 7500));

        // Progress simulation
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) return 100;
                return prev + 1.5;
            });
        }, 100);

        return () => {
            timers.forEach(clearTimeout);
            clearInterval(interval);
        };
    }, [request, onComplete]);

    const steps: any[] = [
        { id: 'analyzing', label: 'Analyzing requirements...', icon: BrainCircuit },
        { id: 'drafting', label: 'Drafting clauses...', icon: PenTool },
        { id: 'refining', label: 'Refining language...', icon: Sparkles },
        { id: 'complete', label: 'Finalizing document...', icon: CheckCircle2 },
    ];

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-slate-50 dark:bg-slate-950">
            <Card className="w-full max-w-md border-slate-200 dark:border-slate-800">
                <CardContent className="p-8 text-center">
                    <div className="mb-8 relative">
                        <div className="w-20 h-20 bg-forest-50 dark:bg-forest-900/20 rounded-full flex items-center justify-center mx-auto animate-pulse">
                            <Bot className="w-10 h-10 text-forest-600 dark:text-forest-400" />
                        </div>
                        {status === 'complete' && (
                            <div className="absolute bottom-0 right-1/2 translate-x-10 translate-y-2 bg-green-500 text-white rounded-full p-1">
                                <CheckCircle2 className="w-4 h-4" />
                            </div>
                        )}
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                        {status === 'complete' ? 'Document Ready!' : 'AI is working...'}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                        Creating your {request.type === 'contract' ? 'contract' : 'report'}: "{request.title}"
                    </p>

                    <div className="space-y-4 text-left">
                        {steps.map((step, index) => {
                            const isActive = step.id === status;
                            const isCompleted = steps.findIndex(s => s.id === status) > index;
                            const isPending = steps.findIndex(s => s.id === status) < index;

                            return (
                                <div
                                    key={step.id}
                                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-forest-50 dark:bg-forest-900/20 border border-forest-100 dark:border-forest-900' : ''
                                        }`}
                                >
                                    <div className={`
                                        w-8 h-8 rounded-full flex items-center justify-center
                                        ${isActive ? 'bg-forest-100 dark:bg-forest-900/40 text-forest-600 dark:text-forest-400' : ''}
                                        ${isCompleted ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400' : ''}
                                        ${isPending ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500' : ''}
                                    `}>
                                        {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <step.icon className="w-4 h-4" />}
                                    </div>
                                    <span className={`text-sm font-medium ${isActive ? 'text-forest-700 dark:text-forest-300' :
                                            isCompleted ? 'text-slate-900 dark:text-slate-300' : 'text-slate-400 dark:text-slate-500'
                                        }`}>
                                        {step.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-forest-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.1 }}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

function generateMockContent(request: any) {
    const date = new Date().toLocaleDateString();

    if (request.type === 'contract') {
        return `CONTRACT AGREEMENT

TITLE: ${request.title}
DATE: ${date}

1. PARTIES
This agreement is made between Party A (The Provider) and Party B (The Client).

2. SCOPE OF WORK
Based on the requirements provided:
"${request.requirements}"

The Provider agrees to deliver the services/goods as described above in a timely and professional manner.

3. TERMS AND CONDITIONS
- Confidentiality: Both parties agree to keep all shared information confidential.
- Payment: Payment terms shall be agreed upon separately.
- Termination: Either party may terminate this agreement with 30 days written notice.

4. GOVERNING LAW
This agreement shall be governed by the laws of Vietnam.

[Signature Party A]                                [Signature Party B]
_____________________                              _____________________`;
    } else {
        return `PROJECT REPORT

TITLE: ${request.title}
DATE: ${date}
TYPE: ${request.type.toUpperCase()}

1. EXECUTIVE SUMMARY
This report addresses the following requirements:
"${request.requirements}"

2. KEY FINDINGS
- Progress is on track according to the initial schedule.
- Key milestones have been met successfully.
- Resource allocation remains within budget.

3. ANALYSIS
Detailed analysis shows positive trends in all key performance indicators. The team has successfully addressed the core objectives outlined in the requirements.

4. RECOMMENDATIONS
- Continue with the current strategy.
- Monitor external factors that may impact the timeline.
- Schedule a follow-up review in 30 days.

5. CONCLUSION
The project is proceeding as planned with no major blockers identified at this stage.`;
    }
}
