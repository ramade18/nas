
import React, { useState, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Plus, 
  Search, 
  Heart, 
  ShoppingBag, 
  BookOpen, 
  Tv, 
  Package, 
  LayoutGrid,
  Sparkles,
  ArrowRight,
  LogOut,
  Camera,
  X
} from 'lucide-react';
import { CATEGORIES, INITIAL_ITEMS } from './constants';
import { Item, Category, User } from './types';
import { enhanceDescription } from './services/geminiService';
import AdOverlay from './components/AdOverlay';
import ChatInterface from './components/ChatInterface';

const App = () => {
  const [view, setView] = useState<'login' | 'home' | 'donate'>('login');
  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [isWatchingAds, setIsWatchingAds] = useState(false);
  const [selectedItemForChat, setSelectedItemForChat] = useState<Item | null>(null);
  
  // Donation Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<Category>('Clothes');
  const [newDesc, setNewDesc] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);

  // Login Form State
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      const newUser = { id: Math.random().toString(36).substr(2, 9), name, email };
      setUser(newUser);
      setView('home');
    }
  };

  const handleDonate = async () => {
    if (!newTitle || !newDesc || !user) return;
    
    const newItem: Item = {
      id: Date.now().toString(),
      title: newTitle,
      category: newCategory,
      description: newDesc,
      imageUrl: `https://picsum.photos/seed/${Date.now()}/400/400`,
      donorId: user.id,
      donorName: user.name,
      status: 'available',
      createdAt: Date.now(),
    };

    setItems([newItem, ...items]);
    setView('home');
    // Reset form
    setNewTitle('');
    setNewDesc('');
    setNewCategory('Clothes');
  };

  const handleEnhance = async () => {
    if (!newTitle || !newDesc) return;
    setIsEnhancing(true);
    const enhanced = await enhanceDescription(newTitle, newDesc);
    setNewDesc(enhanced);
    setIsEnhancing(false);
  };

  const startClaimProcess = (item: Item) => {
    setSelectedItemForChat(item);
    setIsWatchingAds(true);
  };

  const filteredItems = useMemo(() => {
    return selectedCategory === 'All' 
      ? items 
      : items.filter(item => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const CategoryIcon = ({ cat }: { cat: string }) => {
    switch(cat) {
      case 'Clothes': return <ShoppingBag size={18} />;
      case 'Books': return <BookOpen size={18} />;
      case 'Electronics': return <Tv size={18} />;
      case 'Furniture': return <Package size={18} />;
      default: return <LayoutGrid size={18} />;
    }
  };

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="p-8 space-y-8">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 mb-4">
                <Heart size={32} fill="currentColor" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900">Welcome to GiveBack</h1>
              <p className="text-slate-500">Share what you don't need, find what you do.</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 ml-1">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe" 
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-700 ml-1">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com" 
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 group"
              >
                Join the Community
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <header className="glass sticky top-0 z-40 px-6 py-4 flex items-center justify-between border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
            <Heart size={16} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">GiveBack</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-900">{user?.name}</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Supporter</span>
          </div>
          <button 
            onClick={() => setView('login')}
            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-6 space-y-8">
        {/* Search & Categories */}
        <section className="space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="What are you looking for?"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white shadow-sm border border-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as Category)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all text-sm font-medium ${
                  selectedCategory === cat 
                    ? 'bg-emerald-600 text-white shadow-md' 
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                <CategoryIcon cat={cat} />
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Item Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  {item.category}
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 leading-tight group-hover:text-emerald-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="pt-3 border-t flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase font-medium">Donor</span>
                    <span className="text-xs font-semibold text-slate-700">{item.donorName}</span>
                  </div>
                  {user?.id !== item.donorId ? (
                    <button 
                      onClick={() => startClaimProcess(item)}
                      className="bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition-all"
                    >
                      Claim Now
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-300 italic">Your Listing</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Floating Action Button */}
      <button 
        onClick={() => setView('donate')}
        className="fixed bottom-8 right-8 w-16 h-16 bg-emerald-600 text-white rounded-full shadow-2xl shadow-emerald-400 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <Plus size={32} className="group-hover:rotate-90 transition-transform duration-300" />
      </button>

      {/* Donate Modal Overlay */}
      {view === 'donate' && (
        <div className="fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl animate-slide-up sm:animate-in overflow-hidden">
            <div className="px-6 py-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Donate an Item</h2>
              <button onClick={() => setView('home')} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">What are you giving away?</label>
                  <input 
                    type="text" 
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Vintage Camera, Warm Blanket"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Category</label>
                  <select 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as Category)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {CATEGORIES.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1 relative">
                  <label className="text-sm font-semibold text-slate-700">Description</label>
                  <textarea 
                    rows={4}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Tell us about the item's condition and history..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button 
                    onClick={handleEnhance}
                    disabled={isEnhancing || !newDesc}
                    className="absolute bottom-3 right-3 flex items-center gap-1 bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-emerald-600 hover:bg-emerald-50 transition-colors shadow-sm disabled:opacity-50"
                  >
                    {isEnhancing ? (
                      <div className="w-3 h-3 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Sparkles size={14} />
                    )}
                    AI Enhance
                  </button>
                </div>

                <div className="aspect-video bg-slate-100 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-slate-300 text-slate-400 group cursor-pointer hover:border-emerald-400 hover:text-emerald-500 transition-all">
                  <Camera size={40} className="mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold uppercase tracking-widest">Add a Photo</span>
                </div>
              </div>

              <button 
                onClick={handleDonate}
                disabled={!newTitle || !newDesc}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 text-white font-bold py-4 rounded-xl transition-all shadow-lg"
              >
                List Item for Free
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlays */}
      {isWatchingAds && (
        <AdOverlay 
          onCancel={() => setIsWatchingAds(false)}
          onComplete={() => {
            setIsWatchingAds(false);
          }}
        />
      )}

      {selectedItemForChat && !isWatchingAds && (
        <ChatInterface 
          item={selectedItemForChat}
          currentUser={user!}
          onClose={() => setSelectedItemForChat(null)}
        />
      )}
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
