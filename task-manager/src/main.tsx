import './styles/global.css';
import './index.css';
import './styles/index.css'
import './styles/custom.css';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from "./App.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
)
