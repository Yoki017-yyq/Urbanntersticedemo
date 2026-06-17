import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import CreatorAgent from './pages/CreatorAgent'
import Products from './pages/Products'
import StoryLab from './pages/StoryLab'
import CreativeCopilot from './pages/CreativeCopilot'
import Insights from './pages/Insights'
import Community from './pages/Community'
import UrbanWindow from './pages/UrbanWindow'
import Settings from './pages/Settings'
import GraduationDemo from './pages/GraduationDemo'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<GraduationDemo />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/creator-agent" element={<CreatorAgent />} />
          <Route path="/products" element={<Products />} />
          <Route path="/story-lab" element={<StoryLab />} />
          <Route path="/creative-copilot" element={<CreativeCopilot />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/community" element={<Community />} />
          <Route path="/urban-window" element={<UrbanWindow />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
