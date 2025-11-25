import { useState } from 'react';
import GuidancePanel from './GuidancePanel';
import './ChatPanel.css';

export default function ChatPanel({
    guidance,
    transcription,
    onGuidanceUpdate,
}: {
    guidance: any;
    transcription: string[];
    onGuidanceUpdate: (g: any) => void;
}) {
    const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
    const [input, setInput] = useState('');

    const sendMessage = () => {
        if (!input.trim()) return;
        const userMsg = { role: 'user' as const, content: input.trim() };
        const newMessages = [...messages, userMsg];
        setMessages(newMessages);
        setInput('');
        // Placeholder: simulate assistant response after short delay
        setTimeout(() => {
            const assistantMsg = { role: 'assistant' as const, content: 'This is a placeholder response.' };
            const updated = [...newMessages, assistantMsg];
            setMessages(updated);
            // Update guidance if needed
            onGuidanceUpdate(assistantMsg.content);
        }, 500);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="chat-panel">
            <GuidancePanel guidance={guidance} transcription={transcription} onGuidanceUpdate={onGuidanceUpdate} />
            <div className="chat-input-wrapper">
                <input
                    type="text"
                    className="chat-input"
                    placeholder="Type a message... (Ctrl+Enter to send)"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button className="send-button" onClick={sendMessage}>
                    Send
                </button>
            </div>
        </div>
    );
}
