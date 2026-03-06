import { useState, useCallback } from 'react'
import { seedEvents, seedBlogs } from '../data/seedData'

function getOrSeed(key, seed) {
  const stored = localStorage.getItem(key)
  if (stored) return JSON.parse(stored)
  localStorage.setItem(key, JSON.stringify(seed))
  return seed
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

export function useEvents() {
  const [events, setEvents] = useState(() => getOrSeed('madrasa_events', seedEvents))

  const addEvent = useCallback((event) => {
    const newEvent = { ...event, id: Date.now().toString(), createdAt: Date.now() }
    setEvents(prev => {
      const updated = [newEvent, ...prev]
      save('madrasa_events', updated)
      return updated
    })
  }, [])

  const updateEvent = useCallback((id, event) => {
    setEvents(prev => {
      const updated = prev.map(e => e.id === id ? { ...e, ...event } : e)
      save('madrasa_events', updated)
      return updated
    })
  }, [])

  const deleteEvent = useCallback((id) => {
    setEvents(prev => {
      const updated = prev.filter(e => e.id !== id)
      save('madrasa_events', updated)
      return updated
    })
  }, [])

  return { events, addEvent, updateEvent, deleteEvent }
}

export function useBlogs() {
  const [blogs, setBlogs] = useState(() => getOrSeed('madrasa_blogs', seedBlogs))

  const addBlog = useCallback((blog) => {
    const newBlog = { ...blog, id: Date.now().toString(), createdAt: Date.now() }
    setBlogs(prev => {
      const updated = [newBlog, ...prev]
      save('madrasa_blogs', updated)
      return updated
    })
  }, [])

  const updateBlog = useCallback((id, blog) => {
    setBlogs(prev => {
      const updated = prev.map(b => b.id === id ? { ...b, ...blog } : b)
      save('madrasa_blogs', updated)
      return updated
    })
  }, [])

  const deleteBlog = useCallback((id) => {
    setBlogs(prev => {
      const updated = prev.filter(b => b.id !== id)
      save('madrasa_blogs', updated)
      return updated
    })
  }, [])

  return { blogs, addBlog, updateBlog, deleteBlog }
}
