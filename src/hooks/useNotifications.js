import { useState, useEffect, useCallback } from 'react';

export const useNotifications = () => {
  const [permission, setPermission] = useState('default');

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) {
      console.log('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      setPermission('granted');
      return true;
    }

    if (Notification.permission === 'denied') {
      setPermission('denied');
      return false;
    }

    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  }, []);

  const showNotification = useCallback((title, options = {}) => {
    if (permission !== 'granted') {
      console.log('Notification permission not granted');
      return;
    }

    const defaultOptions = {
      body: options.body || '',
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: options.tag || 'timetable-organizer',
      requireInteraction: options.requireInteraction || false,
      silent: options.silent || false,
      ...options
    };

    try {
      const notification = new Notification(title, defaultOptions);
      
      // Auto-close after 5 seconds unless it requires interaction
      if (!defaultOptions.requireInteraction) {
        setTimeout(() => {
          notification.close();
        }, 5000);
      }

      // Handle click to focus window
      notification.onclick = () => {
        window.focus();
        notification.close();
      };

      return notification;
    } catch (error) {
      console.error('Error showing notification:', error);
    }
  }, [permission]);

  const scheduleEventReminder = useCallback((event, reminderMinutes) => {
    if (permission !== 'granted' || reminderMinutes === 0) {
      return;
    }

    const now = new Date();
    const eventStart = new Date(event.start);
    const reminderTime = new Date(eventStart.getTime() - (reminderMinutes * 60 * 1000));
    
    // Don't schedule reminders for past events
    if (reminderTime <= now) {
      return;
    }

    const timeUntilReminder = reminderTime.getTime() - now.getTime();

    const timeoutId = setTimeout(() => {
      const eventTypeEmojis = {
        coaching: '📚',
        school: '🎓',
        exam: '📝',
        assignment: '📄',
        meeting: '👥',
        other: '📅'
      };

      const emoji = eventTypeEmojis[event.type] || '📅';
      
      showNotification(
        `${emoji} ${event.title}`,
        {
          body: `Starts at ${eventStart.toLocaleTimeString()}${event.location ? ` • ${event.location}` : ''}`,
          tag: `event-reminder-${event.id}`,
          requireInteraction: event.type === 'exam' || event.type === 'assignment',
          data: { eventId: event.id, eventType: event.type }
        }
      );
    }, timeUntilReminder);

    return timeoutId;
  }, [permission, showNotification]);

  const cancelScheduledReminder = useCallback((timeoutId) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }, []);

  const showUpcomingClassNotification = useCallback((events) => {
    if (permission !== 'granted' || events.length === 0) {
      return;
    }

    const nextEvent = events[0];
    const now = new Date();
    const timeUntilEvent = nextEvent.start.getTime() - now.getTime();
    const minutesUntilEvent = Math.floor(timeUntilEvent / (1000 * 60));

    if (minutesUntilEvent <= 15 && minutesUntilEvent > 0) {
      const eventTypeEmojis = {
        coaching: '📚',
        school: '🎓',
        exam: '📝',
        assignment: '📄',
        meeting: '👥',
        other: '📅'
      };

      const emoji = eventTypeEmojis[nextEvent.type] || '📅';
      
      showNotification(
        `${emoji} Class Starting Soon!`,
        {
          body: `${nextEvent.title} starts in ${minutesUntilEvent} minutes`,
          tag: 'upcoming-class',
          requireInteraction: nextEvent.type === 'exam',
          data: { eventId: nextEvent.id }
        }
      );
    }
  }, [permission, showNotification]);

  return {
    permission,
    requestPermission,
    showNotification,
    scheduleEventReminder,
    cancelScheduledReminder,
    showUpcomingClassNotification
  };
};
