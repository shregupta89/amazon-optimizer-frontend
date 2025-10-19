import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Optimize from '@/pages/Optimize';
import History from '@/pages/History';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <nav className="bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-8 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold">Amazon Optimizer</h1>
              <div className="flex gap-4">
                <Link to="/">
                  <Button variant="ghost">Optimize</Button>
                </Link>
                <Link to="/history">
                  <Button variant="ghost">History</Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Optimize />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;