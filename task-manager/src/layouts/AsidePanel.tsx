import {type FC, type ReactNode} from 'react';

interface AsidePanelProps {
    title: string;
    children: ReactNode;
}

const AsidePanel: FC<AsidePanelProps> = ({title, children}) => {
    return (
        <aside className="twg-aside-panel">
            <div className="twg-aside-panel-header">
                <h2 className="twg-aside-panel-title">{title}</h2>
            </div>
            <div className="twg-aside-panel-content">
                {children}
            </div>
        </aside>
    );
};

export default AsidePanel;