import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from "./App";
import { init } from '@plausible-analytics/tracker'

init({
  domain: "uwuify.spikerko.org",
  endpoint: "https://gateway-2hill6.spikerko.org/api/event",
  outboundLinks: true,
  captureOnLocalhost: false,
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
