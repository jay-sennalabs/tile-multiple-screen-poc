import React, { useEffect, useRef, useState } from 'react';
import { GoldenLayout, LayoutConfig, ComponentContainer } from 'golden-layout';
import { createPortal } from 'react-dom';
import { ChatWindow } from './ChatWindow';
import { v4 as uuidv4 } from 'uuid';

// We need to import the CSS in the main entry point, but ensuring it's here is good practice contextually
import 'golden-layout/dist/css/goldenlayout-base.css';
import 'golden-layout/dist/css/themes/goldenlayout-dark-theme.css';

interface RenderableComponent {
  id: string;
  element: HTMLElement;
  component: React.ReactNode;
}

export const WorkspaceLayout: React.FC = () => {
  const layoutRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<GoldenLayout | null>(null);
  const [components, setComponents] = useState<RenderableComponent[]>([]);

  useEffect(() => {
    if (!layoutRef.current) return;

    // 1. Define the Layout Config
    const config: LayoutConfig = {
      root: {
        type: 'row',
        content: [
          {
            type: 'component',
            componentType: 'chat-window',
            title: 'General Chat',
            componentState: { title: 'General Chat' }
          },
          {
            type: 'column',
            content: [
              {
                type: 'component',
                componentType: 'chat-window',
                title: 'Dev Team',
                componentState: { title: 'Dev Team' }
              },
              {
                type: 'component',
                componentType: 'chat-window',
                title: 'Random',
                componentState: { title: 'Random' }
              }
            ]
          }
        ]
      },
      header: {
        show: 'top',
        popout: false // Popouts are complex with React Portals, disabling for POC
      }
    };

    // 2. Initialize Golden Layout
    // Note: We pass the container element directly
    const layout = new GoldenLayout(layoutRef.current);
    glRef.current = layout;

    // 3. Register Components
    layout.registerComponentFactoryFunction('chat-window', (container: ComponentContainer, itemConfig: unknown) => {
      const id = uuidv4();

      // Extract state safely
      const config = itemConfig as { componentState?: { title?: string } } | undefined;
      const state = config?.componentState || { title: 'Chat' };

      // Add to our render list
      setComponents(prev => [...prev, {
        id,
        element: container.element,
        component: <ChatWindow title={state.title || 'Chat'} />
      }]);

      // Handle destruction
      container.on('destroy', () => {
        setComponents(prev => prev.filter(c => c.id !== id));
      });
    });

    // 4. Load Layout
    layout.loadLayout(config);

    // 5. Handle Window Resize
    const handleResize = () => {
      if (layoutRef.current) {
        layout.updateSize(layoutRef.current.offsetWidth, layoutRef.current.offsetHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      layout.destroy();
      setComponents([]);
    };
  }, []);

  return (
    <div className="h-screen w-screen bg-slate-950 flex flex-col">
      {/* Header / Toolbar could go here */}
      <div className="h-12 bg-slate-900 border-b border-slate-800 flex items-center px-4">
        <h1 className="text-slate-200 font-bold">Workspace POC</h1>
      </div>

      {/* Layout Container */}
      <div ref={layoutRef} className="flex-1 relative" />

      {/* React Portals for GL Components */}
      {components.map(c => createPortal(
        c.component,
        c.element,
        c.id // Key for React
      ))}
    </div>
  );
};
