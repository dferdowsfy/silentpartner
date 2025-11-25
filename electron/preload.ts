import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
    // Window controls
    toggleAlwaysOnTop: () => ipcRenderer.invoke('toggle-always-on-top'),

    // File operations
    selectFiles: () => ipcRenderer.invoke('select-files'),
    readFile: (filePath: string) => ipcRenderer.invoke('read-file', filePath),

    // API key management
    saveApiKey: (key: string) => ipcRenderer.invoke('save-api-key', key),
    loadApiKey: () => ipcRenderer.invoke('load-api-key'),

    // App data
    getAppDataPath: () => ipcRenderer.invoke('get-app-data-path'),
});

// Type definitions for TypeScript
export interface ElectronAPI {
    toggleAlwaysOnTop: () => Promise<boolean>;
    selectFiles: () => Promise<string[]>;
    readFile: (filePath: string) => Promise<{
        success: boolean;
        data?: Buffer;
        path?: string;
        name?: string;
        extension?: string;
        error?: string;
    }>;
    saveApiKey: (key: string) => Promise<{ success: boolean; error?: string }>;
    loadApiKey: () => Promise<{ success: boolean; apiKey: string | null }>;
    getAppDataPath: () => Promise<string>;
}

declare global {
    interface Window {
        electronAPI: ElectronAPI;
    }
}
