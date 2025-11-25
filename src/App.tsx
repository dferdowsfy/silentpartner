import { useState, useEffect } from 'react';
import './App.css';
import TranscriptionPanel from './components/TranscriptionPanel';
import ChatPanel from './components/ChatPanel';
import KnowledgeBasePanel from './components/KnowledgeBasePanel';
import SettingsModal from './components/SettingsModal';
import { Settings, Pin, PinOff, FolderOpen, X, FilePlus } from 'lucide-react';

function App() {
  const [isAlwaysOnTop, setIsAlwaysOnTop] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showProject, setShowProject] = useState(false);
  const [showKnowledgeBase, setShowKnowledgeBase] = useState(false);
  const [apiKeyConfigured, setApiKeyConfigured] = useState(false);
  const [transcription, setTranscription] = useState<string[]>([]);
  const [currentGuidance, setCurrentGuidance] = useState<any>(null);

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    if (window.electronAPI) {
      const result = await window.electronAPI.loadApiKey();
      setApiKeyConfigured(result.success && !!result.apiKey);
    }
  };

  const toggleAlwaysOnTop = async () => {
    if (window.electronAPI) {
      const newState = await window.electronAPI.toggleAlwaysOnTop();
      setIsAlwaysOnTop(newState);
    }
  };

  const handleTranscriptionUpdate = (text: string) => {
    setTranscription(prev => [...prev, text]);
  };

  const handleGuidanceUpdate = (guidance: any) => {
    setCurrentGuidance(guidance);
  };

  return (
    <div className="app">
      {/* Title Bar */}
      <div className="title-bar">
        <div className="title-bar-left">
          <h1 className="app-title">Silent Partner</h1>
          {!apiKeyConfigured && (
            <span className="status-badge warning">API Key Required</span>
          )}
        </div>
        <div className="title-bar-right">
          <button
            className="icon-button"
            onClick={toggleAlwaysOnTop}
            title={isAlwaysOnTop ? 'Disable Always on Top' : 'Enable Always on Top'}
          >
            {isAlwaysOnTop ? <Pin size={16} /> : <PinOff size={16} />}
          </button>
          {/* Project Button */}
          <button
            className="icon-button"
            onClick={() => setShowProject(true)}
            title="Project"
          >
            <FilePlus size={16} />
          </button>
          {/* Knowledge Base Button */}
          <button
            className="icon-button"
            onClick={() => setShowKnowledgeBase(true)}
            title="Knowledge Base"
          >
            <FolderOpen size={16} />
          </button>
          {showProject && (
            <div className="modal-overlay" onClick={() => setShowProject(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h2 className="modal-title">Project</h2>
                  <button className="close-button" onClick={() => setShowProject(false)}>
                    <X size={20} />
                  </button>
                </div>
                <div className="modal-body">
                  {/* Placeholder for project management UI */}
                  <p>Project features coming soon.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Left Panel - Live Transcription */}
        <div className="panel panel-left">
          <TranscriptionPanel
            transcription={transcription}
            onTranscriptionUpdate={handleTranscriptionUpdate}
          />
        </div>

        {/* Center Panel - Chat (AI Guidance + user input) */}
        <div className="panel panel-center">
          <ChatPanel
            guidance={currentGuidance}
            transcription={transcription}
            onGuidanceUpdate={handleGuidanceUpdate}
          />
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          onClose={() => {
            setShowSettings(false);
            checkApiKey();
          }}
        />
      )}

      {/* Knowledge Base Modal */}
      {showKnowledgeBase && (
        <div className="modal-overlay" onClick={() => setShowKnowledgeBase(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Knowledge Base</h2>
              <button className="close-button" onClick={() => setShowKnowledgeBase(false)}>
                <X size={20} />
              </button>
            </div>
            <KnowledgeBasePanel />
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Hint */}
      <div className="shortcuts-hint">
        <span className="shortcut">
          <kbd>Ctrl</kbd>+<kbd>K</kbd> Search
        </span>
        <span className="shortcut">
          <kbd>Ctrl</kbd>+<kbd>H</kbd> Toggle Window
        </span>
        <span className="shortcut">
          <kbd>Ctrl</kbd>+<kbd>C</kbd> Copy Guidance
        </span>
      </div>
    </div>
  );
}

export default App;
