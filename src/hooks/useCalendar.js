import { useState, useEffect, useCallback } from 'react';
import { differenceInMinutes, isAfter, isBefore, startOfDay, endOfDay } from '../mocks/date-fns';

export const useCalendar = (user) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  // Mock data for development (remove when Google Calendar API is configured)
  const mockEvents = [
    {
      id: '1',
      title: 'Mathematics Class',
      start: new Date(2024, 8, 5, 9, 0),
      end: new Date(2024, 8, 5, 10, 0),
      type: 'school',
      description: 'Algebra and Calculus',
      location: 'Room 101',
      reminder: 15
    },
    {
      id: '2',
      title: 'Physics Coaching',
      start: new Date(2024, 8, 5, 14, 0),
      end: new Date(2024, 8, 5, 16, 0),
      type: 'coaching',
      description: 'Mechanics and Thermodynamics',
      location: 'Coaching Center',
      reminder: 30
    },
    {
      id: '3',
      title: 'Chemistry Exam',
      start: new Date(2024, 8, 6, 10, 0),
      end: new Date(2024, 8, 6, 12, 0),
      type: 'exam',
      description: 'Organic Chemistry Final Exam',
      location: 'Exam Hall A',
      reminder: 60
    },
    {
      id: '4',
      title: 'English Assignment Due',
      start: new Date(2024, 8, 7, 23, 59),
      end: new Date(2024, 8, 8, 0, 0),
      type: 'assignment',
      description: 'Essay on Modern Literature',
      location: 'Online Submission',
      reminder: 1440
    }
  ];

  useEffect(() => {
    if (user) {
      loadEvents();
    }
  }, [user]);

  useEffect(() => {
    updateUpcomingEvents();
  }, [events]);

  const loadEvents = async () => {
    setLoading(true);
    try {
      // For now, use mock data
      // In production, this would fetch from Google Calendar API
      setEvents(mockEvents);
    } catch (error) {
      console.error('Failed to load events:', error);
    } finally {
      setLoading(false);
    }
  };

  const syncWithGoogle = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Get access token from Firebase Auth
      const token = await user.getIdToken();
      
      // Initialize Google Calendar API
      const auth = new google.auth.OAuth2();
      auth.setCredentials({ access_token: token });
      
      const calendar = google.calendar({ version: 'v3', auth });
      
      // Fetch events from Google Calendar
      const response = await calendar.events.list({
        calendarId: 'primary',
        timeMin: new Date().toISOString(),
        maxResults: 100,
        singleEvents: true,
        orderBy: 'startTime',
      });

      const googleEvents = response.data.items.map(event => ({
        id: event.id,
        title: event.summary || 'Untitled Event',
        start: new Date(event.start.dateTime || event.start.date),
        end: new Date(event.end.dateTime || event.end.date),
        type: determineEventType(event.summary || ''),
        description: event.description || '',
        location: event.location || '',
        reminder: 15,
        source: 'google'
      }));

      // Merge with local events
      const localEvents = events.filter(event => event.source !== 'google');
      setEvents([...localEvents, ...googleEvents]);
      
    } catch (error) {
      console.error('Failed to sync with Google Calendar:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const determineEventType = (title) => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('exam') || titleLower.includes('test')) return 'exam';
    if (titleLower.includes('assignment') || titleLower.includes('homework')) return 'assignment';
    if (titleLower.includes('coaching') || titleLower.includes('tutoring')) return 'coaching';
    if (titleLower.includes('meeting') || titleLower.includes('conference')) return 'meeting';
    if (titleLower.includes('class') || titleLower.includes('lecture')) return 'school';
    return 'other';
  };

  const addEvent = async (eventData) => {
    const newEvent = {
      id: Date.now().toString(),
      ...eventData,
      source: 'local'
    };

    setEvents(prev => [...prev, newEvent]);

    // In production, also save to Google Calendar
    try {
      if (user) {
        const token = await user.getIdToken();
        const auth = new google.auth.OAuth2();
        auth.setCredentials({ access_token: token });
        
        const calendar = google.calendar({ version: 'v3', auth });
        
        await calendar.events.insert({
          calendarId: 'primary',
          resource: {
            summary: eventData.title,
            description: eventData.description,
            location: eventData.location,
            start: {
              dateTime: eventData.start.toISOString(),
              timeZone: 'UTC',
            },
            end: {
              dateTime: eventData.end.toISOString(),
              timeZone: 'UTC',
            },
            reminders: {
              useDefault: false,
              overrides: [
                { method: 'popup', minutes: eventData.reminder },
              ],
            },
          },
        });
      }
    } catch (error) {
      console.error('Failed to save to Google Calendar:', error);
    }
  };

  const updateEvent = async (eventId, eventData) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, ...eventData }
        : event
    ));

    // In production, also update in Google Calendar
    try {
      if (user) {
        const token = await user.getIdToken();
        const auth = new google.auth.OAuth2();
        auth.setCredentials({ access_token: token });
        
        const calendar = google.calendar({ version: 'v3', auth });
        
        await calendar.events.update({
          calendarId: 'primary',
          eventId: eventId,
          resource: {
            summary: eventData.title,
            description: eventData.description,
            location: eventData.location,
            start: {
              dateTime: eventData.start.toISOString(),
              timeZone: 'UTC',
            },
            end: {
              dateTime: eventData.end.toISOString(),
              timeZone: 'UTC',
            },
            reminders: {
              useDefault: false,
              overrides: [
                { method: 'popup', minutes: eventData.reminder },
              ],
            },
          },
        });
      }
    } catch (error) {
      console.error('Failed to update in Google Calendar:', error);
    }
  };

  const deleteEvent = async (eventId) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));

    // In production, also delete from Google Calendar
    try {
      if (user) {
        const token = await user.getIdToken();
        const auth = new google.auth.OAuth2();
        auth.setCredentials({ access_token: token });
        
        const calendar = google.calendar({ version: 'v3', auth });
        
        await calendar.events.delete({
          calendarId: 'primary',
          eventId: eventId,
        });
      }
    } catch (error) {
      console.error('Failed to delete from Google Calendar:', error);
    }
  };

  const updateUpcomingEvents = useCallback(() => {
    const now = new Date();
    const upcoming = events
      .filter(event => isAfter(event.start, now))
      .sort((a, b) => a.start - b.start)
      .slice(0, 10);
    
    setUpcomingEvents(upcoming);
  }, [events]);

  return {
    events,
    loading,
    upcomingEvents,
    syncWithGoogle,
    addEvent,
    updateEvent,
    deleteEvent
  };
};
