import { useState } from 'react';
import {
    Upload,
    Search,
    FileText,
    Trash2,
    Tag,
    Database,
} from 'lucide-react';
import './KnowledgeBasePanel.css';

interface Document {
    id: string;
    name: string;
    type: string;
    size: number;
    uploadedAt: Date;
    tags: string[];
    chunks: number;
}

export default function KnowledgeBasePanel() {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const handleFileUpload = async () => {
        if (!window.electronAPI) {
            alert('File upload is only available in the desktop app');
            return;
        }

        try {
            const filePaths = await window.electronAPI.selectFiles();
            if (filePaths.length === 0) return;

            setIsUploading(true);

            for (const filePath of filePaths) {
                const result = await window.electronAPI.readFile(filePath);
                if (result.success && result.data) {
                    // TODO: Process file and add to vector database
                    // For now, just add to the list
                    const newDoc: Document = {
                        id: Math.random().toString(36).substr(2, 9),
                        name: result.name || 'Unknown',
                        type: result.extension || '',
                        size: result.data.length,
                        uploadedAt: new Date(),
                        tags: [],
                        chunks: Math.ceil(result.data.length / 1000),
                    };
                    setDocuments((prev) => [...prev, newDoc]);
                }
            }
        } catch (error) {
            console.error('Error uploading files:', error);
            alert('Failed to upload files');
        } finally {
            setIsUploading(false);
        }
    };

    const handleDeleteDocument = (id: string) => {
        if (confirm('Delete this document from the knowledge base?')) {
            setDocuments((prev) => prev.filter((doc) => doc.id !== id));
        }
    };

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    const filteredDocuments = documents.filter((doc) =>
        doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="knowledge-base-panel">
            <div className="panel-header">
                <h2 className="panel-title">Knowledge Base</h2>
                <div className="panel-controls">
                    <button
                        className="control-button primary"
                        onClick={handleFileUpload}
                        disabled={isUploading}
                        title="Upload Documents"
                    >
                        <Upload size={16} />
                    </button>
                </div>
            </div>

            <div className="search-section">
                <div className="search-input-wrapper">
                    <Search size={16} className="search-icon" />
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search knowledge base... (Ctrl+K)"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="kb-content">
                {documents.length === 0 && (
                    <div className="empty-state">
                        <Database size={48} className="empty-icon" />
                        <p className="empty-text">No documents uploaded yet</p>
                        <p className="empty-subtext">
                            Upload PDFs, Word docs, or text files to build your knowledge base
                        </p>
                        <button className="primary-button" onClick={handleFileUpload}>
                            <Upload size={16} />
                            Upload Documents
                        </button>
                    </div>
                )}

                {documents.length > 0 && (
                    <>
                        <div className="kb-stats">
                            <div className="stat-item">
                                <span className="stat-value">{documents.length}</span>
                                <span className="stat-label">Documents</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">
                                    {documents.reduce((sum, doc) => sum + doc.chunks, 0)}
                                </span>
                                <span className="stat-label">Chunks</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">
                                    {formatFileSize(
                                        documents.reduce((sum, doc) => sum + doc.size, 0)
                                    )}
                                </span>
                                <span className="stat-label">Total Size</span>
                            </div>
                        </div>

                        <div className="document-list">
                            {filteredDocuments.map((doc) => (
                                <div key={doc.id} className="document-item">
                                    <div className="document-icon">
                                        <FileText size={20} />
                                    </div>
                                    <div className="document-info">
                                        <div className="document-name">{doc.name}</div>
                                        <div className="document-meta">
                                            <span>{formatFileSize(doc.size)}</span>
                                            <span>•</span>
                                            <span>{doc.chunks} chunks</span>
                                            <span>•</span>
                                            <span>{doc.uploadedAt.toLocaleDateString()}</span>
                                        </div>
                                        {doc.tags.length > 0 && (
                                            <div className="document-tags">
                                                {doc.tags.map((tag, index) => (
                                                    <span key={index} className="tag">
                                                        <Tag size={10} />
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <button
                                        className="delete-button"
                                        onClick={() => handleDeleteDocument(doc.id)}
                                        title="Delete Document"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
