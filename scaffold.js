import fs from 'fs';
import path from 'path';

const pages = [
  'LandingPage', 'AboutPage', 'DeveloperPage', 'ContactPage',
  'SettingsPage', 'CalculatorPage', 'GraphPage', 'MatrixPage',
  'HistoryPage', 'NotFoundPage'
];

const layouts = ['MainLayout', 'WorkspaceLayout'];

const pageTemplate = (name) => `import React from 'react';

export default function ${name}() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-display font-medium">{ '${name}' }</h1>
    </div>
  );
}
`;

const mainLayoutTemplate = `import React from 'react';
import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 border-b border-white/10 glass-card">
        <h1 className="text-xl font-display font-medium">Calcora</h1>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="p-4 text-center text-sm text-[var(--text-secondary)]">
        &copy; {new Date().getFullYear()} Calcora
      </footer>
    </div>
  );
}
`;

const workspaceLayoutTemplate = `import React from 'react';
import { Outlet } from 'react-router-dom';

export default function WorkspaceLayout() {
  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="w-64 border-r border-white/10 glass-card">
        <div className="p-4">
          <h2 className="text-lg font-display font-medium">Workspace</h2>
        </div>
      </aside>
      <main className="flex-1 overflow-auto bg-[var(--bg-secondary)]">
        <Outlet />
      </main>
    </div>
  );
}
`;

pages.forEach(page => {
  fs.writeFileSync(path.join(process.cwd(), 'src', 'pages', page + '.tsx'), pageTemplate(page));
});

fs.writeFileSync(path.join(process.cwd(), 'src', 'components', 'layout', 'MainLayout.tsx'), mainLayoutTemplate);
fs.writeFileSync(path.join(process.cwd(), 'src', 'components', 'layout', 'WorkspaceLayout.tsx'), workspaceLayoutTemplate);

console.log('Scaffolding complete.');
