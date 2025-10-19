import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { optimizeProduct } from '@/services/api';
import { Loader2 } from 'lucide-react';

export default function Optimize() {
  const [asin, setAsin] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleOptimize = async () => {
    if (!asin.trim()) {
      setError('Please enter an ASIN');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await optimizeProduct(asin.trim());
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to optimize listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Amazon Listing Optimizer</h1>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Enter Product ASIN</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                placeholder="e.g., B0B8QMW657"
                value={asin}
                onChange={(e) => setAsin(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleOptimize()}
                disabled={loading}
              />
              <Button onClick={handleOptimize} disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  'Optimize'
                )}
              </Button>
            </div>
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </CardContent>
        </Card>

        {result && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Original Listing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-sm text-slate-500 mb-2">Title</h3>
                  <p className="text-sm">{result.original.title}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-slate-500 mb-2">Bullet Points</h3>
                  <div className="text-sm whitespace-pre-line">{result.original.bullets}</div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-slate-500 mb-2">Description</h3>
                  <p className="text-sm">{result.original.description}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-lg text-green-700">Optimized Listing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-sm text-slate-500 mb-2">Title</h3>
                  <p className="text-sm font-medium text-green-900">{result.optimized.title}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-slate-500 mb-2">Bullet Points</h3>
                  <div className="text-sm font-medium text-green-900 whitespace-pre-line">{result.optimized.bullets}</div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-slate-500 mb-2">Description</h3>
                  <p className="text-sm font-medium text-green-900">{result.optimized.description}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-slate-500 mb-2">Suggested Keywords</h3>
                  <p className="text-sm font-medium text-green-900">{result.optimized.keywords}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}