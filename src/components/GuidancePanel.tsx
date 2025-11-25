import { useState, useEffect } from 'react';
import { Sparkles, Copy, CheckCircle, Loader } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import './GuidancePanel.css';

interface GuidancePanelProps {
    guidance: any;
    transcription: string[];
    onGuidanceUpdate: (guidance: any) => void;
}

export default function GuidancePanel({
    guidance,
    transcription,
    onGuidanceUpdate,
}: GuidancePanelProps) {
    const [isGenerating, setIsGenerating] = useState(false);
    const [copied, setCopied] = useState(false);
    const [autoGenerate, setAutoGenerate] = useState(true);
    const [lastProcessedIndex, setLastProcessedIndex] = useState(-1);

    useEffect(() => {
        // Auto-generate guidance when new transcription arrives
        if (
            autoGenerate &&
            transcription.length > 0 &&
            transcription.length - 1 > lastProcessedIndex
        ) {
            const latestTranscript = transcription[transcription.length - 1];
            // Check if it looks like a question (ends with ?)
            if (latestTranscript.trim().endsWith('?')) {
                generateGuidance(latestTranscript);
                setLastProcessedIndex(transcription.length - 1);
            }
        }
    }, [transcription, autoGenerate, lastProcessedIndex]);

    const generateGuidance = async (question: string) => {
        setIsGenerating(true);
        try {
            // TODO: Implement actual RAG + OpenAI integration
            // For now, simulate with a delay
            await new Promise((resolve) => setTimeout(resolve, 1500));

            const mockGuidance = {
                keyPoints: [
                    'Focus on the strategic impact and business value delivered',
                    'Reference specific metrics: 40% increase in user engagement, 25% reduction in churn',
                    'Emphasize cross-functional leadership and stakeholder management',
                ],
                reference: 'Project Alpha - Q3 2023 Product Launch',
                followUp:
                    'Ask about their current challenges with user retention to demonstrate proactive thinking',
                relevanceScore: 0.87,
                question: question,
            };

            onGuidanceUpdate(mockGuidance);
        } catch (error) {
            console.error('Error generating guidance:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    const copyToClipboard = async () => {
        if (!guidance) return;

        const text = `
**Key Points:**
${guidance.keyPoints.map((point: string) => `- ${point}`).join('\n')}

**Reference:** ${guidance.reference}

**Follow-up Angle:** ${guidance.followUp}
    `.trim();

        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
        }
    };

    const manualGenerate = () => {
        if (transcription.length > 0) {
            const latest = transcription[transcription.length - 1];
            generateGuidance(latest);
        }
    };

    return (
        <div className="guidance-panel">
            <div className="panel-header">
                <div className="header-left">
                    <h2 className="panel-title">AI Guidance</h2>
                    {guidance && (
                        <div className="confidence-indicator">
                            <div className="confidence-bar">
                                <div
                                    className="confidence-fill"
                                    style={{ width: `${(guidance.relevanceScore || 0) * 100}%` }}
                                />
                            </div>
                            <span className="confidence-text">
                                {Math.round((guidance.relevanceScore || 0) * 100)}% relevant
                            </span>
                        </div>
                    )}
                </div>
                <div className="panel-controls">
                    <label className="toggle-label">
                        <input
                            type="checkbox"
                            checked={autoGenerate}
                            onChange={(e) => setAutoGenerate(e.target.checked)}
                        />
                        <span>Auto</span>
                    </label>
                    {guidance && (
                        <button
                            className="control-button"
                            onClick={copyToClipboard}
                            title="Copy to Clipboard"
                        >
                            {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
                        </button>
                    )}
                </div>
            </div>

            <div className="guidance-content">
                {isGenerating && (
                    <div className="generating-state">
                        <Loader size={32} className="spinner" />
                        <p className="generating-text">Analyzing question...</p>
                    </div>
                )}

                {!isGenerating && !guidance && (
                    <div className="empty-state">
                        <Sparkles size={48} className="empty-icon" />
                        <p className="empty-text">Waiting for interview questions</p>
                        <p className="empty-subtext">
                            AI guidance will appear here automatically when questions are detected
                        </p>
                        {transcription.length > 0 && (
                            <button className="primary-button" onClick={manualGenerate}>
                                Generate Guidance Now
                            </button>
                        )}
                    </div>
                )}

                {!isGenerating && guidance && (
                    <div className="guidance-display">
                        <div className="guidance-section">
                            <h3 className="section-title">Question</h3>
                            <p className="question-text">{guidance.question}</p>
                        </div>

                        <div className="guidance-section">
                            <h3 className="section-title">Key Points</h3>
                            <ul className="key-points-list">
                                {guidance.keyPoints.map((point: string, index: number) => (
                                    <li key={index} className="key-point-item">
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {guidance.reference && (
                            <div className="guidance-section">
                                <h3 className="section-title">Reference</h3>
                                <div className="reference-box">
                                    <span className="reference-icon">📁</span>
                                    <span className="reference-text">{guidance.reference}</span>
                                </div>
                            </div>
                        )}

                        {guidance.followUp && (
                            <div className="guidance-section">
                                <h3 className="section-title">Follow-up Angle</h3>
                                <p className="followup-text">{guidance.followUp}</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
