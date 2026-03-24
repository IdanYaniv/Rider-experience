import { Component, StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

interface RootErrorBoundaryState {
  hasError: boolean
  message: string
}

class RootErrorBoundary extends Component<{ children: ReactNode }, RootErrorBoundaryState> {
  state: RootErrorBoundaryState = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): RootErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unknown runtime error' }
  }

  componentDidCatch(error: Error) {
    // Keep native console trace for debugging in DevTools.
    // eslint-disable-next-line no-console
    console.error('Root render error:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24, color: '#222429', fontFamily: 'Inter, sans-serif' }}>
          <h1 style={{ fontSize: 20, marginBottom: 12 }}>Runtime error</h1>
          <p style={{ fontSize: 14, marginBottom: 8 }}>The app crashed while rendering.</p>
          <pre
            style={{
              background: '#fff',
              border: '1px solid #e8e9eb',
              borderRadius: 8,
              padding: 12,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {this.state.message}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>,
)
