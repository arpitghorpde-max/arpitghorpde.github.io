import React, { useState } from 'react';
import { Menu, X, Package, TrendingUp, Shield, Globe, BarChart3, Users, FileText, Settings, Upload, Download, Search, Plus, Eye, Ship, Award, Clock } from 'lucide-react';

const TradePlatform = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [products, setProducts] = useState([
    { id: 1, name: 'Industrial Machinery', category: 'Equipment', quantity: 150, status: 'In Stock', origin: 'Germany', value: '€450,000' },
    { id: 2, name: 'Textile Products', category: 'Goods', quantity: 500, status: 'In Transit', origin: 'Italy', value: '€125,000' },
    { id: 3, name: 'Consulting Services', category: 'Services', quantity: 25, status: 'Active', origin: 'Netherlands', value: '€75,000' },
    { id: 4, name: 'Chemical Products', category: 'Goods', quantity: 300, status: 'In Stock', origin: 'Switzerland', value: '€280,000' },
    { id: 5, name: 'Electronics', category: 'Equipment', quantity: 200, status: 'Processing', origin: 'Denmark', value: '€350,000' },
  ]);

  const Navigation = () => (
    <nav className="fixed top-0 w-full bg-slate-900 bg-opacity-95 backdrop-blur-sm z-50 border-b border-slate-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg">
              <Globe className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <div className="text-white font-bold text-sm">TPD.GlobalTradeSoln</div>
              <div className="text-amber-400 text-xs font-semibold">Pushpaka Dashanana</div>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <button onClick={() => setCurrentView('landing')} className={`${currentView === 'landing' ? 'text-amber-400' : 'text-slate-300'} hover:text-amber-400 transition font-medium`}>Home</button>
            <button onClick={() => setCurrentView('dashboard')} className={`${currentView === 'dashboard' ? 'text-amber-400' : 'text-slate-300'} hover:text-amber-400 transition font-medium`}>Dashboard</button>
            <button className="text-slate-300 hover:text-amber-400 transition font-medium">Services</button>
            <button className="text-slate-300 hover:text-amber-400 transition font-medium">About</button>
            <button className="text-slate-300 hover:text-amber-400 transition font-medium">Contact</button>
          </div>

          <button onClick={() => setCurrentView('dashboard')} className="hidden md:block bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 px-6 py-2 rounded-lg font-semibold hover:from-amber-400 hover:to-amber-500 transition shadow-lg shadow-amber-500/30 transform hover:scale-105">
            Get Started
          </button>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          <div className="px-4 py-3 space-y-3">
            <button onClick={() => { setCurrentView('landing'); setMobileMenuOpen(false); }} className="block w-full text-left text-slate-300 hover:text-amber-400 py-2 font-medium">Home</button>
            <button onClick={() => { setCurrentView('dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left text-slate-300 hover:text-amber-400 py-2 font-medium">Dashboard</button>
            <button className="block w-full text-left text-slate-300 hover:text-amber-400 py-2 font-medium">Services</button>
            <button className="block w-full text-left text-slate-300 hover:text-amber-400 py-2 font-medium">About</button>
            <button className="block w-full text-left text-slate-300 hover:text-amber-400 py-2 font-medium">Contact</button>
          </div>
        </div>
      )}
    </nav>
  );

  const LandingPage = () => (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900 via-slate-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(6, 182, 212, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(251, 191, 36, 0.15) 0%, transparent 50%)'
        }}></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="mb-8 inline-block">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-amber-500/50 animate-pulse">
              <Ship className="w-14 h-14 text-slate-900" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
            TPD.GlobalTradeSoln
          </h1>
          <p className="text-2xl md:text-3xl text-amber-400 mb-6 font-light">
            Trusted International Export Partner
          </p>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience seamless CRP/ERP solutions with complete transparency. We transform your global trade operations through innovative client makeover services and comprehensive import-export management.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setCurrentView('dashboard')} className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:from-amber-400 hover:to-amber-500 transition transform hover:scale-105 shadow-xl shadow-amber-500/30">
              Access Dashboard
            </button>
            <button className="bg-slate-800 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-700 transition border border-slate-600 transform hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose TPD Global?</h2>
            <p className="text-xl text-slate-400">European excellence meets global reach</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-amber-500 transition group">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition shadow-lg">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Import/Export Management</h3>
              <p className="text-slate-400 leading-relaxed">Streamline your international trade operations with our comprehensive product, goods, and services management platform.</p>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-amber-500 transition group">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition shadow-lg">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Client Makeover Services</h3>
              <p className="text-slate-400 leading-relaxed">Transform your business operations online with our expert CRP/ERP consulting and implementation services.</p>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-amber-500 transition group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Complete Transparency</h3>
              <p className="text-slate-400 leading-relaxed">Real-time tracking, detailed reporting, and full visibility into every aspect of your trade operations.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-amber-400 mb-2">15+</div>
              <div className="text-slate-400 text-lg">Years Experience</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-amber-400 mb-2">500+</div>
              <div className="text-slate-400 text-lg">Active Clients</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-amber-400 mb-2">50+</div>
              <div className="text-slate-400 text-lg">Countries Served</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-amber-400 mb-2">99.8%</div>
              <div className="text-slate-400 text-lg">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 border border-slate-700 text-center shadow-2xl">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Trade Operations?</h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">Join leading European businesses in revolutionizing international trade with transparency and efficiency.</p>
            <button onClick={() => setCurrentView('dashboard')} className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 px-10 py-4 rounded-xl font-bold text-lg hover:from-amber-400 hover:to-amber-500 transition transform hover:scale-105 shadow-xl shadow-amber-500/30">
              Start Your Journey
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-amber-400 font-bold text-lg mb-4">TPD.GlobalTradeSoln</h3>
              <p className="text-slate-400">Your trusted partner in international trade and export solutions.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><button className="hover:text-amber-400 transition">About Us</button></li>
                <li><button className="hover:text-amber-400 transition">Services</button></li>
                <li><button className="hover:text-amber-400 transition">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <p className="text-slate-400">Email: info@tpdglobal.com</p>
              <p className="text-slate-400">Phone: +31 20 123 4567</p>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-slate-800">
            <div className="text-amber-400 font-bold text-lg mb-2">The Pushpaka Dashanana</div>
            <p className="text-slate-500">© 2025 TPD.GlobalTradeSoln. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );

  const Dashboard = () => (
    <div className="min-h-screen bg-slate-900 pt-16">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 bg-slate-800 min-h-screen border-r border-slate-700 fixed left-0 top-16">
          <nav className="p-4 space-y-2">
            <button className="w-full flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 rounded-lg font-semibold shadow-lg">
              <BarChart3 className="w-5 h-5" />
              <span>Overview</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg transition">
              <Package className="w-5 h-5" />
              <span>Products</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg transition">
              <Upload className="w-5 h-5" />
              <span>Import</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg transition">
              <Download className="w-5 h-5" />
              <span>Export</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg transition">
              <Users className="w-5 h-5" />
              <span>Clients</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg transition">
              <FileText className="w-5 h-5" />
              <span>Reports</span>
            </button>
            <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-300 hover:bg-slate-700 rounded-lg transition">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
              <p className="text-slate-400">Manage your international trade operations with complete transparency</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-teal-600 to-cyan-700 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-teal-100 mb-1 text-sm">Total Products</p>
                    <h3 className="text-4xl font-bold">675</h3>
                  </div>
                  <Package className="w-10 h-10 text-teal-200" />
                </div>
                <p className="text-teal-100 text-sm">↑ 12% from last month</p>
              </div>

              <div className="bg-gradient-to-br from-amber-600 to-orange-700 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-amber-100 mb-1 text-sm">Active Clients</p>
                    <h3 className="text-4xl font-bold">48</h3>
                  </div>
                  <Users className="w-10 h-10 text-amber-200" />
                </div>
                <p className="text-amber-100 text-sm">↑ 8% from last month</p>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-blue-100 mb-1 text-sm">In Transit</p>
                    <h3 className="text-4xl font-bold">23</h3>
                  </div>
                  <TrendingUp className="w-10 h-10 text-blue-200" />
                </div>
                <p className="text-blue-100 text-sm">5 shipments this week</p>
              </div>

              <div className="bg-gradient-to-br from-purple-600 to-pink-700 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-purple-100 mb-1 text-sm">Total Value</p>
                    <h3 className="text-4xl font-bold">€1.2M</h3>
                  </div>
                  <Award className="w-10 h-10 text-purple-200" />
                </div>
                <p className="text-purple-100 text-sm">Current quarter</p>
              </div>
            </div>

            {/* Product Table */}
            <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
              <div className="p-6 border-b border-slate-700">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h2 className="text-2xl font-bold text-white">Product Catalog</h2>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:flex-initial">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input type="text" placeholder="Search products..." className="w-full sm:w-64 bg-slate-700 text-white pl-10 pr-4 py-2 rounded-lg border border-slate-600 focus:border-amber-500 focus:outline-none transition" />
                    </div>
                    <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 px-4 py-2 rounded-lg font-semibold hover:from-amber-400 hover:to-amber-500 transition flex items-center gap-2 whitespace-nowrap shadow-lg">
                      <Plus className="w-5 h-5" />
                      <span className="hidden sm:inline">Add Product</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-700">
                    <tr>
                      <th className="text-left px-6 py-4 text-slate-300 font-semibold">Product Name</th>
                      <th className="text-left px-6 py-4 text-slate-300 font-semibold">Category</th>
                      <th className="text-left px-6 py-4 text-slate-300 font-semibold">Quantity</th>
                      <th className="text-left px-6 py-4 text-slate-300 font-semibold">Origin</th>
                      <th className="text-left px-6 py-4 text-slate-300 font-semibold">Value</th>
                      <th className="text-left px-6 py-4 text-slate-300 font-semibold">Status</th>
                      <th className="text-left px-6 py-4 text-slate-300 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, idx) => (
                      <tr key={product.id} className={`border-t border-slate-700 ${idx % 2 === 0 ? 'bg-slate-800' : 'bg-slate-850'} hover:bg-slate-750 transition`}>
                        <td className="px-6 py-4 text-white font-medium">{product.name}</td>
                        <td className="px-6 py-4 text-slate-300">{product.category}</td>
                        <td className="px-6 py-4 text-slate-300">{product.quantity}</td>
                        <td className="px-6 py-4 text-slate-300">{product.origin}</td>
                        <td className="px-6 py-4 text-slate-300 font-semibold">{product.value}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            product.status === 'In Stock' ? 'bg-green-900 text-green-300 border border-green-700' :
                            product.status === 'In Transit' ? 'bg-amber-900 text-amber-300 border border-amber-700' :
                            product.status === 'Processing' ? 'bg-purple-900 text-purple-300 border border-purple-700' :
                            'bg-blue-900 text-blue-300 border border-blue-700'
                          }`}>
                            {product.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-amber-400 hover:text-amber-300 transition">
                            <Eye className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );

  return (
    <div className="font-sans antialiased">
      <Navigation />
      {currentView === 'landing' ? <LandingPage /> : <Dashboard />}
    </div>
  );
};

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<TradePlatform />);