import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;

// The built page already holds its HTML. The dev server starts from an empty one.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
