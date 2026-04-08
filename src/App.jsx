import { useState } from 'react';
import { predictICDCodes } from './api';
import InputSection from './components/InputSection';
import ResultsTable from './components/ResultsTable';
import Spinner from './components/Spinner';
import ErrorMessage from './components/ErrorMessage';

export default function App() {
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handlePredict(text) {
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await predictICDCodes(text);
      setResults(data.codes);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Subtle gradient overlay */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.08)_0%,_transparent_60%)]" />

      <div className="relative mx-auto max-w-3xl px-4 py-10 sm:py-16">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-text-muted">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            ML-Powered Clinical Analysis
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            ICD Code Predictor
          </h1>
          <p className="mt-3 text-sm text-text-muted max-w-lg mx-auto leading-relaxed">
            Paste a clinical discharge summary below to predict relevant ICD codes
            using our machine learning model.
          </p>
        </header>

        {/* Main Content */}
        <main className="space-y-8">
          {/* Input Card */}
          <section
            id="input-section"
            className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-xl shadow-black/10"
          >
            <InputSection onSubmit={handlePredict} isLoading={isLoading} />
          </section>

          {/* Loading */}
          {isLoading && (
            <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-xl shadow-black/10">
              <Spinner />
            </section>
          )}

          {/* Error */}
          {error && (
            <ErrorMessage message={error} onDismiss={() => setError(null)} />
          )}

          {/* Results */}
          {results && results.length > 0 && (
            <section
              id="results-section"
              className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-xl shadow-black/10"
            >
              <ResultsTable codes={results} />
            </section>
          )}

          {/* Empty results */}
          {results && results.length === 0 && (
            <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-xl shadow-black/10">
              <p className="text-text-muted text-sm">No ICD codes were predicted for this summary.</p>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-16 text-center text-xs text-text-muted/50">
          ICD Code Predictor &mdash; For research and educational purposes only.
        </footer>
      </div>
    </div>
  );
}
