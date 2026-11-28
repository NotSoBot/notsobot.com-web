import type { ReactNode } from 'react';


// `state` is the page's `data-state`, the screen it's on (docs/ui-state.md), for tests and agents reading the page
export function FullPageMessage({ title, description, state, children }: {
  title?: ReactNode,
  description?: ReactNode,
  state?: string,
  children?: ReactNode,
}) {
  return (
    <div data-state={state} className='container-page flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center'>
      {title ? <h1 className='text-2xl font-semibold tracking-tight sm:text-3xl'>{title}</h1> : null}
      {description ? <p className='max-w-md text-muted'>{description}</p> : null}
      {children}
    </div>
  );
}
