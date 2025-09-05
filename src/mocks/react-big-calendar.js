// Mock React Big Calendar for development
import React from 'react';

const Calendar = ({ 
  events, 
  startAccessor, 
  endAccessor, 
  onSelectEvent, 
  onSelectSlot,
  view,
  date,
  onNavigate,
  onView,
  eventPropGetter,
  components = {},
  ...props 
}) => {
  const handleEventClick = (event) => {
    if (onSelectEvent) {
      onSelectEvent(event);
    }
  };

  const handleDateClick = (date) => {
    if (onSelectSlot) {
      onSelectSlot({ start: date, end: new Date(date.getTime() + 60 * 60 * 1000) });
    }
  };

  const getEventStyle = (event) => {
    if (eventPropGetter) {
      return eventPropGetter(event);
    }
    return {};
  };

  const renderEvent = (event) => {
    const EventComponent = components.event || 'div';
    const style = getEventStyle(event);
    
    return (
      <EventComponent
        key={event.id}
        className="rbc-event"
        style={style}
        onClick={() => handleEventClick(event)}
      >
        {event.title}
      </EventComponent>
    );
  };

  const renderCalendarGrid = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const currentDate = date || today;
    
    // Generate calendar days
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(startOfMonth);
    startDate.setDate(startDate.getDate() - startOfMonth.getDay());
    
    const calendarDays = [];
    for (let i = 0; i < 42; i++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      calendarDays.push(day);
    }

    return (
      <div className="mock-calendar">
        <div className="calendar-header">
          <button onClick={() => onNavigate && onNavigate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}>
            ←
          </button>
          <h3>{currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
          <button onClick={() => onNavigate && onNavigate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}>
            →
          </button>
        </div>
        
        <div className="calendar-grid">
          <div className="calendar-weekdays">
            {days.map(day => (
              <div key={day} className="weekday">{day}</div>
            ))}
          </div>
          
          <div className="calendar-days">
            {calendarDays.map((day, index) => {
              const dayEvents = events.filter(event => {
                const eventStart = new Date(event[startAccessor]);
                return eventStart.toDateString() === day.toDateString();
              });
              
              const isToday = day.toDateString() === today.toDateString();
              const isCurrentMonth = day.getMonth() === currentDate.getMonth();
              
              return (
                <div
                  key={index}
                  className={`calendar-day ${isToday ? 'today' : ''} ${!isCurrentMonth ? 'other-month' : ''}`}
                  onClick={() => handleDateClick(day)}
                >
                  <div className="day-number">{day.getDate()}</div>
                  <div className="day-events">
                    {dayEvents.map(renderEvent)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="rbc-calendar" style={{ height: '100%' }}>
      {renderCalendarGrid()}
    </div>
  );
};

export { Calendar };
export const momentLocalizer = () => ({});
