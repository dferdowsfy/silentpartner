// Service to manage app settings
export interface AppSettings {
    apiKey: string;
    embeddingModel: string;
    chatModel: string;
    autoDetectPauses: boolean;
    enableInterimResults: boolean;
}

export const defaultSettings: AppSettings = {
    apiKey: '',
    embeddingModel: 'text-embedding-3-small',
    chatModel: 'gpt-4o',
    autoDetectPauses: true,
    enableInterimResults: true,
};

export async function loadSettings(): Promise<AppSettings> {
    if (!window.electronAPI) {
        return defaultSettings;
    }

    try {
        const result = await window.electronAPI.loadApiKey();
        if (result.success && result.apiKey) {
            try {
                const settings: AppSettings = JSON.parse(result.apiKey);
                return {
                    ...defaultSettings,
                    ...settings,
                };
            } catch {
                // Old format - just API key
                return {
                    ...defaultSettings,
                    apiKey: result.apiKey,
                };
            }
        }
    } catch (error) {
        console.error('Error loading settings:', error);
    }

    return defaultSettings;
}

export async function saveSettings(settings: AppSettings): Promise<boolean> {
    if (!window.electronAPI) {
        console.warn('Electron API not available');
        return false;
    }

    try {
        const result = await window.electronAPI.saveApiKey(JSON.stringify(settings));
        return result.success;
    } catch (error) {
        console.error('Error saving settings:', error);
        return false;
    }
}

export function getApiKey(settings: AppSettings): string {
    return settings.apiKey;
}

export function getChatModel(settings: AppSettings): string {
    return settings.chatModel || 'gpt-4o';
}

export function getEmbeddingModel(settings: AppSettings): string {
    return settings.embeddingModel || 'text-embedding-3-small';
}
