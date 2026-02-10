
import React from 'react';
import { Itinerary, Activity } from '../types';

interface ItineraryDisplayProps {
  itinerary: Itinerary;
  onRefine: (feedback: string) => void;
  isRefining: boolean;
}

const ActivityCard: React.FC<{ activity: Activity }> = ({ activity }) => (
  <div className="relative pl-8 pb-8 last:pb-0 group">
    <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-indigo-200 border-2 border-indigo-600 z-10"></div>
    <div className="absolute left-[5px] top-4 w-[2px] h-full bg-slate-100 group-last:hidden"></div>
    
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
      <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{activity.time}</span>
      {activity.costEstimate && (
        <span className="text-[10px] font-medium px-2 py-0.5 bg-green-50 text-green-700 rounded-full self-start">
          Est. {activity.costEstimate}
        </span>
      )}
    </div>
    <h4 className="text-lg font-bold text-slate-900 mb-1">{activity.title}</h4>
    <p className="text-sm text-slate-500 mb-2 leading-relaxed">{activity.description}</p>
    <div className="flex items-center text-xs text-slate-400 font-medium">
      <svg className="w-3.5 h-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      {activity.location}
    </div>
  </div>
);

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ itinerary, onRefine, isRefining }) => {
  const [feedback, setFeedback] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim()) {
      onRefine(feedback);
      setFeedback('');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-3">{itinerary.tripTitle}</h2>
        <p className="text-slate-500 text-lg leading-relaxed mb-6">{itinerary.summary}</p>
        
        {itinerary.groundingSources && itinerary.groundingSources.length > 0 && (
          <div className="mb-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Grounding Sources</h5>
            <div className="flex flex-wrap gap-3">
              {itinerary.groundingSources.map((source, i) => (
                <a 
                  key={i} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-800 flex items-center bg-white px-3 py-1.5 rounded-lg border border-slate-200 hover:border-indigo-200 transition-all shadow-sm"
                >
                  <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  {source.title.length > 30 ? source.title.substring(0, 30) + '...' : source.title}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-12">
          {itinerary.days.map(day => (
            <section key={day.dayNumber}>
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shadow-md shadow-indigo-100">
                  {day.dayNumber}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Day {day.dayNumber}</h3>
                  <p className="text-sm font-medium text-slate-400">{day.theme}</p>
                </div>
              </div>
              <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100">
                {day.activities.map((activity, i) => (
                  <ActivityCard key={i} activity={activity} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="sticky bottom-6 z-40 px-4 sm:px-0">
        <form 
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-xl border border-slate-200 p-2 rounded-2xl shadow-2xl flex items-center gap-2 max-w-2xl mx-auto ring-1 ring-slate-900/5"
        >
          <input
            type="text"
            placeholder="Feedback? 'Add more coffee', 'Cheaper food', 'Less walking'..."
            className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-2 text-sm text-slate-700 outline-none"
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
            disabled={isRefining}
          />
          <button
            type="submit"
            disabled={isRefining || !feedback.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white px-6 py-2 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-indigo-100 flex items-center gap-2"
          >
            {isRefining ? (
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            )}
            Adapt
          </button>
        </form>
      </div>
    </div>
  );
};

export default ItineraryDisplay;
