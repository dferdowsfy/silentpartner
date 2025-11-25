import { useState, useEffect } from 'react';
import { X, Key, Save, AlertCircle, CheckCircle2 } from 'lucide-react';
import './SettingsModal.css';

interface SettingsModalProps {
    onClose: () => void;
}

interface AppSettings {
    apiKey: string;
    embeddingModel: string;
    chatModel: string;
    autoDetectPauses: boolean;
    enableInterimResults: boolean;
}

export default function SettingsModal({ onClose }: SettingsModalProps) {
    const [apiKey, setApiKey] = useState('');
    const [embeddingModel, setEmbeddingModel] = useState('text-embedding-3-small');
    const [chatModel, setChatModel] = useState('gpt-4o');
    const [autoDetectPauses, setAutoDetectPauses] = useState(true);
    const [enableInterimResults, setEnableInterimResults] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setIsLoading(true);
        try {
            if (window.electronAPI) {
                const result = await window.electronAPI.loadApiKey();
                if (result.success && result.apiKey) {
                    // Parse the stored settings
                    try {
                        const settings: AppSettings = JSON.parse(result.apiKey);
                        if (settings.apiKey) {
                            // Show masked version
                            setApiKey('sk-...' + settings.apiKey.slice(-4));
                        }
                        setEmbeddingModel(settings.embeddingModel || 'text-embedding-3-small');
                        setChatModel(settings.chatModel || 'gpt-4o');
                        setAutoDetectPauses(settings.autoDetectPauses ?? true);
                        setEnableInterimResults(settings.enableInterimResults ?? true);
                    } catch {
                        // Old format - just API key
                        setApiKey('sk-...' + result.apiKey.slice(-4));
                    }
                }
            }
        } catch (error) {
            console.error('Error loading settings:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        if (!apiKey || apiKey.length < 10) {
            setSaveStatus('error');
            setErrorMessage('Please enter a valid API key');
            return;
        }

        // Don't save if it's the masked version
        if (apiKey.startsWith('sk-...')) {
            setSaveStatus('error');
            setErrorMessage('Please enter your full API key to update settings');
            return;
        }

        setIsSaving(true);
        setSaveStatus('idle');
        setErrorMessage('');

        try {
            if (window.electronAPI) {
                const settings: AppSettings = {
                    apiKey,
                    embeddingModel,
                    chatModel,
                    autoDetectPauses,
                    enableInterimResults,
                };

                const result = await window.electronAPI.saveApiKey(JSON.stringify(settings));
                if (result.success) {
                    setSaveStatus('success');
                    setTimeout(() => {
                        onClose();
                    }, 1000);
                } else {
                    setSaveStatus('error');
                    setErrorMessage(result.error || 'Failed to save settings');
                }
            }
        } catch (error) {
            console.error('Error saving settings:', error);
            setSaveStatus('error');
            setErrorMessage('An unexpected error occurred');
        } finally {
            setIsSaving(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            onClose();
        } else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            handleSave();
        }
    };


    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">Settings</h2>
                    <button className="close-button" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body">
                    {isLoading ? (
                        <div className="loading-state">
                            <p>Loading settings...</p>
                        </div>
                    ) : (
                        <>
                            <div className="settings-section">
                                <div className="section-header">
                                    <Key size={18} />
                                    <h3 className="section-title">OpenAI API Key</h3>
                                </div>
                                <p className="section-description">
                                    Your API key is stored locally and encrypted. It's used for embeddings
                                    and chat completions.
                                </p>
                                <div className="input-group">
                                    <input
                                        type="password"
                                        className="text-input"
                                        placeholder="sk-..."
                                        value={apiKey}
                                        onChange={(e) => setApiKey(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        autoFocus
                                    />
                                    {saveStatus === 'error' && errorMessage && (
                                        <div className="input-error">
                                            <AlertCircle size={14} />
                                            <span>{errorMessage}</span>
                                        </div>
                                    )}
                                    {saveStatus === 'success' && (
                                        <div className="input-success">
                                            <CheckCircle2 size={14} />
                                            <span>Settings saved successfully!</span>
                                        </div>
                                    )}
                                </div>
                                <div className="help-text">
                                    Get your API key from{' '}
                                    <a
                                        href="https://platform.openai.com/api-keys"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="link"
                                    >
                                        OpenAI Platform
                                    </a>
                                </div>
                            </div>

                            <div className="settings-section">
                                <h3 className="section-title">Model Settings</h3>
                                <div className="input-group">
                                    <label className="input-label">Embedding Model</label>
                                    <select
                                        className="select-input"
                                        value={embeddingModel}
                                        onChange={(e) => setEmbeddingModel(e.target.value)}
                                    >
                                        <option value="text-embedding-3-small">
                                            text-embedding-3-small (Recommended)
                                        </option>
                                        <option value="text-embedding-3-large">
                                            text-embedding-3-large (Higher quality)
                                        </option>
                                        <option value="text-embedding-ada-002">
                                            text-embedding-ada-002 (Legacy)
                                        </option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Chat Model</label>
                                    <select
                                        className="select-input"
                                        value={chatModel}
                                        onChange={(e) => setChatModel(e.target.value)}
                                    >
                                        <option value="gpt-4o">GPT-4o (Recommended - Latest & Fastest)</option>
                                        <option value="gpt-4o-mini">GPT-4o Mini (Faster & Cheaper)</option>
                                        <option value="o1-preview">o1-preview (Advanced Reasoning)</option>
                                        <option value="o1-mini">o1-mini (Fast Reasoning)</option>
                                        <option value="gpt-4-turbo">GPT-4 Turbo</option>
                                        <option value="gpt-4">GPT-4</option>
                                        <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                                    </select>
                                </div>
                            </div>

                            <div className="settings-section">
                                <h3 className="section-title">Transcription Settings</h3>
                                <div className="input-group">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={autoDetectPauses}
                                            onChange={(e) => setAutoDetectPauses(e.target.checked)}
                                        />
                                        <span>Auto-detect question pauses (2-3 seconds)</span>
                                    </label>
                                </div>
                                <div className="input-group">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={enableInterimResults}
                                            onChange={(e) => setEnableInterimResults(e.target.checked)}
                                        />
                                        <span>Enable interim transcription results</span>
                                    </label>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                <div className="modal-footer">
                    <button className="secondary-button" onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        className={`primary-button ${saveStatus === 'success' ? 'success' : ''}`}
                        onClick={handleSave}
                        disabled={isSaving || isLoading}
                    >
                        {isSaving ? (
                            'Saving...'
                        ) : saveStatus === 'success' ? (
                            <>
                                <CheckCircle2 size={16} />
                                Saved!
                            </>
                        ) : (
                            <>
                                <Save size={16} />
                                Save Settings
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
