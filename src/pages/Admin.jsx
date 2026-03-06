import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Eye, EyeSlash, PencilSimple, Trash, SignOut, Plus, X, Check } from '@phosphor-icons/react'
import CircularLogo from '../components/ui/CircularLogo'
import { useEvents, useBlogs } from '../hooks/useCMS'

const ADMIN_PW = 'madrasa2025'
const SESSION_KEY = 'madrasa_admin_session'
const LANG_TABS = ['en', 'ur', 'ro']
const LANG_LABELS = { en: 'EN', ur: 'اردو', ro: 'Roman' }

function MLInput({ label, value = {}, onChange, type = 'text', rows }) {
  const [tab, setTab] = useState('en')
  const Tag = rows ? 'textarea' : 'input'
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <label className="font-body text-[12px] font-medium text-charcoal tracking-[0.05em]">{label}</label>
        <div className="flex gap-1">
          {LANG_TABS.map(l => (
            <button
              key={l}
              type="button"
              onClick={() => setTab(l)}
              className={`px-2.5 py-1 font-body text-[10px] tracking-[0.08em] border transition-colors duration-200 ${tab === l ? 'bg-forest text-white border-forest' : 'border-line text-mid hover:border-green'}`}
              style={{ borderRadius: '2px' }}
            >
              {LANG_LABELS[l]}
            </button>
          ))}
        </div>
      </div>
      <Tag
        type={type}
        value={value[tab] || ''}
        onChange={e => onChange({ ...value, [tab]: e.target.value })}
        rows={rows}
        className="w-full px-3 py-2.5 font-body text-[13px] font-light border border-line focus:border-green focus:outline-none bg-white transition-colors duration-200"
        style={{ borderRadius: '2px', resize: rows ? 'vertical' : undefined, direction: tab === 'ur' ? 'rtl' : 'ltr' }}
      />
    </div>
  )
}

function LoginScreen({ onLogin }) {
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (pw === ADMIN_PW) {
      localStorage.setItem(SESSION_KEY, '1')
      onLogin()
    } else {
      setErr(true)
      setTimeout(() => setErr(false), 2500)
    }
  }

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-6 pt-[72px]">
      <div className="w-full max-w-[400px]">
        <div className="flex justify-center mb-8">
          <CircularLogo variant="dark" size={56} />
        </div>
        <div className="bg-white border border-line p-8" style={{ borderRadius: '2px' }}>
          <span className="block w-[40px] h-px bg-gold mb-5" />
          <h1 className="font-display font-light text-[28px] text-charcoal mb-1">Admin Login</h1>
          <p className="font-body text-[13px] font-light text-mid mb-7">Shahidul Uloom CMS</p>
          <form onSubmit={handleSubmit}>
            <div className="relative mb-4">
              <input
                type={show ? 'text' : 'password'}
                value={pw}
                onChange={e => setPw(e.target.value)}
                placeholder="Password"
                className={`w-full px-4 py-3 pr-12 font-body text-[14px] border focus:outline-none transition-colors duration-200 ${err ? 'border-red-400 bg-red-50' : 'border-line focus:border-green'}`}
                style={{ borderRadius: '2px' }}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-mid hover:text-charcoal transition-colors"
              >
                {show ? <EyeSlash size={18} weight="regular" /> : <Eye size={18} weight="regular" />}
              </button>
            </div>
            {err && <p className="font-body text-[12px] text-red-500 mb-3">Incorrect password.</p>}
            <button
              type="submit"
              className="w-full py-3 bg-forest text-white font-body text-[12px] tracking-[0.12em] uppercase hover:bg-green transition-colors duration-300"
              style={{ borderRadius: '2px' }}
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

function EventForm({ initial = {}, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || {},
    description: initial.description || {},
    date: initial.date || '',
    time: initial.time || '',
    category: initial.category || 'community',
    location: initial.location || '',
  })
  return (
    <form onSubmit={e => { e.preventDefault(); onSave(form) }} className="space-y-3">
      <MLInput label="Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
      <MLInput label="Description" value={form.description} onChange={v => setForm(p => ({ ...p, description: v }))} rows={3} />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-body text-[12px] font-medium text-charcoal mb-1.5">Date</label>
          <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
            className="w-full px-3 py-2.5 font-body text-[13px] border border-line focus:border-green focus:outline-none" style={{ borderRadius: '2px' }} />
        </div>
        <div>
          <label className="block font-body text-[12px] font-medium text-charcoal mb-1.5">Time</label>
          <input type="time" value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
            className="w-full px-3 py-2.5 font-body text-[13px] border border-line focus:border-green focus:outline-none" style={{ borderRadius: '2px' }} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-body text-[12px] font-medium text-charcoal mb-1.5">Category</label>
          <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
            className="w-full px-3 py-2.5 font-body text-[13px] border border-line focus:border-green focus:outline-none" style={{ borderRadius: '2px' }}>
            {['eid', 'milad', 'academic', 'sports', 'community'].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-body text-[12px] font-medium text-charcoal mb-1.5">Location</label>
          <input value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} placeholder="e.g. Madrasa Hall"
            className="w-full px-3 py-2.5 font-body text-[13px] border border-line focus:border-green focus:outline-none" style={{ borderRadius: '2px' }} />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex items-center gap-1.5 px-5 py-2.5 bg-forest text-white font-body text-[11px] tracking-[0.1em] uppercase" style={{ borderRadius: '2px' }}>
          <Check size={14} weight="regular" /> Save
        </button>
        <button type="button" onClick={onCancel} className="flex items-center gap-1.5 px-5 py-2.5 border border-line text-mid font-body text-[11px] tracking-[0.1em] uppercase hover:border-green hover:text-forest transition-colors" style={{ borderRadius: '2px' }}>
          <X size={14} weight="regular" /> Cancel
        </button>
      </div>
    </form>
  )
}

function BlogForm({ initial = {}, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || {},
    excerpt: initial.excerpt || {},
    body: initial.body || {},
    category: initial.category || {},
    date: initial.date || new Date().toISOString().split('T')[0],
    readTime: initial.readTime || '5',
    imageUrl: initial.imageUrl || '',
  })
  return (
    <form onSubmit={e => { e.preventDefault(); onSave(form) }} className="space-y-3">
      <MLInput label="Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
      <MLInput label="Excerpt" value={form.excerpt} onChange={v => setForm(p => ({ ...p, excerpt: v }))} rows={2} />
      <MLInput label="Body" value={form.body} onChange={v => setForm(p => ({ ...p, body: v }))} rows={5} />
      <MLInput label="Category" value={form.category} onChange={v => setForm(p => ({ ...p, category: v }))} />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-body text-[12px] font-medium text-charcoal mb-1.5">Date</label>
          <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
            className="w-full px-3 py-2.5 font-body text-[13px] border border-line focus:border-green focus:outline-none" style={{ borderRadius: '2px' }} />
        </div>
        <div>
          <label className="block font-body text-[12px] font-medium text-charcoal mb-1.5">Read Time (min)</label>
          <input type="number" value={form.readTime} onChange={e => setForm(p => ({ ...p, readTime: e.target.value }))}
            className="w-full px-3 py-2.5 font-body text-[13px] border border-line focus:border-green focus:outline-none" style={{ borderRadius: '2px' }} />
        </div>
      </div>
      <div>
        <label className="block font-body text-[12px] font-medium text-charcoal mb-1.5">Image URL</label>
        <input value={form.imageUrl} onChange={e => setForm(p => ({ ...p, imageUrl: e.target.value }))} placeholder="https://..."
          className="w-full px-3 py-2.5 font-body text-[13px] border border-line focus:border-green focus:outline-none" style={{ borderRadius: '2px' }} />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex items-center gap-1.5 px-5 py-2.5 bg-forest text-white font-body text-[11px] tracking-[0.1em] uppercase" style={{ borderRadius: '2px' }}>
          <Check size={14} weight="regular" /> Save
        </button>
        <button type="button" onClick={onCancel} className="flex items-center gap-1.5 px-5 py-2.5 border border-line text-mid font-body text-[11px] tracking-[0.1em] uppercase hover:border-green hover:text-forest transition-colors" style={{ borderRadius: '2px' }}>
          <X size={14} weight="regular" /> Cancel
        </button>
      </div>
    </form>
  )
}

function AdminPanel({ onLogout }) {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents()
  const { blogs, addBlog, updateBlog, deleteBlog } = useBlogs()
  const [activeTab, setActiveTab] = useState('events')
  const [editingEvent, setEditingEvent] = useState(null)
  const [addingEvent, setAddingEvent] = useState(false)
  const [editingBlog, setEditingBlog] = useState(null)
  const [addingBlog, setAddingBlog] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY)
    onLogout()
  }

  return (
    <div className="min-h-screen bg-base pt-[72px]">
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="block w-[40px] h-px bg-gold mb-4" />
            <h1 className="font-display font-light text-[36px] text-charcoal">Admin Panel</h1>
            <p className="font-body font-light text-[13px] text-mid">Content Management System</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 border border-line text-mid font-body text-[11px] tracking-[0.1em] uppercase hover:border-green hover:text-forest transition-colors"
            style={{ borderRadius: '2px' }}
          >
            <SignOut size={15} weight="regular" /> Sign Out
          </button>
        </div>

        <div className="flex gap-1 mb-8 border-b border-line">
          {['events', 'blogs'].map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-6 py-3 font-body text-[12px] tracking-[0.1em] uppercase border-b-2 -mb-px transition-colors duration-200 ${activeTab === t ? 'border-forest text-forest' : 'border-transparent text-mid hover:text-charcoal'}`}
            >
              {t === 'events' ? 'Events' : 'Blog Posts'}
            </button>
          ))}
        </div>

        {activeTab === 'events' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-light text-[24px] text-charcoal">{events.length} Events</h2>
              {!addingEvent && (
                <button onClick={() => setAddingEvent(true)}
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-green text-white font-body text-[11px] tracking-[0.1em] uppercase hover:bg-forest transition-colors"
                  style={{ borderRadius: '2px' }}>
                  <Plus size={14} weight="regular" /> Add Event
                </button>
              )}
            </div>
            {addingEvent && (
              <div className="mb-6 p-6 bg-white border border-line" style={{ borderRadius: '2px' }}>
                <p className="font-body text-[11px] tracking-[0.1em] uppercase text-mid mb-5">New Event</p>
                <EventForm onSave={data => { addEvent(data); setAddingEvent(false) }} onCancel={() => setAddingEvent(false)} />
              </div>
            )}
            <div className="space-y-3">
              {events.map(event => (
                <div key={event.id} className="bg-white border border-line" style={{ borderRadius: '2px' }}>
                  {editingEvent === event.id ? (
                    <div className="p-6">
                      <EventForm initial={event}
                        onSave={data => { updateEvent(event.id, data); setEditingEvent(null) }}
                        onCancel={() => setEditingEvent(null)} />
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 p-4">
                      <div className="flex-1 min-w-0">
                        <p className="font-body text-[14px] font-medium text-charcoal truncate">{event.title?.en || 'Untitled'}</p>
                        <p className="font-body text-[12px] font-light text-mid">{event.date} · {event.category}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => setEditingEvent(event.id)} className="p-2 border border-line text-mid hover:border-green hover:text-forest transition-colors" style={{ borderRadius: '2px' }}>
                          <PencilSimple size={15} weight="regular" />
                        </button>
                        <button onClick={() => { if (window.confirm('Delete this event?')) deleteEvent(event.id) }} className="p-2 border border-line text-mid hover:border-red-400 hover:text-red-500 transition-colors" style={{ borderRadius: '2px' }}>
                          <Trash size={15} weight="regular" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'blogs' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-light text-[24px] text-charcoal">{blogs.length} Blog Posts</h2>
              {!addingBlog && (
                <button onClick={() => setAddingBlog(true)}
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-green text-white font-body text-[11px] tracking-[0.1em] uppercase hover:bg-forest transition-colors"
                  style={{ borderRadius: '2px' }}>
                  <Plus size={14} weight="regular" /> Add Post
                </button>
              )}
            </div>
            {addingBlog && (
              <div className="mb-6 p-6 bg-white border border-line" style={{ borderRadius: '2px' }}>
                <p className="font-body text-[11px] tracking-[0.1em] uppercase text-mid mb-5">New Blog Post</p>
                <BlogForm onSave={data => { addBlog(data); setAddingBlog(false) }} onCancel={() => setAddingBlog(false)} />
              </div>
            )}
            <div className="space-y-3">
              {blogs.map(blog => (
                <div key={blog.id} className="bg-white border border-line" style={{ borderRadius: '2px' }}>
                  {editingBlog === blog.id ? (
                    <div className="p-6">
                      <BlogForm initial={blog}
                        onSave={data => { updateBlog(blog.id, data); setEditingBlog(null) }}
                        onCancel={() => setEditingBlog(null)} />
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 p-4">
                      {blog.imageUrl && <img src={blog.imageUrl} alt="" className="w-12 h-12 object-cover shrink-0" style={{ borderRadius: '2px' }} />}
                      <div className="flex-1 min-w-0">
                        <p className="font-body text-[14px] font-medium text-charcoal truncate">{blog.title?.en || 'Untitled'}</p>
                        <p className="font-body text-[12px] font-light text-mid">{blog.date} · {blog.readTime} min read</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => setEditingBlog(blog.id)} className="p-2 border border-line text-mid hover:border-green hover:text-forest transition-colors" style={{ borderRadius: '2px' }}>
                          <PencilSimple size={15} weight="regular" />
                        </button>
                        <button onClick={() => { if (window.confirm('Delete this post?')) deleteBlog(blog.id) }} className="p-2 border border-line text-mid hover:border-red-400 hover:text-red-500 transition-colors" style={{ borderRadius: '2px' }}>
                          <Trash size={15} weight="regular" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Admin({ t, lang }) {
  const [loggedIn, setLoggedIn] = useState(() => !!localStorage.getItem(SESSION_KEY))
  return (
    <>
      <Helmet><title>Admin — Shahidul Uloom</title></Helmet>
      {loggedIn
        ? <AdminPanel onLogout={() => setLoggedIn(false)} />
        : <LoginScreen onLogin={() => setLoggedIn(true)} />
      }
    </>
  )
}
