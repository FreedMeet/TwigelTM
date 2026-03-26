import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useAsideStore } from 'src/stores/asideStore';
import { useUiStore } from 'src/stores/uiStore';

const SlidePanel: React.FC = () => {
    const { stack, isDeep, popAside, closeAside } = useAsideStore();
    const viewMode = useUiStore(s => s.viewMode)
    const isOpen = stack.length > 0;
    const current = stack[stack.length - 1];

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'unset';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                isDeep ? popAside() : closeAside();
            }
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, isDeep, popAside, closeAside]);

    if (!isOpen || !current || viewMode !== "grid") return null;

    return (
        <>
            <div
                className="twg-slide-panel-backdrop"
                onClick={closeAside}
            />
            <div className={`twg-slide-panel${isDeep ? ' twg-slide-panel--deep' : ''}`}>
                <div className="twg-slide-panel-header">
                    <div className="twg-slide-back-block">
                        {isDeep && (
                            <button
                                className="twg-aside-panel-back"
                                onClick={popAside}
                                aria-label="Go back"
                            >
                                <span className="twg-aside-back-arrow">←</span>
                                <span className="twg-aside-back-label">{stack[stack.length - 2].title}</span>
                            </button>
                        )}
                        <h2 className="twg-slide-panel-title">{current.title}</h2>
                    </div>
                    <button
                        className="twg-slide-panel-close"
                        onClick={closeAside}
                        aria-label="Close panel"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="twg-slide-panel-content">

                    {current.content}
                </div>
            </div>
        </>
    );
};

export default SlidePanel;
