import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  FileText, 
  Coffee, 
  Settings, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  Image as ImageIcon,
  Search,
  Globe,
  Share2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut 
} from 'firebase/auth';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy,
  setDoc,
  getDoc
} from 'firebase/firestore';
import { auth, db } from '../firebase';

// Helper for operation error handling
const handleFirestoreError = (error: any, op: string, path: string) => {
  console.error(`Firestore ${op} error at ${path}:`, error);
  throw new Error(JSON.stringify({
    error: error.message,
    operationType: op,
    path,
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email
    }
  }));
};

const AdminLogin = () => {
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cafe-beige p-6">
      <div className="glass-card p-12 rounded-3xl max-w-md w-full text-center shadow-2xl">
        <span className="font-script text-5xl text-cafe-brown mb-6 block">Brew Sylhet</span>
        <h1 className="text-2xl font-serif mb-8">Admin Dashboard</h1>
        <p className="text-cafe-brown/60 mb-10 leading-relaxed">
          Access the control panel to manage your café's website content, blog, and settings.
        </p>
        <button 
          onClick={handleLogin}
          className="btn-primary w-full py-4 flex items-center justify-center gap-3 text-lg"
        >
          <Globe size={20} /> Sign in with Google
        </button>
        <p className="mt-8 text-xs text-cafe-brown/40">
          Only authorized administrators can access this area.
        </p>
      </div>
    </div>
  );
};

const DashboardOverview = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-serif">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-8 rounded-2xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><FileText size={24} /></div>
            <span className="text-xs font-bold text-green-600">+12%</span>
          </div>
          <h4 className="text-sm font-bold text-cafe-brown/50 uppercase tracking-widest mb-1">Total Posts</h4>
          <p className="text-3xl font-serif">24</p>
        </div>
        <div className="glass-card p-8 rounded-2xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-xl"><Coffee size={24} /></div>
            <span className="text-xs font-bold text-green-600">+5%</span>
          </div>
          <h4 className="text-sm font-bold text-cafe-brown/50 uppercase tracking-widest mb-1">Menu Items</h4>
          <p className="text-3xl font-serif">48</p>
        </div>
        <div className="glass-card p-8 rounded-2xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl"><Globe size={24} /></div>
            <span className="text-xs font-bold text-green-600">+1.2k</span>
          </div>
          <h4 className="text-sm font-bold text-cafe-brown/50 uppercase tracking-widest mb-1">Site Visits</h4>
          <p className="text-3xl font-serif">8.4k</p>
        </div>
      </div>
    </div>
  );
};

const BlogManagement = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState<any>({ title: '', content: '', category: 'Coffee', slug: '', imageUrl: '' });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const q = query(collection(db, 'blogPosts'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setPosts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (e) { console.error(e); }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentPost.id) {
        await updateDoc(doc(db, 'blogPosts', currentPost.id), { ...currentPost, updatedAt: new Date().toISOString() });
      } else {
        await addDoc(collection(db, 'blogPosts'), { 
          ...currentPost, 
          createdAt: new Date().toISOString(),
          author: auth.currentUser?.displayName || 'Admin'
        });
      }
      setIsEditing(false);
      setCurrentPost({ title: '', content: '', category: 'Coffee', slug: '', imageUrl: '' });
      fetchPosts();
    } catch (e) { handleFirestoreError(e, 'write', 'blogPosts'); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await deleteDoc(doc(db, 'blogPosts', id));
      fetchPosts();
    } catch (e) { handleFirestoreError(e, 'delete', `blogPosts/${id}`); }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif">Blog Management</h2>
        <button 
          onClick={() => { setIsEditing(true); setCurrentPost({ title: '', content: '', category: 'Coffee', slug: '', imageUrl: '' }); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> New Post
        </button>
      </div>

      {isEditing ? (
        <div className="glass-card p-10 rounded-2xl shadow-xl">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold">Title</label>
                <input 
                  type="text" required
                  value={currentPost.title}
                  onChange={e => setCurrentPost({...currentPost, title: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Slug</label>
                <input 
                  type="text" required
                  value={currentPost.slug}
                  onChange={e => setCurrentPost({...currentPost, slug: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold">Category</label>
                <select 
                  value={currentPost.category}
                  onChange={e => setCurrentPost({...currentPost, category: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                >
                  <option>Coffee</option>
                  <option>Lifestyle</option>
                  <option>Café Culture</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Image URL</label>
                <input 
                  type="text"
                  value={currentPost.imageUrl}
                  onChange={e => setCurrentPost({...currentPost, imageUrl: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Content (Markdown)</label>
              <textarea 
                rows={10} required
                value={currentPost.content}
                onChange={e => setCurrentPost({...currentPost, content: e.target.value})}
                className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold resize-none"
              ></textarea>
            </div>
            <div className="flex justify-end gap-4">
              <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary flex items-center gap-2"><Save size={18} /> Save Post</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="glass-card rounded-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-cafe-beige border-b border-cafe-brown/10">
              <tr>
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-widest">Title</th>
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-widest">Date</th>
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cafe-brown/10">
              {posts.map(post => (
                <tr key={post.id} className="hover:bg-cafe-beige/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{post.title}</td>
                  <td className="px-6 py-4 text-sm text-cafe-brown/60">{post.category}</td>
                  <td className="px-6 py-4 text-sm text-cafe-brown/60">{new Date(post.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => { setCurrentPost(post); setIsEditing(true); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit size={18} /></button>
                    <button onClick={() => handleDelete(post.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {posts.length === 0 && <div className="p-12 text-center text-cafe-brown/40 italic">No posts found. Create your first story!</div>}
        </div>
      )}
    </div>
  );
};

const SettingsManagement = () => {
  const [settings, setSettings] = useState<any>({
    cafeName: 'Brew Sylhet',
    tagline: 'Experience the Taste of Paris in Sylhet',
    address: 'WV4J+HWP Food Fest, Sylhet 3100',
    phone: '01342-558215',
    openingHours: 'Opens 2 PM',
    socialLinks: { instagram: '', facebook: '', whatsapp: '' }
  });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'settings', 'global'));
        if (docSnap.exists()) setSettings(docSnap.data());
      } catch (e) { console.error(e); }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'global'), settings);
      setStatus({ type: 'success', message: 'Settings saved successfully!' });
    } catch (e) { 
      setStatus({ type: 'error', message: 'Failed to save settings.' });
      handleFirestoreError(e, 'write', 'settings/global'); 
    } finally {
      setSaving(false);
      setTimeout(() => setStatus(null), 3000);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-serif">Site Settings</h2>
      <div className="glass-card p-10 rounded-2xl shadow-xl">
        <form onSubmit={handleSave} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-serif border-b border-cafe-brown/10 pb-2">General Info</h3>
              <div className="space-y-2">
                <label className="text-sm font-bold">Café Name</label>
                <input 
                  type="text"
                  value={settings.cafeName}
                  onChange={e => setSettings({...settings, cafeName: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Tagline</label>
                <input 
                  type="text"
                  value={settings.tagline}
                  onChange={e => setSettings({...settings, tagline: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-serif border-b border-cafe-brown/10 pb-2">Contact Details</h3>
              <div className="space-y-2">
                <label className="text-sm font-bold">Address</label>
                <input 
                  type="text"
                  value={settings.address}
                  onChange={e => setSettings({...settings, address: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Phone</label>
                <input 
                  type="text"
                  value={settings.phone}
                  onChange={e => setSettings({...settings, phone: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-cafe-brown/10">
            {status && (
              <div className={`flex items-center gap-2 text-sm font-bold ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                {status.message}
              </div>
            )}
            <button 
              type="submit" 
              disabled={saving}
              className="btn-primary ml-auto flex items-center gap-2"
            >
              <Save size={18} /> {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MenuManagement = () => {
  const [items, setItems] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>({ name: '', price: '', category: 'Coffee', description: '', imageUrl: '', isFeatured: false });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const q = query(collection(db, 'menuItems'), orderBy('category'));
      const snap = await getDocs(q);
      setItems(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (e) { console.error(e); }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentItem.id) {
        await updateDoc(doc(db, 'menuItems', currentItem.id), currentItem);
      } else {
        await addDoc(collection(db, 'menuItems'), currentItem);
      }
      setIsEditing(false);
      fetchItems();
    } catch (e) { handleFirestoreError(e, 'write', 'menuItems'); }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await deleteDoc(doc(db, 'menuItems', id));
      fetchItems();
    } catch (e) { handleFirestoreError(e, 'delete', `menuItems/${id}`); }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif">Menu Management</h2>
        <button 
          onClick={() => { setIsEditing(true); setCurrentItem({ name: '', price: '', category: 'Coffee', description: '', imageUrl: '', isFeatured: false }); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Add Item
        </button>
      </div>

      {isEditing ? (
        <div className="glass-card p-10 rounded-2xl shadow-xl">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold">Item Name</label>
                <input 
                  type="text" required
                  value={currentItem.name}
                  onChange={e => setCurrentItem({...currentItem, name: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Price (e.g., ৳320)</label>
                <input 
                  type="text" required
                  value={currentItem.price}
                  onChange={e => setCurrentItem({...currentItem, price: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold">Category</label>
                <select 
                  value={currentItem.category}
                  onChange={e => setCurrentItem({...currentItem, category: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                >
                  <option>Coffee</option>
                  <option>Pastry</option>
                  <option>Beverage</option>
                  <option>Dessert</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Image URL</label>
                <input 
                  type="text"
                  value={currentItem.imageUrl}
                  onChange={e => setCurrentItem({...currentItem, imageUrl: e.target.value})}
                  className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Description</label>
              <textarea 
                rows={3}
                value={currentItem.description}
                onChange={e => setCurrentItem({...currentItem, description: e.target.value})}
                className="w-full bg-cafe-beige/50 border border-cafe-brown/10 px-4 py-2 rounded-xl focus:outline-none focus:border-cafe-gold resize-none"
              ></textarea>
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="isFeatured"
                checked={currentItem.isFeatured}
                onChange={e => setCurrentItem({...currentItem, isFeatured: e.target.checked})}
                className="w-4 h-4 text-cafe-gold"
              />
              <label htmlFor="isFeatured" className="text-sm font-bold">Feature on Home Page</label>
            </div>
            <div className="flex justify-end gap-4">
              <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary flex items-center gap-2"><Save size={18} /> Save Item</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="glass-card rounded-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-cafe-beige border-b border-cafe-brown/10">
              <tr>
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-widest">Name</th>
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-widest">Price</th>
                <th className="px-6 py-4 text-sm font-bold uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cafe-brown/10">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-cafe-beige/30 transition-colors">
                  <td className="px-6 py-4 font-medium">{item.name}</td>
                  <td className="px-6 py-4 text-sm text-cafe-brown/60">{item.category}</td>
                  <td className="px-6 py-4 text-sm text-cafe-brown/60">{item.price}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit size={18} /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <div className="p-12 text-center text-cafe-brown/40 italic">No items found. Add your first coffee or pastry!</div>}
        </div>
      )}
    </div>
  );
};

const Admin = ({ user }: { user: any }) => {
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return <AdminLogin />;

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const navItems = [
    { name: 'Overview', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Blog', path: '/admin/blog', icon: <FileText size={20} /> },
    { name: 'Menu', path: '/admin/menu', icon: <Coffee size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-cafe-beige flex pt-20">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-cafe-brown/10 hidden md:block">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-cafe-brown text-cafe-cream flex items-center justify-center font-bold">
              {user.displayName?.[0] || 'A'}
            </div>
            <div>
              <p className="text-sm font-bold leading-none mb-1">{user.displayName || 'Admin'}</p>
              <p className="text-xs text-cafe-brown/40">Administrator</p>
            </div>
          </div>
          <nav className="space-y-2">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${location.pathname === item.path ? 'bg-cafe-brown text-cafe-cream shadow-lg' : 'text-cafe-brown/60 hover:bg-cafe-beige hover:text-cafe-brown'}`}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="absolute bottom-8 left-8 right-8">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 md:p-12 overflow-y-auto">
        <Routes>
          <Route index element={<DashboardOverview />} />
          <Route path="blog" element={<BlogManagement />} />
          <Route path="menu" element={<MenuManagement />} />
          <Route path="settings" element={<SettingsManagement />} />
        </Routes>
      </main>
    </div>
  );
};

export default Admin;
