import './styles/global.css';
import './index.css';
import './styles/notion.css';

import './styles/custom.css';
import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {App} from "./App.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App/>
    </StrictMode>,
)
