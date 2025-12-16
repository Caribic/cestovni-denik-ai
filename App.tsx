import React, { useState, useEffect } from 'react';
import { Trip, AppView, Contact, MapMarker } from './types';
import InteractiveMap from './components/InteractiveMap';
import TripManager from './components/TripManager';
import AddressBook from './components/AddressBook';
import { Map, Book, Users, Plus, LayoutGrid, Plane, Star, Compass } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [trips, setTrips] = useState<Trip[]>(() => {
    const saved = localStorage.getItem('wj_trips');
    return saved ? JSON.parse(saved) : [];
  });
  const [contacts, setContacts] = useState<Contact[]>(() => {
    const saved = localStorage.getItem('wj_contacts');
    return saved ? JSON.parse(saved) : [];
  });
  
  // World/Europe countries state
  const [visitedCountries, setVisitedCountries] = useState<string[]>(() => {
    const saved = localStorage.getItem('wj_visited');
    return saved ? JSON.parse(saved) : [];
  });

  // Czech markers state (replacing districts)
  const [czMarkers, setCzMarkers] = useState<MapMarker[]>(() => {
    const saved = localStorage.getItem('wj_cz_markers');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('wj_trips', JSON.stringify(trips));
  }, [trips]);

  useEffect(() => {
    localStorage.setItem('wj_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('wj_visited', JSON.stringify(visitedCountries));
  }, [visitedCountries]);

  useEffect(() => {
    localStorage.setItem('wj_cz_markers', JSON.stringify(czMarkers));
  }, [czMarkers]);

  const createTrip = () => {
    const newTrip: Trip = {
      id: Date.now().toString(),
      destination: '',
      startDate: '',
      endDate: '',
      packingList: [],
      preDepartureTasks: [],
      bucketList: [],
      transport: {
        outbound: { departureTime: '', departurePlace: '', arrivalTime: '', arrivalPlace: '', ticketNumber: '' },
        inbound: { departureTime: '', departurePlace: '', arrivalTime: '', arrivalPlace: '', ticketNumber: '' }
      },
      accommodation: { name: '', reservationNumber: '', address: '' },
      budget: [],
      notes: '',
      review: { rating: 0, bestMoment: '', bestPlace: '', learned: '', nextTime: '', summaryWords: '' }
    };
    setTrips([newTrip, ...trips]);
    setSelectedTripId(newTrip.id);
    setView(AppView.TRIP_DETAIL);
  };

  const updateTrip = (updatedTrip: Trip) => {
    setTrips(trips.map(t => t.id === updatedTrip.id ? updatedTrip : t));
  };

  const toggleCountry = (country: string) => {
    if (visitedCountries.includes(country)) {
      setVisitedCountries(visitedCountries.filter(c => c !== country));
    } else {
      setVisitedCountries([...visitedCountries, country]);
    }
  };

  const addMarker = (x: number, y: number) => {
    // Palette inspired by the image provided (Deep Red, Purple, Orange)
    const palette = [
      '#991b1b', // red-800
      '#701a75', // fuchsia-900 (purple-ish)
      '#c2410c', // orange-700
      '#be123c', // rose-700
      '#831843', // pink-900
    ];
    const randomColor = palette[Math.floor(Math.random() * palette.length)];

    const newMarker: MapMarker = {
      id: Date.now().toString(),
      x,
      y,
      color: randomColor
    };
    setCzMarkers([...czMarkers, newMarker]);
  };

  const removeMarker = (id: string) => {
    setCzMarkers(czMarkers.filter(m => m.id !== id));
  };

  if (view === AppView.TRIP_DETAIL && selectedTripId) {
    const trip = trips.find(t => t.id === selectedTripId);
    if (trip) {
      return (
        <TripManager 
          trip={trip} 
          onUpdateTrip={updateTrip} 
          onBack={() => setView(AppView.DASHBOARD)} 
        />
      );
    }
  }

  const NavButton = ({ targetView, icon: Icon, label }: { targetView: AppView, icon: any, label: string }) => (
    <button 
      onClick={() => setView(targetView)}
      className={`group relative p-4 rounded-2xl transition-all duration-300 flex flex-col items-center gap-1 ${
        view === targetView 
          ? 'text-primary bg-rose-50' 
          : 'text-muted hover:text-text hover:bg-white'
      }`}
      title={label}
    >
      <Icon size={24} strokeWidth={view === targetView ? 2.5 : 2} />
      {view === targetView && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 -left-1 w-1 h-8 bg-primary rounded-r-full"></span>
      )}
    </button>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      {/* Modern White Sidebar */}
      <aside className="w-24 bg-surface border-r border-subtle flex flex-col items-center py-8 gap-8 z-20">
        <div className="text-primary mb-6 p-2 bg-rose-50 rounded-full">
          <Compass size={32} />
        </div>
        
        <nav className="flex flex-col gap-4 w-full px-2">
          <NavButton targetView={AppView.DASHBOARD} icon={LayoutGrid} label="Přehled" />
          <NavButton targetView={AppView.MAP} icon={Map} label="Mapa" />
          <NavButton targetView={AppView.ADDRESS_BOOK} icon={Users} label="Kontakty" />
        </nav>

        <div className="mt-auto text-xs text-muted font-medium rotate-180" style={{writingMode: 'vertical-rl'}}>
          WANDERLUST v2.0
        </div>
      </aside>

      {/* Main View Area */}
      <main className="flex-1 relative overflow-hidden bg-background">
        {view === AppView.DASHBOARD && (
          <div className="h-full p-8 md:p-12 overflow-y-auto">
            <header className="flex justify-between items-end mb-16 animate-in fade-in slide-in-from-top-4 duration-500">
              <div>
                <h1 className="text-6xl font-serif font-black text-text tracking-tight mb-2">Moje Cesty</h1>
                <p className="text-muted text-lg font-light tracking-wide">Sbírka momentů, míst a vzpomínek.</p>
              </div>
              <button 
                onClick={createTrip}
                className="bg-primary hover:bg-rose-600 text-white px-8 py-4 rounded-full shadow-lg shadow-rose-200 flex items-center gap-3 transition-all hover:-translate-y-1 font-medium"
              >
                <Plus size={24} /> 
                <span>Naplánovat cestu</span>
              </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {trips.map((trip, index) => (
                <div 
                  key={trip.id} 
                  onClick={() => { setSelectedTripId(trip.id); setView(AppView.TRIP_DETAIL); }}
                  className="bg-surface rounded-3xl p-4 shadow-sm hover:shadow-2xl hover:shadow-rose-100/50 transition-all duration-300 cursor-pointer border border-subtle group flex flex-col h-[400px]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="h-1/2 w-full rounded-2xl bg-subtle relative overflow-hidden mb-4">
                     {/* Dynamic Gradient Placeholder */}
                     <div className={`absolute inset-0 bg-gradient-to-br from-rose-100 to-indigo-100 opacity-80 group-hover:scale-105 transition-transform duration-700`}></div>
                     <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity">
                        <Plane size={80} />
                     </div>
                     <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-text shadow-sm">
                        {trip.startDate || 'Termín neuveden'}
                     </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col p-2">
                    <h2 className="text-3xl font-serif font-bold text-text mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                      {trip.destination || 'Nová cesta...'}
                    </h2>
                    
                    <div className="flex items-center gap-1 text-yellow-400 mb-4">
                      {trip.review.rating > 0 ? (
                        [...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < trip.review.rating ? "currentColor" : "none"} strokeWidth={i < trip.review.rating ? 0 : 2} className={i >= trip.review.rating ? "text-gray-200" : ""} />
                        ))
                      ) : (
                        <span className="text-xs text-muted font-medium px-2 py-1 bg-subtle rounded-md">Nehodnoceno</span>
                      )}
                    </div>

                    <div className="mt-auto flex justify-between items-center border-t border-subtle pt-4">
                      <span className="text-sm font-medium text-muted">Zobrazit detaily</span>
                      <div className="w-10 h-10 rounded-full bg-subtle flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                        <Book size={18} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {trips.length === 0 && (
                <div className="col-span-full border-2 border-dashed border-subtle rounded-3xl p-20 text-center flex flex-col items-center justify-center text-muted">
                  <div className="bg-subtle p-6 rounded-full mb-6">
                    <Plane size={48} className="text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-text mb-2">Zatím žádné cesty</h3>
                  <p>Klikněte na tlačítko "Naplánovat cestu" a začněte psát svůj příběh.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {view === AppView.MAP && (
          <div className="h-full p-6 bg-zinc-100">
             <div className="h-full rounded-3xl overflow-hidden shadow-xl bg-white border border-white/50">
                <InteractiveMap 
                  visitedCountries={visitedCountries} 
                  onToggleCountry={toggleCountry}
                  czMarkers={czMarkers}
                  onAddMarker={addMarker}
                  onRemoveMarker={removeMarker}
                />
             </div>
          </div>
        )}

        {view === AppView.ADDRESS_BOOK && (
          <div className="h-full bg-background">
            <AddressBook contacts={contacts} setContacts={setContacts} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;