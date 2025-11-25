# Silent Partner

A real-time interview guidance system powered by RAG (Retrieval Augmented Generation) and AI. Silent Partner listens to interview questions, searches your knowledge base, and provides strategic talking points in real-time.

## Features

### Phase 1 (Current Implementation) ✅
- **Live Transcription**: Real-time speech-to-text using Web Speech API
- **Three-Panel Interface**: 
  - Left: Live transcription feed
  - Center: AI-generated guidance
  - Right: Knowledge base management
- **Document Upload**: Support for PDFs, Word docs, and text files
- **Dark Mode UI**: Professional, distraction-free interface
- **Always-on-Top**: Keep the window visible during interviews
- **Keyboard Shortcuts**:
  - `Ctrl+K`: Search knowledge base
  - `Ctrl+H`: Toggle always-on-top
  - `Ctrl+C`: Copy current guidance

### Phase 2 (In Progress) 🚧
- **RAG Implementation**: 
  - ChromaDB vector database integration
  - OpenAI embeddings (text-embedding-3-small)
  - Semantic search for relevant context
- **Real-time AI Guidance**:
  - Auto-detect question completion (pause detection)
  - Generate strategic talking points
  - Reference specific projects/documents
  - Confidence scoring

### Phase 3 (Planned) 📋
- **Advanced Features**:
  - Post-interview analysis
  - Export transcripts with guidance
  - Practice mode with AI-generated questions
  - Industry-specific templates
  - Calendar integration

## Tech Stack

- **Desktop Framework**: Electron
- **Frontend**: React + TypeScript
- **Build Tool**: Vite
- **Vector Database**: ChromaDB
- **AI/ML**: 
  - OpenAI GPT-4o (default - latest & fastest)
  - OpenAI GPT-4o Mini (faster & cheaper)
  - OpenAI o1-preview (advanced reasoning)
  - OpenAI o1-mini (fast reasoning)
  - OpenAI GPT-4 Turbo
  - OpenAI text-embedding-3-small (embeddings)
  - OpenAI text-embedding-3-large (higher quality embeddings)
  - Web Speech API (transcription)
- **Document Processing**:
  - pdf-parse (PDF extraction)
  - mammoth (Word document parsing)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SilentPartner
```

2. Install dependencies:
```bash
npm install
```

3. Run in development mode:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

The built application will be in the `release` directory.

### Configuration

1. Launch the app
2. Click the Settings icon (⚙️) in the title bar
3. Enter your OpenAI API key
4. Configure model preferences (optional)
5. Adjust transcription settings (optional)

## Usage

### Building Your Knowledge Base

1. Click the **Upload** button in the Knowledge Base panel
2. Select PDFs, Word docs, or text files containing:
   - Project descriptions
   - Case studies
   - Past proposals
   - Market research
   - Technical documentation
3. Documents are automatically chunked and embedded

### During an Interview

1. Click the **Microphone** icon to start transcription
2. The system will:
   - Transcribe questions in real-time
   - Detect when the interviewer finishes speaking
   - Query your knowledge base for relevant context
   - Generate strategic talking points
3. Review the guidance in the center panel
4. Click **Copy** to copy talking points to clipboard

### Tips for Best Results

- **Upload relevant documents** before the interview
- **Use descriptive filenames** for better organization
- **Test your microphone** before starting
- **Position the window** where you can glance at it naturally
- **Practice** with the practice mode to get comfortable

## Project Structure

```
SilentPartner/
├── electron/           # Electron main process
│   ├── main.ts        # Main process entry
│   └── preload.ts     # Preload script (IPC bridge)
├── src/               # React application
│   ├── components/    # React components
│   │   ├── TranscriptionPanel.tsx
│   │   ├── GuidancePanel.tsx
│   │   ├── KnowledgeBasePanel.tsx
│   │   └── SettingsModal.tsx
│   ├── App.tsx        # Main app component
│   ├── App.css        # App styles
│   ├── index.css      # Global styles
│   └── main.tsx       # React entry point
├── package.json       # Dependencies and scripts
├── vite.config.ts     # Vite configuration
└── tsconfig.json      # TypeScript configuration
```

## Security & Privacy

- **Local Storage**: All data stored locally on your machine
- **Encrypted API Keys**: API keys are encrypted before storage
- **No Cloud Sync**: Transcripts never leave your device
- **Offline Capable**: Works offline after knowledge base is built
- **User Control**: You decide what data to keep or delete

## Development Roadmap

### Phase 1: Foundation ✅
- [x] Electron + React setup
- [x] Three-panel UI
- [x] Web Speech API integration
- [x] Document upload interface
- [x] Settings modal

### Phase 2: RAG System 🚧
- [ ] ChromaDB integration
- [ ] Document chunking pipeline
- [ ] OpenAI embeddings generation
- [ ] Semantic search implementation
- [ ] AI guidance generation
- [ ] Confidence scoring

### Phase 3: Advanced Features 📋
- [ ] Post-interview analysis
- [ ] Export functionality
- [ ] Practice mode
- [ ] Calendar integration
- [ ] Industry templates

### Phase 4: Polish 📋
- [ ] Performance optimization
- [ ] Error handling improvements
- [ ] User onboarding flow
- [ ] Analytics dashboard
- [ ] Auto-updates

## Contributing

This is a personal project, but suggestions and feedback are welcome!

## License

MIT License - See LICENSE file for details

## Acknowledgments

- OpenAI for GPT-4 and embeddings API
- Electron team for the desktop framework
- React team for the UI library
- ChromaDB for vector database

---

**Note**: This application is designed for personal use during interviews. Always ensure you have permission to record or transcribe conversations, and comply with local laws and company policies.
