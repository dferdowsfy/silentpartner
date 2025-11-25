# Silent Partner - Implementation Plan

## Phase 2: RAG System Implementation

### 2.1 Document Processing Pipeline

**Files to create:**
- `src/services/documentProcessor.ts`
- `src/services/textExtractor.ts`
- `src/services/chunker.ts`

**Tasks:**
1. Implement PDF text extraction using pdf-parse
2. Implement Word document extraction using mammoth
3. Create text chunking algorithm (500-1000 tokens per chunk)
4. Add metadata extraction (filename, date, tags)
5. Handle various document formats gracefully

**Key Functions:**
```typescript
async function extractText(filePath: string, fileType: string): Promise<string>
async function chunkDocument(text: string, metadata: DocumentMetadata): Promise<Chunk[]>
```

### 2.2 Vector Database Integration

**Files to create:**
- `src/services/vectorStore.ts`
- `src/services/embeddings.ts`

**Tasks:**
1. Initialize ChromaDB collection
2. Implement embedding generation using OpenAI API
3. Create batch processing for multiple documents
4. Add document indexing functionality
5. Implement semantic search queries

**Key Functions:**
```typescript
async function initializeVectorStore(): Promise<ChromaClient>
async function generateEmbeddings(texts: string[]): Promise<number[][]>
async function addDocuments(chunks: Chunk[]): Promise<void>
async function searchSimilar(query: string, topK: number): Promise<SearchResult[]>
```

### 2.3 AI Guidance Generation

**Files to create:**
- `src/services/aiService.ts`
- `src/prompts/guidancePrompt.ts`

**Tasks:**
1. Create OpenAI client wrapper
2. Implement RAG query pipeline:
   - Embed user question
   - Search vector store
   - Retrieve top K relevant chunks
   - Construct prompt with context
3. Generate structured guidance response
4. Calculate relevance/confidence scores
5. Add error handling and retries

**System Prompt Template:**
```typescript
const GUIDANCE_SYSTEM_PROMPT = `
You are a seasoned executive partner providing real-time guidance during an interview.

Context from knowledge base:
{retrieved_context}

Current question:
{user_question}

Provide guidance in this format:
**Key Points:**
- [Strategic talking point with business value]
- [Supporting point with metrics/examples]
- [Follow-up angle]

**Reference:** [Relevant document/project]
**Follow-up Angle:** [Strategic question or expansion point]
`;
```

### 2.4 Real-Time Processing

**Files to modify:**
- `src/components/GuidancePanel.tsx`
- `src/components/TranscriptionPanel.tsx`

**Tasks:**
1. Implement pause detection (2-3 second silence)
2. Add question detection heuristics
3. Trigger RAG pipeline on question completion
4. Display loading states during processing
5. Show confidence scores
6. Add manual refresh option

### 2.5 Settings & Configuration

**Files to modify:**
- `src/components/SettingsModal.tsx`
- `electron/main.ts`

**Tasks:**
1. Add model selection (GPT-4 Turbo, GPT-3.5)
2. Add embedding model selection
3. Configure chunk size settings
4. Add retrieval parameters (top K, similarity threshold)
5. Implement secure API key storage (use keytar or similar)

## Phase 3: Advanced Features

### 3.1 Post-Interview Analysis

**Features:**
- Review full transcript
- See all generated guidance
- Identify strong/weak responses
- Export as PDF or Markdown

### 3.2 Practice Mode

**Features:**
- AI generates interview questions
- Simulates real interview flow
- Provides feedback on responses
- Tracks improvement over time

### 3.3 Knowledge Base Enhancements

**Features:**
- Tag system for categorization
- Pin documents for specific interviews
- Preview retrieved chunks
- Manual chunk editing
- Duplicate detection

### 3.4 Calendar Integration

**Features:**
- Connect to Google Calendar / Outlook
- Auto-load relevant context based on meeting
- Pre-interview preparation suggestions
- Post-interview follow-up reminders

## Technical Considerations

### Performance Optimization
1. **Lazy Loading**: Load components on demand
2. **Debouncing**: Debounce transcription updates
3. **Caching**: Cache embeddings and search results
4. **Background Processing**: Use Web Workers for heavy tasks
5. **Pagination**: Paginate document lists

### Error Handling
1. **API Failures**: Graceful degradation when OpenAI API fails
2. **Network Issues**: Offline mode with cached data
3. **Invalid Documents**: Skip corrupted files with user notification
4. **Rate Limiting**: Implement exponential backoff

### Testing Strategy
1. **Unit Tests**: Test individual services (Jest)
2. **Integration Tests**: Test RAG pipeline end-to-end
3. **E2E Tests**: Test full user flows (Playwright)
4. **Performance Tests**: Benchmark search and generation speed

### Security Enhancements
1. **API Key Encryption**: Use keytar for secure storage
2. **Data Encryption**: Encrypt sensitive documents at rest
3. **Sandboxing**: Ensure proper Electron security
4. **Update Mechanism**: Implement secure auto-updates

## Development Timeline

### Week 1-2: Document Processing & Vector Store
- Set up ChromaDB
- Implement document extraction
- Create chunking pipeline
- Test with various document types

### Week 3-4: RAG Implementation
- Integrate OpenAI embeddings
- Implement semantic search
- Build guidance generation
- Test accuracy and relevance

### Week 5-6: Real-Time Features
- Add pause detection
- Implement auto-generation
- Polish UI/UX
- Add keyboard shortcuts

### Week 7-8: Testing & Polish
- Comprehensive testing
- Performance optimization
- Bug fixes
- Documentation

## Next Immediate Steps

1. **Install ChromaDB properly**:
   ```bash
   npm install chromadb
   ```

2. **Create service layer structure**:
   ```
   src/services/
   ├── documentProcessor.ts
   ├── vectorStore.ts
   ├── embeddings.ts
   ├── aiService.ts
   └── index.ts
   ```

3. **Implement document processing**:
   - Start with PDF extraction
   - Add text chunking
   - Test with sample documents

4. **Set up ChromaDB**:
   - Initialize client
   - Create collection
   - Test basic CRUD operations

5. **Integrate OpenAI**:
   - Set up API client
   - Test embeddings generation
   - Test chat completions

## Resources

- [ChromaDB Documentation](https://docs.trychroma.com/)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Electron Security](https://www.electronjs.org/docs/latest/tutorial/security)
- [RAG Best Practices](https://www.pinecone.io/learn/retrieval-augmented-generation/)
