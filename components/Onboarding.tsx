
import React, { useState } from 'react';
import { UserPreferences, BudgetLevel, TravelStyle } from '../types';

interface OnboardingProps {
  onComplete: (prefs: UserPreferences) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [prefs, setPrefs] = useState<UserPreferences>({
    destination: '',
    duration: 2,
    budget: 'Moderate',
    style: ['Relaxed'],
    companions: 'Solo'
  });

  const styles: TravelStyle[] = ['Relaxed', 'Active', 'Cultural', 'Foodie', 'Nature'];
  const budgets: BudgetLevel[] = ['Economy', 'Moderate', 'Luxury'];

  const toggleStyle = (style: TravelStyle) => {
    setPrefs(prev => ({
      ...prev,
      style: prev.style.includes(style) 
        ? prev.style.filter(s => s !== style)
        : [...prev.style, style]
    }));
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 transition-all duration-500">
      <div className="mb-8">
        <div className="flex space-x-2 mb-2">
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className={`h-1.5 flex-1 rounded-full transition-colors ${step >= i ? 'bg-indigo-600' : 'bg-slate-100'}`}
            />
          ))}
        </div>
        <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Step {step} of 3</p>
      </div>

      {step === 1 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold text-slate-900">Where are we headed?</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Destination</label>
              <input
                type="text"
                placeholder="e.g. Tokyo, Paris, or 'Somewhere warm'"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                value={prefs.destination}
                onChange={e => setPrefs({...prefs, destination: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Duration (Days: {prefs.duration})</label>
              <input
                type="range"
                min="1"
                max="7"
                step="1"
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                value={prefs.duration}
                onChange={e => setPrefs({...prefs, duration: parseInt(e.target.value)})}
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>1 Day</span>
                <span>7 Days</span>
              </div>
            </div>
          </div>
          <button
            onClick={nextStep}
            disabled={!prefs.destination}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-colors shadow-lg shadow-indigo-100"
          >
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold text-slate-900">What's the vibe?</h2>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">Travel Style (Select all that apply)</label>
            <div className="flex flex-wrap gap-2">
              {styles.map(s => (
                <button
                  key={s}
                  onClick={() => toggleStyle(s)}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                    prefs.style.includes(s) 
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 ring-1 ring-indigo-200' 
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="pt-4">
              <label className="block text-sm font-medium text-slate-700 mb-3">Budget Level</label>
              <div className="grid grid-cols-3 gap-3">
                {budgets.map(b => (
                  <button
                    key={b}
                    onClick={() => setPrefs({...prefs, budget: b})}
                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                      prefs.budget === b
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700 ring-1 ring-indigo-200'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={prevStep}
              className="flex-1 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 font-semibold rounded-2xl transition-colors border border-slate-200"
            >
              Back
            </button>
            <button
              onClick={nextStep}
              className="flex-[2] py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-2xl transition-colors shadow-lg shadow-indigo-100"
            >
              One last thing
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-bold text-slate-900">Who's joining?</h2>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700 mb-1">Travel Companions</label>
            <select
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none bg-white"
              value={prefs.companions}
              onChange={e => setPrefs({...prefs, companions: e.target.value})}
            >
              <option>Solo</option>
              <option>Couple</option>
              <option>Family with Kids</option>
              <option>Group of Friends</option>
              <option>Business Trip</option>
            </select>
          </div>
          <div className="flex gap-3">
            <button
              onClick={prevStep}
              className="flex-1 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 font-semibold rounded-2xl transition-colors border border-slate-200"
            >
              Back
            </button>
            <button
              onClick={() => onComplete(prefs)}
              className="flex-[2] py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-2xl transition-colors shadow-lg shadow-indigo-100"
            >
              Generate Itinerary
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
