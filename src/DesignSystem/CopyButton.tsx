import { Button } from 'antd';
import type { ButtonProps } from 'antd';
import { CheckOutlined, CopyOutlined } from '@ant-design/icons';
import { useCopyFeedback } from './useCopyFeedback';

export interface CopyButtonProps extends Omit<ButtonProps, 'icon' | 'onClick' | 'children'> {
    text: string | (() => string);
    feedback: string;
    label: string;
    copiedLabel?: string;
}

export const CopyButton = ({
    text,
    feedback,
    label,
    copiedLabel = 'Copied',
    ...buttonProps
}: CopyButtonProps) => {
    const { copied, copy } = useCopyFeedback();

    return (
        <Button
            {...buttonProps}
            icon={copied ? <CheckOutlined /> : <CopyOutlined />}
            onClick={() => copy(typeof text === 'function' ? text() : text, feedback)}
        >
            {copied ? copiedLabel : label}
        </Button>
    );
};
