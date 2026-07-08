import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, ShieldAlert, Award, FileText, Landmark, Star } from 'lucide-react';
import { apiCall } from '../services/api';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function GovSchemes() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [schemes, setSchemes] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  // Load initial schemes on mount
  useEffect(() => {
    fetchSchemes();
    const stored = localStorage.getItem('smartfarm_bookmarks');
    if (stored) {
      setBookmarks(JSON.parse(stored));
    }
  }, []);

  const fetchSchemes = async (searchQuery = '') => {
    setLoading(true);
    try {
      // Query ChromaDB semantic indexes via FastAPI RAG endpoint
      const response = await apiCall('get', `/rag/schemes?query=${encodeURIComponent(searchQuery || 'agriculture')}`);
      setSchemes(response.schemes || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchSchemes(query);
  };

  const toggleBookmark = (schemeName) => {
    let updated;
    if (bookmarks.includes(schemeName)) {
      updated = bookmarks.filter(name => name !== schemeName);
    } else {
      updated = [...bookmarks, schemeName];
    }
    setBookmarks(updated);
    localStorage.setItem('smartfarm_bookmarks', JSON.stringify(updated));
  };

  return (
    <div className="max-w-4xl mx-auto font-primary pb-10">
      <div className="mb-8">
        <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">Government Schemes RAG Agent</h2>
        <p className="text-sm text-gray-400">Search standard schemes, crop insurance policies, and fertilizer subsidies indexed in ChromaDB.</p>
      </div>

      {/* Search Input */}
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <div className="flex-1 relative">
          <input 
            type="text" 
            className="w-full bg-obsidian-surface border border-white/5 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-gray-200 focus:outline-none focus:border-emerald-500/50"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type search terms (e.g. drip irrigation, insurance, PM-KISAN)..."
          />
          <Search size={18} className="absolute left-4 top-4 text-gray-500" />
        </div>
        <Button type="submit" variant="primary" className="py-3.5 px-6">
          Query Schemes
        </Button>
      </form>

      {/* Schemes List */}
      {loading ? (
        <Card className="flex justify-center py-20" hoverable={false}>
          <span className="text-sm text-gray-400">Querying semantic similarity indexes in ChromaDB...</span>
        </Card>
      ) : schemes.length === 0 ? (
        <Card className="text-center py-20 border-dashed hover:border-white/5" hoverable={false}>
          <ShieldAlert size={40} className="text-gray-600 mb-3 mx-auto" />
          <p className="text-sm text-gray-400">No matching government schemes found. Try a different term.</p>
        </Card>
      ) : (
        <div className="flex flex-col gap-6">
          {schemes.map((scheme, idx) => {
            const isBookmarked = bookmarks.includes(scheme.name);
            return (
              <Card key={idx} className="bg-obsidian-surface hover:border-white/5" hoverable={false}>
                <div className="flex flex-col md:flex-row gap-6">
                  
                  {/* Left Column: Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div className="flex gap-2.5 items-center">
                        <Landmark size={20} className="text-emerald-400 shrink-0" />
                        <h3 className="text-base font-bold text-white leading-snug">{scheme.name}</h3>
                      </div>
                      <button 
                        onClick={() => toggleBookmark(scheme.name)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer hover:bg-white/5 ${
                          isBookmarked ? 'text-amber-500' : 'text-gray-500'
                        }`}
                      >
                        <Star size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    
                    <p className="text-xs text-gray-400 leading-relaxed mb-4">{scheme.benefits}</p>
                    
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">Eligibility Criteria</h4>
                    <ul className="list-disc pl-5 text-xs text-gray-400 flex flex-col gap-1.5">
                      {scheme.eligibility.map((el, elIdx) => (
                        <li key={elIdx}>{el}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column: Documents and links */}
                  <div className="md:w-[220px] md:border-l md:border-white/5 md:pl-6 flex flex-col justify-between shrink-0">
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center gap-1.5">
                        <FileText size={12} /> Required Documents
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {scheme.required_documents.map((doc, docIdx) => (
                          <span 
                            key={docIdx} 
                            className="inline-block text-[9px] font-semibold bg-white/5 border border-white/5 px-2 py-0.5 rounded text-gray-400"
                          >
                            {doc}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a 
                      href={scheme.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="mt-6 block"
                    >
                      <Button variant="outline" className="w-full justify-center border-white/5 text-gray-300 hover:text-white" icon={ExternalLink} iconPosition="right">
                        Apply Online
                      </Button>
                    </a>
                  </div>

                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
