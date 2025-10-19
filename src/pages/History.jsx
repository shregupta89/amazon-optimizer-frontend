import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getHistory } from '@/services/api';
import { Loader2, Clock, ChevronDown, ChevronUp } from 'lucide-react';

export default function History() {
  const [asin, setAsin] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);
  const [expandedCards, setExpandedCards] = useState({});

  const handleSearch = async () => {
    if (!asin.trim()) {
      setError('Please enter an ASIN');
      return;
    }

    setLoading(true);
    setError(null);
    setHistory([]);
    setExpandedCards({});

    try {
      const data = await getHistory(asin.trim());
      setHistory(data);
      if (data.length === 0) {
        setError('No optimization history found for this ASIN');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch history');
    } finally {
      setLoading(false);
    }
  };

  const toggleCard = (id) => {
    setExpandedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Optimization History</h1>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Search by ASIN</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                placeholder="e.g., B0B8QMW657"
                value={asin}
                onChange={(e) => setAsin(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                disabled={loading}
              />
              <Button onClick={handleSearch} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  'Search'
                )}
              </Button>
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </CardContent>
        </Card>

        {history.length > 0 && (
          <div className="space-y-4">
            {history.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <CardHeader 
                  className="cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => toggleCard(item.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <CardTitle className="text-lg">ASIN: {item.asin}</CardTitle>
                      <div className="flex items-center text-sm text-slate-500">
                        <Clock className="mr-1 h-4 w-4" />
                        {new Date(item.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      {expandedCards[item.id] ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </CardHeader>
                
                {expandedCards[item.id] && (
                  <CardContent className="pt-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-sm mb-3 text-slate-700">Original</h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-xs font-medium text-slate-500 mb-1">Title</p>
                            <p className="text-sm">{item.title}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-slate-500 mb-1">Bullets</p>
                            <p className="text-sm whitespace-pre-line text-slate-600">{item.bullets}</p>
                          </div>
                          <div>
                            <p className="text-xs font-medium text-slate-500 mb-1">Description</p>
                            <p className="text-sm text-slate-600">{item.description}</p>
                          </div>
                        </div>
                      </div>

                      {item.optimized && (
                        <div className="bg-green-50 p-4 rounded-lg">
                          <h3 className="font-semibold text-sm mb-3 text-green-700">Optimized</h3>
                          <div className="space-y-3">
                            <div>
                              <p className="text-xs font-medium text-slate-500 mb-1">Title</p>
                              <p className="text-sm font-medium text-green-900">{item.optimized.title}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-slate-500 mb-1">Bullets</p>
                              <p className="text-sm font-medium text-green-900 whitespace-pre-line">{item.optimized.bullets}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-slate-500 mb-1">Description</p>
                              <p className="text-sm font-medium text-green-900">{item.optimized.description}</p>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-slate-500 mb-1">Keywords</p>
                              <p className="text-sm font-medium text-green-900">{item.optimized.keywords}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}