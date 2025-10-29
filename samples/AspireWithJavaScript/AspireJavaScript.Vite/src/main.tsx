import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { setupOTelSDK } from './otel.ts'

console.log(`OTLP Log: ${(window as any).OTEL_EXPORTER_OTLP_ENDPOINT}`)
setupOTelSDK();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
