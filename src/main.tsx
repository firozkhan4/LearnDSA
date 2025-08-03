import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import App from './App.tsx'
import TopicPage from './TopicPage.tsx'
import Readme from './Readme.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes >
        <Route path="/" element={<App />} >
          <Route index element={<Readme />} />
          <Route path="/:topic" element={<TopicPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
