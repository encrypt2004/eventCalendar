import React from 'react';
import { Calendar, momentLocalizer } from '../mocks/react-big-calendar';
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from '../mocks/date-fns';
import './CalendarView.css';

const localizer = momentLocalizer();

const CalendarView = ({ view, selectedDate, events, loading, onEventClick, onDateSelect }) => {
  const getEventStyle = (event) => {
    const colors = {
      coaching: '#e74c3c',
      school: '#3498db',
      exam: '#f39c12',
      assignment: '#9b59b6',
      meeting: '#1abc9c',
      other: '#95a5a6'
    };
    
    return {
      backgroundColor: colors[event.type] || colors.other,
      borderColor: colors[event.type] || colors.other,
      color: 'white',
      borderRadius: '6px',
      border: 'none',
      fontSize: '0.85rem',
      padding: '2px 6px'
    };
  };

  const CustomEvent = ({ event }) => (
    <div className="custom-event">
      <div className="event-time">
        {format(event.start, 'HH:mm')}
      </div>
      <div className="event-title">{event.title}</div>
      {event.type && (
        <div className="event-type">{event.type}</div>
      )}
    </div>
  );

  const CustomToolbar = ({ label, onNavigate, onView, view }) => (
    <div className="custom-toolbar">
      <div className="toolbar-label">{label}</div>
    </div>
  );

  const handleSelectSlot = ({ start, end }) => {
    onDateSelect(start);
  };

  const handleSelectEvent = (event) => {
    onEventClick(event);
  };

  if (loading) {
    return (
      <div className="calendar-loading">
        <div className="loading-spinner"></div>
        <p>Loading calendar...</p>
      </div>
    );
  }

  return (
    <div className="calendar-container">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: '100%' }}
        view={view}
        date={selectedDate}
        onNavigate={onDateSelect}
        onView={view}
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        selectable
        popup
        eventPropGetter={getEventStyle}
        components={{
          event: CustomEvent,
          toolbar: CustomToolbar
        }}
        views={['month', 'week', 'day']}
        step={30}
        timeslots={2}
        min={new Date(2024, 0, 1, 6, 0)}
        max={new Date(2024, 0, 1, 22, 0)}
        formats={{
          dayFormat: 'dd',
          dayHeaderFormat: 'EEEE',
          dayRangeHeaderFormat: ({ start, end }, culture, localizer) =>
            localizer.format(start, 'MMM d', culture) + ' – ' +
            localizer.format(end, 'MMM d, yyyy', culture),
          monthHeaderFormat: 'MMMM yyyy',
          timeGutterFormat: 'HH:mm',
          eventTimeRangeFormat: ({ start, end }, culture, localizer) =>
            localizer.format(start, 'HH:mm', culture) + ' – ' +
            localizer.format(end, 'HH:mm', culture)
        }}
      />
    </div>
  );
};

export default CalendarView;
