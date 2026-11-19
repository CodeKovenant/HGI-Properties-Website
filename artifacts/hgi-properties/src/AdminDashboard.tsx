import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowDownUp, ArrowLeft, ArrowRight, Building2, Check, ChevronDown, CircleHelp,
  Command, LayoutDashboard, LogOut, MapPin, MoreHorizontal, Plus, Search, SlidersHorizontal,
  Sparkles, X,
} from 'lucide-react';
import brandLogo from './assets/hgi-logo.jpeg';
import './admin.css';

type PropertyStatus = 'Available' | 'Completed' | 'Coming soon';
type PropertyCategory = 'Residences' | 'Apartments' | 'Commercial' | 'Mixed-use';

interface Property {
  id: number;
  title: string;
  location: string;
  category: PropertyCategory;
  status: PropertyStatus;
  description: string;
  imageUrl: string | null;
  units: number;
  floors: number;
  price: string | null;
  createdAt: string;
  updatedAt: string;
}

interface PropertyDraft {
  title: string;
  location: string;
  category: PropertyCategory;
  status: PropertyStatus;
  description: string;
  imageUrl: string;
  units: string;
  floors: string;
  price: string;
}

const emptyDraft: PropertyDraft = {
  title: '',
  location: '',
  category: 'Residences',
  status: 'Available',
  description: '',
  imageUrl: '',
  units: '0',
  floors: '0',
  price: '',
};

async function request<T>(path: string, key: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    ...options,
    headers: {
      Authorization: key,
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  if (!response.ok) {
    const result = await response.json() as { message?: string };
    throw new Error(result.message || `Request failed (${response.status}).`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

function encodeCredentials(username: string, password: string): string {
  const bytes = new TextEncoder().encode(`${username}:${password}`);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return `Basic ${btoa(binary)}`;
}

function AdminDashboard() {
  const [credentials, setCredentials] = useState('');
  const [username, setUsername] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [properties, setProperties] = useState<Property[]>([]);
  const [activeView, setActiveView] = useState<'Overview' | 'Properties'>('Overview');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [deletingProperty, setDeletingProperty] = useState<Property | null>(null);
  const [draft, setDraft] = useState<PropertyDraft>(emptyDraft);
  const [menuPropertyId, setMenuPropertyId] = useState<number | null>(null);

  const loadProperties = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      setProperties(await request<Property[]>('/api/admin/properties', credentials));
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : 'Properties could not be loaded.';
      setError(message);
      if (message.includes('username and password')) {
        setCredentials('');
        setUsername('');
        setUsernameInput('');
        setPasswordInput('');
      }
    } finally {
      setIsLoading(false);
    }
  }, [credentials]);

  useEffect(() => {
    if (credentials) void loadProperties();
  }, [credentials, loadProperties]);

  const filteredProperties = useMemo(() => properties.filter((property) => {
    const matchesSearch = `${property.title} ${property.location} ${property.category}`
      .toLowerCase().includes(search.trim().toLowerCase());
    return matchesSearch && (statusFilter === 'All statuses' || property.status === statusFilter);
  }), [properties, search, statusFilter]);

  const availableCount = properties.filter((property) => property.status === 'Available').length;
  const completedCount = properties.filter((property) => property.status === 'Completed').length;
  const totalUnits = properties.reduce((total, property) => total + property.units, 0);

  function openCreateModal() {
    setEditingProperty(null);
    setDraft(emptyDraft);
    setModalOpen(true);
  }

  function openEditModal(property: Property) {
    setEditingProperty(property);
    setDraft({
      title: property.title,
      location: property.location,
      category: property.category,
      status: property.status,
      description: property.description,
      imageUrl: property.imageUrl || '',
      units: String(property.units),
      floors: String(property.floors),
      price: property.price || '',
    });
    setMenuPropertyId(null);
    setModalOpen(true);
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setUsername(usernameInput.trim());
    setCredentials(encodeCredentials(usernameInput.trim(), passwordInput));
    setPasswordInput('');
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError('');
    const payload = {
      ...draft,
      imageUrl: draft.imageUrl.trim() || null,
      units: Number(draft.units),
      floors: Number(draft.floors),
      price: draft.price.trim() || null,
    };
    try {
      const saved = await request<Property>(
        editingProperty ? `/api/admin/properties/${editingProperty.id}` : '/api/admin/properties',
        credentials,
        { method: editingProperty ? 'PUT' : 'POST', body: JSON.stringify(payload) },
      );
      setProperties((current) => editingProperty
        ? current.map((property) => property.id === saved.id ? saved : property)
        : [saved, ...current]);
      setModalOpen(false);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Property could not be saved.');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!deletingProperty) return;
    setIsSaving(true);
    setError('');
    try {
      await request<void>(`/api/admin/properties/${deletingProperty.id}`, credentials, { method: 'DELETE' });
      setProperties((current) => current.filter((property) => property.id !== deletingProperty.id));
      setDeletingProperty(null);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : 'Property could not be deleted.');
      setDeletingProperty(null);
    } finally {
      setIsSaving(false);
    }
  }

  function updateDraft<K extends keyof PropertyDraft>(key: K, value: PropertyDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  if (!credentials) {
    return (
      <main className="admin-login">
        <div className="admin-login-card">
          <a className="admin-login-brand" href="/" aria-label="HGI Properties home">
            <img src={brandLogo} alt="HGI Properties" />
          </a>
          <div className="admin-login-icon"><Building2 size={22} /></div>
          <p className="admin-eyebrow">Property management</p>
          <h1>Welcome back.</h1>
          <p className="admin-login-copy">Sign in with your admin username and password to manage your developments.</p>
          <form onSubmit={handleLogin}>
            <label htmlFor="admin-username">Username</label>
            <input id="admin-username" type="text" autoComplete="username" value={usernameInput}
              onChange={(event) => setUsernameInput(event.target.value)} placeholder="Enter your username" required />
            <label htmlFor="admin-password" className="admin-password-label">Password</label>
            <input id="admin-password" type="password" autoComplete="current-password" value={passwordInput}
              onChange={(event) => setPasswordInput(event.target.value)} placeholder="Enter your password" required />
            {error && <p className="admin-inline-error" role="alert">{error}</p>}
            <button type="submit" className="admin-primary-button">Continue <ArrowRight size={16} /></button>
          </form>
          <a className="admin-back-link" href="/"><ArrowLeft size={14} /> Back to HGI Properties</a>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <a className="admin-sidebar-brand" href="/" aria-label="HGI Properties home">
          <img src={brandLogo} alt="HGI Properties" />
          <span>PROPERTY<br />MANAGEMENT</span>
        </a>
        <div className="admin-workspace">
          <span className="admin-workspace-mark">H</span>
          <span><strong>HGI Properties</strong><small>Workspace</small></span>
          <ChevronDown size={15} />
        </div>
        <p className="admin-nav-label">WORKSPACE</p>
        <nav className="admin-nav" aria-label="Admin navigation">
          <button className={activeView === 'Overview' ? 'active' : ''} onClick={() => setActiveView('Overview')}>
            <LayoutDashboard size={17} /> Overview
          </button>
          <button className={activeView === 'Properties' ? 'active' : ''} onClick={() => setActiveView('Properties')}>
            <Building2 size={17} /> Properties <span className="admin-nav-count">{properties.length}</span>
          </button>
        </nav>
        <div className="admin-sidebar-bottom">
          <a href="mailto:info@hgiproperties.co.ke"><CircleHelp size={17} /> Help &amp; support</a>
          <button onClick={() => { setCredentials(''); setUsername(''); setUsernameInput(''); setPasswordInput(''); setProperties([]); }}><LogOut size={17} /> Sign out</button>
          <div className="admin-profile">
            <span className="admin-avatar">H</span>
            <span><strong>{username || 'HGI Admin'}</strong><small>Administrator</small></span>
            <MoreHorizontal size={17} />
          </div>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb"><span>Workspace</span><span className="admin-crumb-separator">/</span><strong>{activeView}</strong></div>
          <div className="admin-topbar-actions">
            <span className="admin-date"><Sparkles size={14} /> Your portfolio, at a glance</span>
            <span className="admin-avatar admin-avatar-small">H</span>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-page-heading">
            <div>
              <p className="admin-eyebrow">{activeView === 'Overview' ? 'GOOD MORNING' : 'PORTFOLIO MANAGEMENT'}</p>
              <h1>{activeView === 'Overview' ? 'Your portfolio.' : 'Properties.'}</h1>
              <p>{activeView === 'Overview' ? 'Here’s what’s happening across your developments.' : 'Manage every development in your portfolio.'}</p>
            </div>
            <button className="admin-primary-button" onClick={openCreateModal}><Plus size={17} /> Add property</button>
          </div>

          {error && (
            <div className="admin-error-banner" role="alert">
              <span>{error}</span><button aria-label="Dismiss error" onClick={() => setError('')}><X size={16} /></button>
            </div>
          )}

          <section className="admin-stat-grid" aria-label="Portfolio summary">
            <article className="admin-stat-card"><span className="admin-stat-icon"><Building2 size={18} /></span><span className="admin-stat-label">Total properties</span><strong>{properties.length}</strong><small>Across your portfolio</small></article>
            <article className="admin-stat-card"><span className="admin-stat-icon admin-stat-icon-green"><Check size={18} /></span><span className="admin-stat-label">Available</span><strong>{availableCount}</strong><small>Currently on the market</small></article>
            <article className="admin-stat-card"><span className="admin-stat-icon admin-stat-icon-blue"><Command size={18} /></span><span className="admin-stat-label">Completed</span><strong>{completedCount}</strong><small>Ready for residents</small></article>
            <article className="admin-stat-card"><span className="admin-stat-icon admin-stat-icon-gold"><MapPin size={18} /></span><span className="admin-stat-label">Total homes</span><strong>{totalUnits.toLocaleString()}</strong><small>Units in development</small></article>
          </section>

          <section className="admin-list-panel">
            <div className="admin-list-heading">
              <div><h2>{activeView === 'Overview' ? 'Recent properties' : 'All properties'}</h2><p>{activeView === 'Overview' ? 'A quick look at your latest developments.' : `${filteredProperties.length} ${filteredProperties.length === 1 ? 'development' : 'developments'} in your portfolio`}</p></div>
              {activeView === 'Overview' && <button className="admin-text-button" onClick={() => setActiveView('Properties')}>View all <ArrowRight size={15} /></button>}
            </div>
            <div className="admin-table-toolbar">
              <label className="admin-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search properties..." /></label>
              <label className="admin-filter"><SlidersHorizontal size={15} /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All statuses</option><option>Available</option><option>Completed</option><option>Coming soon</option></select><ChevronDown size={14} /></label>
              <button className="admin-sort-button" onClick={() => setProperties((current) => [...current].reverse())} aria-label="Reverse property order"><ArrowDownUp size={15} /></button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-property-table">
                <thead><tr><th>PROPERTY</th><th>STATUS</th><th>UNITS / FLOORS</th><th>PRICE</th><th aria-label="Actions" /></tr></thead>
                <tbody>
                  {isLoading ? (
                    <tr><td colSpan={5} className="admin-table-message">Loading your properties…</td></tr>
                  ) : filteredProperties.length ? (
                    (activeView === 'Overview' ? filteredProperties.slice(0, 5) : filteredProperties).map((property) => (
                      <tr key={property.id}>
                        <td><div className="admin-property-cell">
                          {property.imageUrl ? <img className="admin-property-thumb" src={property.imageUrl} alt="" /> : <span className="admin-property-thumb admin-property-placeholder"><Building2 size={18} /></span>}
                          <span><strong>{property.title}</strong><small><MapPin size={12} /> {property.location} <i /> {property.category}</small></span>
                        </div></td>
                        <td><span className={`admin-status admin-status-${property.status.toLowerCase().replace(' ', '-')}`}><i />{property.status}</span></td>
                        <td><span className="admin-units">{property.units.toLocaleString()} units</span><small className="admin-secondary">{property.floors} floors</small></td>
                        <td><span className="admin-price">{property.price || '—'}</span></td>
                        <td className="admin-action-cell">
                          <button className="admin-row-action" aria-label={`Actions for ${property.title}`} aria-expanded={menuPropertyId === property.id} onClick={() => setMenuPropertyId(menuPropertyId === property.id ? null : property.id)}><MoreHorizontal size={18} /></button>
                          {menuPropertyId === property.id && <div className="admin-row-menu"><button onClick={() => openEditModal(property)}>Edit property</button><button className="danger" onClick={() => { setDeletingProperty(property); setMenuPropertyId(null); }}>Delete property</button></div>}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan={5} className="admin-table-message">
                      <span className="admin-empty-icon"><Building2 size={23} /></span>
                      <strong>{search || statusFilter !== 'All statuses' ? 'No matching properties' : 'Your portfolio starts here'}</strong>
                      <span>{search || statusFilter !== 'All statuses' ? 'Try adjusting your search or filters.' : 'Add a development to start building your property portfolio.'}</span>
                      {!search && statusFilter === 'All statuses' && <button className="admin-text-button" onClick={openCreateModal}><Plus size={15} /> Add your first property</button>}
                    </td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="admin-table-footer"><span>Showing <strong>{Math.min(filteredProperties.length, activeView === 'Overview' ? 5 : filteredProperties.length)}</strong> of <strong>{filteredProperties.length}</strong> properties</span><span>Updated just now <span className="admin-live-dot" /></span></div>
          </section>
          <footer className="admin-footer"><span>© 2026 HGI Properties</span><span>Made for better living <span>✦</span></span></footer>
        </div>
      </section>

      {modalOpen && (
        <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
          <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="property-form-title">
            <header><div><p className="admin-eyebrow">{editingProperty ? 'EDIT DEVELOPMENT' : 'NEW DEVELOPMENT'}</p><h2 id="property-form-title">{editingProperty ? 'Update property' : 'Add a property'}</h2></div><button className="admin-modal-close" onClick={() => setModalOpen(false)} aria-label="Close"><X size={19} /></button></header>
            <form onSubmit={handleSave}>
              <div className="admin-form-grid">
                <label className="admin-field admin-field-wide">Property name<input value={draft.title} onChange={(event) => updateDraft('title', event.target.value)} placeholder="e.g. Emerald Bay Residences" maxLength={191} required /></label>
                <label className="admin-field">Location<input value={draft.location} onChange={(event) => updateDraft('location', event.target.value)} placeholder="e.g. Westlands, Nairobi" maxLength={191} required /></label>
                <label className="admin-field">Category<select value={draft.category} onChange={(event) => updateDraft('category', event.target.value as PropertyCategory)}><option>Residences</option><option>Apartments</option><option>Commercial</option><option>Mixed-use</option></select></label>
                <label className="admin-field">Status<select value={draft.status} onChange={(event) => updateDraft('status', event.target.value as PropertyStatus)}><option>Available</option><option>Completed</option><option>Coming soon</option></select></label>
                <label className="admin-field">Starting price<input value={draft.price} onChange={(event) => updateDraft('price', event.target.value)} placeholder="e.g. From KES 8.5M" maxLength={128} /></label>
                <label className="admin-field">Number of units<input type="number" min="0" max="999999" value={draft.units} onChange={(event) => updateDraft('units', event.target.value)} required /></label>
                <label className="admin-field">Number of floors<input type="number" min="0" max="999999" value={draft.floors} onChange={(event) => updateDraft('floors', event.target.value)} required /></label>
                <label className="admin-field admin-field-wide">Image URL<input type="url" value={draft.imageUrl} onChange={(event) => updateDraft('imageUrl', event.target.value)} placeholder="https://…" /></label>
                <label className="admin-field admin-field-wide">Description<textarea value={draft.description} onChange={(event) => updateDraft('description', event.target.value)} placeholder="A short overview of this development…" maxLength={5000} rows={4} required /></label>
              </div>
              <div className="admin-modal-actions"><button type="button" className="admin-cancel-button" onClick={() => setModalOpen(false)}>Cancel</button><button type="submit" className="admin-primary-button" disabled={isSaving}>{isSaving ? 'Saving…' : editingProperty ? 'Save changes' : 'Add property'} <ArrowRight size={15} /></button></div>
            </form>
          </section>
        </div>
      )}

      {deletingProperty && (
        <div className="admin-modal-backdrop">
          <section className="admin-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title">
            <span className="admin-delete-icon"><X size={20} /></span><h2 id="delete-title">Delete this property?</h2>
            <p><strong>{deletingProperty.title}</strong> will be permanently removed from your portfolio. This action can’t be undone.</p>
            <div className="admin-modal-actions"><button className="admin-cancel-button" onClick={() => setDeletingProperty(null)}>Keep property</button><button className="admin-delete-button" disabled={isSaving} onClick={() => void handleDelete()}>{isSaving ? 'Deleting…' : 'Delete property'}</button></div>
          </section>
        </div>
      )}
    </main>
  );
}

export default AdminDashboard;
