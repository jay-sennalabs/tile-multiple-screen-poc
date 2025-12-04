import React, { useRef, useState, useLayoutEffect } from 'react';
import { GoldenLayout, LayoutConfig } from 'golden-layout';
import 'golden-layout/dist/css/goldenlayout-base.css';
import 'golden-layout/dist/css/themes/goldenlayout-light-theme.css';
import { createPortal } from 'react-dom';
import { BoardWindow } from '../windows/BoardWindow';
import { ChatWindow } from '../windows/ChatWindow';
import { DocumentWindow } from '../windows/DocumentWindow';
import { useBoardStore } from '../store/useBoardStore';

const COMPONENT_MAP: Record<string, React.FC<{ projectId?: string; allowedLanes?: string[] }>> = {
  'BoardWindow': BoardWindow,
  'ChatWindow': ChatWindow,
  'DocumentWindow': DocumentWindow,
};

const INITIAL_CONFIG: LayoutConfig = {
  root: {
    type: 'row',
    content: [
      {
        type: 'column',
        width: 60,
        content: [
          {
            type: 'row',
            height: 50,
            content: [
              {
                type: 'component',
                componentType: 'BoardWindow',
                title: 'Project A (Active)',
                componentState: { projectId: 'project-a', allowedLanes: ['todo-a', 'doing-a', 'done-a'] }
              },
              {
                type: 'component',
                componentType: 'BoardWindow',
                title: 'Project A (Backlog)',
                componentState: { projectId: 'project-a', allowedLanes: ['backlog-a', 'review-a'] }
              }
            ]
          },
          {
            type: 'component',
            componentType: 'BoardWindow',
            title: 'Project B Board',
            componentState: { projectId: 'project-b' },
            height: 50
          }
        ]
      },
      {
        type: 'column',
        width: 40,
        content: [
          {
            type: 'component',
            componentType: 'ChatWindow',
            title: 'Team Chat',
            height: 60,
          },
          {
            type: 'component',
            componentType: 'DocumentWindow',
            title: 'Files',
            height: 40,
          }
        ]
      }
    ]
  }
};

export const GoldenLayoutContainer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<GoldenLayout | null>(null);
  const [mountedComponents, setMountedComponents] = useState<{ id: string, component: React.ReactNode, element: HTMLElement }[]>([]);
  const { registerWindow, unregisterWindow } = useBoardStore();

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    // Prevent double init
    if (layoutRef.current) return;

    const layout = new GoldenLayout(containerRef.current);
    layoutRef.current = layout;

    Object.keys(COMPONENT_MAP).forEach(key => {
      layout.registerComponentFactoryFunction(key, (container, itemConfig) => {
        const Component = COMPONENT_MAP[key];
        const id = Math.random().toString(36).substr(2, 9);
        const props = (itemConfig as unknown as { componentState: { projectId?: string; allowedLanes?: string[] } })?.componentState || {};

        container.element.style.height = "100%";
        container.element.style.width = "100%";
        container.element.style.overflow = "hidden";
        container.element.classList.add('gl-component-container');

        // Register window in Zustand
        registerWindow({
          id,
          type: key,
          title: (itemConfig as unknown as { title: string }).title || key
        });

        setMountedComponents(prev => [...prev, {
          id,
          component: <Component {...props} />,
          element: container.element
        }]);

        container.on('destroy', () => {
          setMountedComponents(prev => prev.filter(c => c.id !== id));
          unregisterWindow(id);
        });
      });
    });

    layout.loadLayout(INITIAL_CONFIG);

    const handleResize = () => {
      layout.updateRootSize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      layout.destroy();
      layoutRef.current = null;
    };
  }, [registerWindow, unregisterWindow]);

  return (
    <div className="h-screen w-screen bg-gray-200" ref={containerRef}>
      {mountedComponents.map(mc => createPortal(mc.component, mc.element, mc.id))}
    </div>
  );
};
