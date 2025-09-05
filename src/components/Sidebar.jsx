import React from 'react';
import { Plus, Clock, Calendar, BookOpen, GraduationCap, FileText, Users } from '../mocks/lucide-react';
import { format, isToday, isTomorrow, isThisWeek, differenceInMinutes } from '../mocks/date-fns';
import './Sidebar.css';

const Sidebar = ({ upcomingEvents, onAddEvent }) => {
  const getEventIcon = (type) => {
    const icons = {
      coaching: <BookOpen size={16} />,
      school: <GraduationCap size={16} />,
      exam: <FileText size={16} />,
      assignment: <FileText size={16} />,
      meeting: <Users size={16} />,
      other: <Calendar size={16} />
    };
    return icons[type] || icons.other;
  };

  const getEventColor = (type) => {
    const colors = {
      coaching: '#e74c3c',
      school: '#3498db',
      exam: '#f39c12',
      assignment: '#9b59b6',
      meeting: '#1abc9c',
      other: '#95a5a6'
    };
    return colors[type] || colors.other;
  };

  const getTimeUntilEvent = (startTime) => {
    const now = new Date();
    const diffMinutes = differenceInMinutes(startTime, now);
    
    if (diffMinutes < 0) return 'Past';
    if (diffMinutes < 60) return `${diffMinutes}m`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h`;
    return `${Math.floor(diffMinutes / 1440)}d`;
  };

  const getRelativeDate = (date) => {
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    if (isThisWeek(date)) return format(date, 'EEEE');
    return format(date, 'MMM d');
  };

  const upcomingToday = upcomingEvents.filter(event => isToday(event.start));
  const upcomingTomorrow = upcomingEvents.filter(event => isTomorrow(event.start));
  const upcomingThisWeek = upcomingEvents.filter(event => 
    isThisWeek(event.start) && !isToday(event.start) && !isTomorrow(event.start)
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Upcoming Events</h3>
        <button 
          className="add-event-btn"
          onClick={onAddEvent}
          title="Add New Event"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="sidebar-content">
        {upcomingToday.length > 0 && (
          <div className="event-section">
            <h4 className="section-title today">Today</h4>
            {upcomingToday.map((event) => (
              <div key={event.id} className="event-item">
                <div 
                  className="event-color-bar"
                  style={{ backgroundColor: getEventColor(event.type) }}
                />
                <div className="event-content">
                  <div className="event-header">
                    <div className="event-icon">
                      {getEventIcon(event.type)}
                    </div>
                    <div className="event-time">
                      {format(event.start, 'HH:mm')}
                    </div>
                    <div className="time-until">
                      {getTimeUntilEvent(event.start)}
                    </div>
                  </div>
                  <div className="event-title">{event.title}</div>
                  {event.type && (
                    <div className="event-type">{event.type}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {upcomingTomorrow.length > 0 && (
          <div className="event-section">
            <h4 className="section-title tomorrow">Tomorrow</h4>
            {upcomingTomorrow.map((event) => (
              <div key={event.id} className="event-item">
                <div 
                  className="event-color-bar"
                  style={{ backgroundColor: getEventColor(event.type) }}
                />
                <div className="event-content">
                  <div className="event-header">
                    <div className="event-icon">
                      {getEventIcon(event.type)}
                    </div>
                    <div className="event-time">
                      {format(event.start, 'HH:mm')}
                    </div>
                    <div className="time-until">
                      {getTimeUntilEvent(event.start)}
                    </div>
                  </div>
                  <div className="event-title">{event.title}</div>
                  {event.type && (
                    <div className="event-type">{event.type}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {upcomingThisWeek.length > 0 && (
          <div className="event-section">
            <h4 className="section-title this-week">This Week</h4>
            {upcomingThisWeek.map((event) => (
              <div key={event.id} className="event-item">
                <div 
                  className="event-color-bar"
                  style={{ backgroundColor: getEventColor(event.type) }}
                />
                <div className="event-content">
                  <div className="event-header">
                    <div className="event-icon">
                      {getEventIcon(event.type)}
                    </div>
                    <div className="event-time">
                      {format(event.start, 'HH:mm')}
                    </div>
                    <div className="event-date">
                      {getRelativeDate(event.start)}
                    </div>
                  </div>
                  <div className="event-title">{event.title}</div>
                  {event.type && (
                    <div className="event-type">{event.type}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {upcomingEvents.length === 0 && (
          <div className="no-events">
            <Calendar size={48} />
            <p>No upcoming events</p>
            <button 
              className="add-first-event-btn"
              onClick={onAddEvent}
            >
              <Plus size={16} />
              Add your first event
            </button>
          </div>
        )}
      </div>

      <div className="floating-add-btn">
        <button 
          className="fab"
          onClick={onAddEvent}
          title="Add New Event"
        >
          <Plus size={24} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
