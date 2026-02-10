
import React, { useState, useCallback } from 'react';
import Layout from './components/Layout';
import Onboarding from './components/Onboarding';
import ItineraryDisplay from './components/ItineraryDisplay';
import { UserPreferences, Itinerary } from './types';
import { generateItinerary, refineItinerary } from './services/geminiService';

const App: React.FC = () => {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePreferencesComplete = async (prefs: UserPreferences) => {
    setPreferences(prefs);
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateItinerary(prefs);
      setItinerary(result);
    } catch (err: any) {
      console.error(err);
      setError("Failed to create your itinerary. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefine = async (feedback: string) => {
    if (!itinerary || !preferences) return;
    setIsRefining(true);
    try {
      const updated = await refineItinerary(itinerary, feedback, preferences);
      setItinerary(updated);
    } catch (err: any) {
      console.error(err);
      setError("Could not adapt your trip. Try again with a simpler request.");
    } finally {
      setIsRefining(false);
    }
  };

  const reset = () => {
    setPreferences(null);
    setItinerary(null);
    setError(null);
  };

  return (
    <Layout>
      {!preferences && !isLoading && (
        <div className="max-w-2xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-widest">
              AI Travel Companion
            </span>
            <h2 className="text-5xl font-extrabold text-slate-900 tracking-tight">
              Spontaneous travel, <br/><span className="text-indigo-600">expertly planned.</span>
            </h2>
            <p className="text-xl text-slate-500 max-w-lg mx-auto leading-relaxed">
              Answer 3 smart questions and get a personalized day-by-day itinerary tailored to your style.
            </p>
          </div>
          <Onboarding onComplete={handlePreferencesComplete} />
        </div>
      )}

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in duration-500">
          <div className="relative w-24 h-24 mb-8">
            <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
            <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
            <div className="absolute inset-4 rounded-full bg-indigo-50 flex items-center justify-center">
              <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
              </svg>
            </div>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Crafting your escape...</h3>
          <p className="text-slate-400 font-medium">Researching local gems and mapping the route</p>
        </div>
      )}

      {error && (
        <div className="max-w-md mx-auto p-6 bg-red-50 rounded-2xl border border-red-100 text-center space-y-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <p className="text-red-700 font-medium">{error}</p>
          <button 
            onClick={reset}
            className="px-6 py-2 bg-white text-slate-900 border border-slate-200 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {itinerary && !isLoading && (
        <div className="space-y-6">
          <div className="flex justify-between items-center px-2">
            <button 
              onClick={reset}
              className="flex items-center text-sm font-semibold text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Plan a new trip
            </button>
            <button 
              onClick={() => window.print()}
              className="flex items-center text-sm font-semibold text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print PDF
            </button>
          </div>
          <ItineraryDisplay 
            itinerary={itinerary} 
            onRefine={handleRefine} 
            isRefining={isRefining} 
          />
        </div>
      )}
    </Layout>
  );
};

export default App;
