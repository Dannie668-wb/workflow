import i18next from 'i18next'
import resourcesToBackend from 'i18next-resources-to-backend'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { initReactI18next } from 'react-i18next'
import App from './App'
import './index.css'

const initOptions = {
  lng: 'en-US',
  fallbackLng: 'en-US',
  load: 'currentOnly' as const,
  keySeparator: false,
  interpolation: { escapeValue: false },
  ns: [
    'app', 'common', 'dataset', 'dataset-creation', 'dataset-documents',
    'dataset-hit-testing', 'dataset-settings', 'explore', 'layout', 'login',
    'app-api', 'app-log', 'app-overview', 'app-debug', 'app-annotation',
    'app-dataset-queries', 'billing', 'custom', 'oauth', 'register',
    'share', 'tools', 'workflow', 'pipeline', 'time', 'plugin',
    'plugin-detail', 'plugin-page', 'education',
  ],
  defaultNS: 'common',
}

i18next
  .use(initReactI18next)
  .use(resourcesToBackend((language: string, namespace: string) => {
    if (language !== 'en-US')
      return Promise.reject(new Error(`Unsupported language: ${language}`))
    return import(`./i18n/en-US/${namespace}.json`).catch(() => ({}))
  }))
  .init(initOptions)
  .then(() => {
    ReactDOM.createRoot(document.getElementById('root')!).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  })
