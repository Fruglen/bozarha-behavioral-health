/* eslint-disable react-refresh/only-export-components -- Server-only prerender entry. */
import { renderToString } from 'react-dom/server';
import { MemoryRouter, useRoutes } from 'react-router-dom';
import { routes } from '../app/routes.jsx';

function RouteTree() {
  return useRoutes(routes);
}

export function renderPage(pathname) {
  return renderToString(<MemoryRouter initialEntries={[pathname]}><RouteTree /></MemoryRouter>);
}
