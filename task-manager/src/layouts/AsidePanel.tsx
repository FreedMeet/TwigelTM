import { type FC } from 'react';
import { useAsideStore } from 'src/stores/asideStore';


const AsidePanel: FC = () => {
    const { stack, popAside } = useAsideStore();

    if (stack.length === 0) return null;

    const current = stack[stack.length - 1];
    const canGoBack = stack.length > 1;

    return (
        <aside className="twg-aside-panel">
            <div className="twg-aside-panel-header">
                {canGoBack && (
                    <button
                        className="twg-aside-panel-back"
                        onClick={popAside}
                    >
                        <span className="twg-aside-back-arrow">←</span>
                        <span className="twg-aside-back-label">{stack[stack.length - 2].title}</span>
                    </button>
                )}
                <h2 className="twg-aside-panel-title">{current.title}</h2>
            </div>
            <div className="twg-aside-panel-content">
                {current.content}
            </div>
        </aside>
    );
};

export default AsidePanel
