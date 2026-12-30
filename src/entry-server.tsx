import { StrictMode } from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { App } from './App';
import { Freelance } from './freelance/Freelance';

export const render = () => renderToString(<StrictMode><App /></StrictMode>);

// This page has no React in the browser, only finished HTML.
export const renderFreelance = () => renderToStaticMarkup(<Freelance />);
