/// <reference types="vite/client" />

interface ElectronAPI {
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
        electronAPI?: ElectronAPI;
    }

    interface SpeechRecognition extends EventTarget {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        start(): void;
        stop(): void;
        abort(): void;
        onerror: ((this: SpeechRecognition, ev: Event) => any) | null;
        onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => any) | null;
        onend: ((this: SpeechRecognition, ev: Event) => any) | null;
    }

    interface SpeechRecognitionEvent extends Event {
        resultIndex: number;
        results: SpeechRecognitionResultList;
    }

    interface SpeechRecognitionResultList {
        length: number;
        item(index: number): SpeechRecognitionResult;
        [index: number]: SpeechRecognitionResult;
    }

    interface SpeechRecognitionResult {
        isFinal: boolean;
        length: number;
        item(index: number): SpeechRecognitionAlternative;
        [index: number]: SpeechRecognitionAlternative;
    }

    interface SpeechRecognitionAlternative {
        transcript: string;
        confidence: number;
    }

    var SpeechRecognition: {
        prototype: SpeechRecognition;
        new(): SpeechRecognition;
    };

    var webkitSpeechRecognition: {
        prototype: SpeechRecognition;
        new(): SpeechRecognition;
    };

    interface Window {
        SpeechRecognition: typeof SpeechRecognition;
        webkitSpeechRecognition: typeof webkitSpeechRecognition;
    }
}

export { };
