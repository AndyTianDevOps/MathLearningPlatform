import type { PropsWithChildren } from 'react'

export function MainContent({ children }: PropsWithChildren) {
  return <main className="main-content">{children}</main>
}
