import React, { useState } from 'react';
import { ShieldCheck, Phone, Globe, Heart, AlertTriangle, MessageCircle, MapPin, Copy, Check, ExternalLink, Send } from 'lucide-react';
import { EMERGENCY_RESOURCES } from '../config/constants';
import { getUserLocation, formatLocationForSMS, generateEmergencySMS } from '../utils/helpers';
import { useAuth } from '../contexts/AuthContext';

const SafetyCenter = () => {
  const { user } = useAuth();
  const [activeCountry, setActiveCountry] = useState('India');
  const [location, setLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [copied, setCopied] = useState(false);

  const countries = ['India', 'USA', 'International'];
  const filteredResources = EMERGENCY_RESOURCES.filter(r => r.country === activeCountry);

  const handleGetLocation = async () => {
    setLocationLoading(true);
    setLocationError(null);
    try {
      const loc = await getUserLocation();
      setLocation(loc);
    } catch (err) {
      setLocationError(err.message);
    } finally {
      setLocationLoading(false);
    }
  };

  const handleCopyLocation = async () => {
    if (!location) return;
    const text = formatLocationForSMS(location.latitude, location.longitude);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getEmergencyCallHref = (resource) => {
    if (resource.type === 'sms') {
      const body = location 
        ? generateEmergencySMS(location, user?.name)
        : encodeURIComponent('I need help. Please contact me.');
      return `sms:${resource.phone}?body=${body}`;
    }
    return `tel:${resource.phone}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 bg-transparent">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 dark:bg-teal-900/40 rounded-full mb-4">
          <ShieldCheck size={32} className="text-teal-600 dark:text-teal-400" />
        </div>
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Safety Center</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Your wellbeing is our priority. Access crisis resources and share your location in emergencies.
        </p>
      </div>

      {/* 📍 Location Sharing Card */}
      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-6">
        <div className="flex items-start space-x-4">
          <div className="bg-amber-100 dark:bg-amber-900/50 p-3 rounded-xl">
            <MapPin size={24} className="text-amber-600 dark:text-amber-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-amber-800 dark:text-amber-200 mb-1">📍 Share Your Location</h3>
            <p className="text-amber-700 dark:text-amber-300 text-sm mb-3">
              In an emergency, share your location so help can find you. This stays on YOUR device only.
            </p>

            {!location ? (
              <button
                onClick={handleGetLocation}
                disabled={locationLoading}
                className="inline-flex items-center px-5 py-2.5 bg-amber-600 text-white rounded-xl font-bold text-sm hover:bg-amber-700 transition-colors duration-standard disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
              >
                <MapPin size={16} className="mr-2" />
                {locationLoading ? 'Detecting Location...' : 'Get My Location'}
              </button>
            ) : (
              <div className="space-y-3">
                <div className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-amber-200 dark:border-amber-700">
                  <p className="text-sm font-mono text-amber-900 dark:text-amber-100">
                    📍 Lat: {location.latitude.toFixed(6)}, Lng: {location.longitude.toFixed(6)}
                  </p>
                  <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                    Accuracy: ~{location.accuracy}m
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleCopyLocation}
                    className="inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-xl font-bold text-sm hover:bg-amber-700 transition-colors duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    {copied ? <Check size={16} className="mr-2" /> : <Copy size={16} className="mr-2" />}
                    {copied ? 'Copied!' : 'Copy Location Link'}
                  </button>
                  <a
                    href={`https://maps.google.com/maps?q=${location.latitude},${location.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-xl font-bold text-sm hover:bg-amber-200 dark:hover:bg-amber-900 transition-colors duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    <ExternalLink size={16} className="mr-2" />
                    View on Map
                  </a>
                </div>
              </div>
            )}

            {locationError && (
              <p className="text-rose-600 text-sm mt-2 font-medium">⚠️ {locationError}</p>
            )}
          </div>
        </div>
      </div>

      {/* Emergency Alert Banner */}
      <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-2xl p-6">
        <div className="flex items-start space-x-4">
          <div className="bg-rose-100 dark:bg-rose-900/50 p-3 rounded-xl">
            <AlertTriangle size={24} className="text-rose-600 dark:text-rose-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-rose-800 dark:text-rose-200 mb-1">If you're in immediate danger</h3>
            <p className="text-rose-700 dark:text-rose-300 text-sm mb-3">
              Call your local emergency services immediately. Your safety is the top priority.
            </p>
            <div className="flex flex-wrap gap-2">
              <a 
                href="tel:112" 
                className="inline-flex items-center px-4 py-2 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-700 transition-colors duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
              >
                <Phone size={16} className="mr-2" />
                Call 112 (India)
              </a>
              <a 
                href="tel:911" 
                className="inline-flex items-center px-4 py-2 bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 rounded-xl font-bold text-sm hover:bg-rose-200 dark:hover:bg-rose-900 transition-colors duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
              >
                <Phone size={16} className="mr-2" />
                Call 911 (US)
              </a>
              {location && (
                <a
                  href={`sms:112?body=${generateEmergencySMS(location, user?.name)}`}
                  className="inline-flex items-center px-4 py-2 bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 rounded-xl font-bold text-sm hover:bg-rose-200 dark:hover:bg-rose-900 transition-colors duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2"
                >
                  <Send size={16} className="mr-2" />
                  SMS with Location
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Country Filter Tabs */}
      <div className="flex gap-2">
        {countries.map(country => (
          <button
            key={country}
            onClick={() => setActiveCountry(country)}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-standard focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
              activeCountry === country
                ? 'bg-teal-600 text-white shadow-lg'
                : 'bg-white/60 dark:bg-slate-800 backdrop-blur-lg text-slate-600 dark:text-slate-300 border border-violet-200/70 dark:border-slate-700 hover:bg-white/70 hover:border-violet-300/80 dark:hover:bg-slate-700 shadow-elevation-1'
            }`}
          >
            {country === 'India' && '🇮🇳 '}
            {country === 'USA' && '🇺🇸 '}
            {country === 'International' && '🌍 '}
            {country}
          </button>
        ))}
      </div>

      {/* Crisis Resources */}
      <div className="bg-white/60 dark:bg-slate-800 backdrop-blur-xl rounded-2xl md:rounded-[2rem] border border-violet-200/70 dark:border-slate-700 p-4 md:p-8 shadow-elevation-2">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-xl mb-6 flex items-center">
          <Heart size={20} className="mr-2 text-teal-500" />
          {activeCountry === 'India' ? '🇮🇳 India' : activeCountry === 'USA' ? '🇺🇸 USA' : '🌍 International'} Crisis Resources
        </h3>
        
        <div className="space-y-4">
          {filteredResources.map((resource, index) => (
            <div 
              key={index}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-white/50 dark:bg-slate-700/50 backdrop-blur-md rounded-xl hover:bg-white/60 hover:border-violet-300/70 hover:scale-[1.01] dark:hover:bg-slate-700 transition-all duration-standard border border-violet-200/60 dark:border-slate-600/50 shadow-elevation-1"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-lg ${
                  resource.type === 'call' ? 'bg-teal-100 dark:bg-teal-900/50' : 
                  resource.type === 'sms' ? 'bg-blue-100 dark:bg-blue-900/50' : 'bg-purple-100 dark:bg-purple-900/50'
                }`}>
                  {resource.type === 'website' ? (
                    <Globe size={20} className="text-purple-600 dark:text-purple-400" />
                  ) : resource.type === 'sms' ? (
                    <MessageCircle size={20} className="text-blue-600 dark:text-blue-400" />
                  ) : (
                    <Phone size={20} className="text-teal-600 dark:text-teal-400" />
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">{resource.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{resource.description}</p>
                  <span className="text-xs text-teal-600 dark:text-teal-400 font-bold uppercase">
                    {resource.flag} {resource.country}
                  </span>
                </div>
              </div>

              {resource.type === 'website' ? (
                <a 
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-teal-600 text-white rounded-xl font-bold text-sm hover:bg-teal-700 transition-colors duration-standard flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
                >
                  <ExternalLink size={14} className="mr-1" />
                  Visit
                </a>
              ) : (
                <div className="flex flex-col gap-2 items-end">
                  <a 
                    href={getEmergencyCallHref(resource)}
                    className="px-4 py-2 bg-teal-600 text-white rounded-xl font-bold text-sm hover:bg-teal-700 transition-colors duration-standard flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
                  >
                    {resource.type === 'sms' ? <MessageCircle size={14} className="mr-1" /> : <Phone size={14} className="mr-1" />}
                    {resource.displayPhone}
                  </a>
                  {location && resource.type === 'call' && (
                    <a
                      href={`sms:${resource.phone}?body=${generateEmergencySMS(location, user?.name)}`}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-lg font-bold text-xs hover:bg-blue-200 dark:hover:bg-blue-900 transition-colors duration-standard flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    >
                      <MapPin size={12} className="mr-1" />
                      SMS + Location
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Safety Features */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white/60 dark:bg-slate-800 backdrop-blur-lg rounded-2xl border border-violet-200/70 dark:border-slate-700 p-6 shadow-[0_2px_12px_-2px_rgba(139,92,246,0.06)]">
          <div className="bg-blue-100 dark:bg-blue-900/40 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <ShieldCheck size={24} className="text-blue-600 dark:text-blue-400" />
          </div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Anonymous by Default</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Your real identity is never shared. You control what information others can see.
          </p>
        </div>

        <div className="bg-white/60 dark:bg-slate-800 backdrop-blur-lg rounded-2xl border border-violet-200/70 dark:border-slate-700 p-6 shadow-[0_2px_12px_-2px_rgba(139,92,246,0.06)]">
          <div className="bg-purple-100 dark:bg-purple-900/40 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <MessageCircle size={24} className="text-purple-600 dark:text-purple-400" />
          </div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Panic Exit Button</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Quickly leave any conversation with our panic exit feature. No questions asked.
          </p>
        </div>

        <div className="bg-white/60 dark:bg-slate-800 backdrop-blur-lg rounded-2xl border border-violet-200/70 dark:border-slate-700 p-6 shadow-[0_2px_12px_-2px_rgba(139,92,246,0.06)]">
          <div className="bg-amber-100 dark:bg-amber-900/40 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <MapPin size={24} className="text-amber-600 dark:text-amber-400" />
          </div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">Location Sharing</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Share your location with emergency services during a crisis. Data stays on your device.
          </p>
        </div>

        <div className="bg-white/60 dark:bg-slate-800 backdrop-blur-lg rounded-2xl border border-violet-200/70 dark:border-slate-700 p-6 shadow-[0_2px_12px_-2px_rgba(139,92,246,0.06)]">
          <div className="bg-rose-100 dark:bg-rose-900/40 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <Heart size={24} className="text-rose-600 dark:text-rose-400" />
          </div>
          <h4 className="font-bold text-slate-800 dark:text-slate-100 mb-2">24/7 Support</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Crisis helplines are available round the clock. AI support is always here for you too.
          </p>
        </div>
      </div>

      {/* Community Guidelines */}
      <div className="bg-slate-900 dark:bg-slate-950 rounded-2xl md:rounded-[2rem] p-5 md:p-8 text-white">
        <h3 className="font-bold text-xl mb-4">Community Guidelines</h3>
        <ul className="space-y-3 text-slate-300 text-sm">
          <li className="flex items-start space-x-2">
            <span className="text-emerald-400 mt-1">•</span>
            <span>Be respectful and supportive to all community members</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-400 mt-1">•</span>
            <span>Never share personal identifying information</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-400 mt-1">•</span>
            <span>Report any concerning behavior immediately</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-400 mt-1">•</span>
            <span>Remember: this is peer support, not professional therapy</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-emerald-400 mt-1">•</span>
            <span>In a real emergency, always call your local emergency number first</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SafetyCenter;
