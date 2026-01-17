'use client';

import Editor from "@monaco-editor/react";

interface CodeEditorProps {
    value: string;
    onChange: (value: string | undefined) => void;
    language?: string;
}

export function CodeEditor({ value, onChange, language = "java" }: CodeEditorProps) {
    return (
        <div className="h-full w-full border border-[#333] rounded-lg overflow-hidden">
            <Editor
                height="100%"
                defaultLanguage={language}
                theme="vs-dark"
                value={value}
                onChange={onChange}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    scrollBeyondLastLine: false,
                    padding: { top: 16 },
                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                }}
            />
        </div>
    );
}
