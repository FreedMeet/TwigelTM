import React, {useEffect} from 'react';
import {X} from 'lucide-react';

interface SlidePanelProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    width?: 'sm' | 'md' | 'lg' | 'xl';
}

const SlidePanel: React.FC<SlidePanelProps> = ({
                                                   isOpen,
                                                   onClose,
                                                   title,
                                                   children,
                                                   width = 'lg'
                                               }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    const getWidthClass = () => {
        switch (width) {
            case 'sm':
                return 'twg-slide-panel-sm';
            case 'md':
                return 'twg-slide-panel-md';
            case 'lg':
                return 'twg-slide-panel-lg';
            case 'xl':
                return 'twg-slide-panel-xl';
            default:
                return 'twg-slide-panel-lg';
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="twg-slide-panel-backdrop"
                onClick={onClose}
            />

            {/* Panel */}
            <div className={`twg-slide-panel ${getWidthClass()}`}>
                {/* Header */}
                <div className="twg-slide-panel-header">
                    <h2 className="twg-slide-panel-title">{title}</h2>
                    <button
                        className="twg-slide-panel-close"
                        onClick={onClose}
                        aria-label="Close panel"
                    >
                        <X size={20}/>
                    </button>
                </div>

                {/* Content */}
                <div className="twg-slide-panel-content">
                    {children}
                </div>
            </div>
        </>
    );
};

export default SlidePanel;