import { useCallback, useEffect, useRef, useState } from 'react';
import { App } from 'antd';

const COPY_FEEDBACK_MS = 1800;

export interface UseCopyFeedback {
    copied: boolean;
    copy: (text: string, successLabel: string) => Promise<void>;
}

const writeClipboardText = async (text: string): Promise<void> => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    if (!ok) {
        throw new Error('Clipboard copy failed');
    }
};

export const useCopyFeedback = (): UseCopyFeedback => {
    const { message } = App.useApp();
    const [copied, setCopied] = useState(false);
    const timerRef = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    const copy = useCallback(
        async (text: string, successLabel: string) => {
            try {
                await writeClipboardText(text);
                setCopied(true);
                message.success(successLabel);
                window.clearTimeout(timerRef.current);
                timerRef.current = window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
            } catch {
                message.error('Could not copy to clipboard.');
            }
        },
        [message],
    );

    return { copied, copy };
};
