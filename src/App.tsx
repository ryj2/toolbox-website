import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from "@/components/layout"
import HomePage from "@/pages/home"
import TextLengthCounter from "@/pages/tools/text-length-counter"
import ImageCompressor from "@/pages/tools/image-compressor"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout>
            <HomePage />
          </Layout>
        } />
        <Route path="/tools/text-length-counter" element={
          <Layout>
            <TextLengthCounter />
          </Layout>
        } />
        <Route path="/tools/image-compressor" element={
          <Layout>
            <ImageCompressor />
          </Layout>
        } />
      </Routes>
    </Router>
  )
}

export default App