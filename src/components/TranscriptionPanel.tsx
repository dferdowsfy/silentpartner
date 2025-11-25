import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import './TranscriptionPanel.css';

interface TranscriptionPanelProps {
    transcription: string[];
    onTranscriptionUpdate: (text: string) => void;
}

export default function TranscriptionPanel({
    transcription,
    onTranscriptionUpdate,
}: TranscriptionPanelProps) {
    const [isListening, setIsListening] = useState(false);
    const [useSystemAudio, setUseSystemAudio] = useState(false);
    const [interimTranscript, setInterimTranscript] = useState('');
    const recognitionRef = useRef<any>(null);
    const transcriptEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initialize Web Speech API
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition =
                (window as any).webkitSpeechRecognition ||
                (window as any).SpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event: any) => {
                let interim = '';
                let final = '';

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        final += transcript + ' ';
                    } else {
                        interim += transcript;
                    }
                }

                if (final) {
                    onTranscriptionUpdate(final.trim());
                    setInterimTranscript('');
                } else {
                    setInterimTranscript(interim);
                }
            };

            recognitionRef.current.onerror = (event: any) => {
                console.error('Speech recognition error:', event.error);
                if (event.error === 'no-speech') {
                    // Restart if no speech detected
                    setTimeout(() => {
                        if (isListening) {
                            recognitionRef.current?.start();
                        }
                    }, 1000);
                }
            };

            recognitionRef.current.onend = () => {
                if (isListening) {
                    // Restart if it stops unexpectedly
                    recognitionRef.current?.start();
                }
            };
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    useEffect(() => {
        // Auto-scroll to bottom
        transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [transcription, interimTranscript]);

    const toggleListening = () => {
        if (!recognitionRef.current) {
            alert('Speech recognition is not supported in this browser.');
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
            setInterimTranscript('');
        } else {
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const clearTranscription = () => {
        if (confirm('Clear all transcription?')) {
            onTranscriptionUpdate('');
        }
    };

    return (
        <div className="transcription-panel">
            <div className="panel-header">
                <h2 className="panel-title">Live Transcription</h2>
                <div className="panel-controls">
                    <button
                        className={`control-button ${useSystemAudio ? 'active' : ''}`}
                        onClick={() => setUseSystemAudio(!useSystemAudio)}
                        title={useSystemAudio ? 'Using System Audio' : 'Using Microphone'}
                    >
                        {useSystemAudio ? <Volume2 size={16} /> : <VolumeX size={16} />}
                    </button>
                    <button
                        className={`control-button ${isListening ? 'active recording' : ''}`}
                        onClick={toggleListening}
                        title={isListening ? 'Stop Listening' : 'Start Listening'}
                    >
                        {isListening ? <Mic size={16} /> : <MicOff size={16} />}
                    </button>
                </div>
            </div>

            {isListening && (
                <div className="listening-status">
                    <div className="listening-indicator">
                        <div className="pulse-dot"></div>
                        <span>Listening...</span>
                    </div>
                </div>
            )}

            <div className="transcription-content">
                {transcription.length === 0 && !interimTranscript && !isListening && (
                    <div className="empty-state">
                        <Mic size={48} className="empty-icon" />
                        <p className="empty-text">Click the microphone to start transcribing</p>
                        <p className="empty-subtext">
                            Interview questions will appear here in real-time
                        </p>
                    </div>
                )}

                {isListening && transcription.length === 0 && !interimTranscript && (
                    <div className="empty-state">
                        <Mic size={48} className="empty-icon recording-pulse" />
                        <p className="empty-text">Listening for speech...</p>
                        <p className="empty-subtext">
                            Start speaking and your words will appear here
                        </p>
                    </div>
                )}

                <div className="transcript-list">
                    {transcription.map((text, index) => (
                        <div key={index} className="transcript-item">
                            <span className="transcript-timestamp">
                                {new Date().toLocaleTimeString()}
                            </span>
                            <p className="transcript-text">{text}</p>
                        </div>
                    ))}
                    {interimTranscript && (
                        <div className="transcript-item interim">
                            <span className="transcript-timestamp">...</span>
                            <p className="transcript-text">{interimTranscript}</p>
                        </div>
                    )}
                    <div ref={transcriptEndRef} />
                </div>
            </div>

            {transcription.length > 0 && (
                <div className="panel-footer">
                    <button className="text-button" onClick={clearTranscription}>
                        Clear Transcription
                    </button>
                </div>
            )}
        </div>
    );
}
