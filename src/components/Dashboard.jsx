import React, { useState, useEffect } from 'react';
import TopBar from './TopBar';
import CalendarView from './CalendarView';
import Sidebar from './Sidebar';
import EventModal from './EventModal';
import { useCalendar } from '../hooks/useCalendar';
import { useNotifications } from '../hooks/useNotifications';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [view, setView] = useState('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const {
    events,
    loading,
    syncWithGoogle,
    addEvent,
    updateEvent,
    deleteEvent,
    upcomingEvents
  } = useCalendar(user);

  const { requestPermission, showNotification } = useNotifications();

  useEffect(() => {
    requestPermission();
  }, [requestPermission]);

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      await syncWithGoogle();
      showNotification('Calendar synced successfully!', 'success');
    } catch (error) {
      showNotification('Failed to sync calendar', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  const handleAddEvent = () => {
    setSelectedEvent(null);
    setShowEventModal(true);
  };

  const handleSaveEvent = async (eventData) => {
    try {
      if (selectedEvent) {
        await updateEvent(selectedEvent.id, eventData);
        showNotification('Event updated successfully!', 'success');
      } else {
        await addEvent(eventData);
        showNotification('Event added successfully!', 'success');
      }
      setShowEventModal(false);
    } catch (error) {
      showNotification('Failed to save event', 'error');
    }
  };

  const handleDeleteEvent = async (eventId) => {
    try {
      await deleteEvent(eventId);
      showNotification('Event deleted successfully!', 'success');
      setShowEventModal(false);
    } catch (error) {
      showNotification('Failed to delete event', 'error');
    }
  };

  return (
    <div className="dashboard">
      <TopBar
        user={user}
        onLogout={onLogout}
        onSync={handleSync}
        isSyncing={isSyncing}
        view={view}
        onViewChange={setView}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />
      
      <div className="dashboard-content">
        <Sidebar
          upcomingEvents={upcomingEvents}
          onAddEvent={handleAddEvent}
        />
        
        <main className="main-content">
          <CalendarView
            view={view}
            selectedDate={selectedDate}
            events={events}
            loading={loading}
            onEventClick={handleEventClick}
            onDateSelect={setSelectedDate}
          />
        </main>
      </div>

      {showEventModal && (
        <EventModal
          event={selectedEvent}
          selectedDate={selectedDate}
          onSave={handleSaveEvent}
          onDelete={handleDeleteEvent}
          onClose={() => setShowEventModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
