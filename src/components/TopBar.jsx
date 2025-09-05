import React from 'react';
import { 
  Calendar, 
  Sync, 
  LogOut, 
  User, 
  ChevronLeft, 
  ChevronRight,
  Today
} from '../mocks/lucide-react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addMonths, subMonths, addWeeks, subWeeks, addDays, subDays } from '../mocks/date-fns';
import './TopBar.css';

const TopBar = ({ 
  user, 
  onLogout, 
  onSync, 
  isSyncing, 
  view, 
  onViewChange, 
  selectedDate, 
  onDateChange 
}) => {
  const navigateDate = (direction) => {
    let newDate;
    switch (view) {
      case 'month':
        newDate = direction === 'next' ? addMonths(selectedDate, 1) : subMonths(selectedDate, 1);
        break;
      case 'week':
        newDate = direction === 'next' ? addWeeks(selectedDate, 1) : subWeeks(selectedDate, 1);
        break;
      case 'day':
        newDate = direction === 'next' ? addDays(selectedDate, 1) : subDays(selectedDate, 1);
        break;
      default:
        newDate = selectedDate;
    }
    onDateChange(newDate);
  };

  const goToToday = () => {
    onDateChange(new Date());
  };

  const getDateRange = () => {
    switch (view) {
      case 'month':
        return format(selectedDate, 'MMMM yyyy');
      case 'week':
        const weekStart = startOfWeek(selectedDate);
        const weekEnd = endOfWeek(selectedDate);
        return `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d, yyyy')}`;
      case 'day':
        return format(selectedDate, 'EEEE, MMMM d, yyyy');
      default:
        return format(selectedDate, 'MMMM yyyy');
    }
  };

  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <div className="logo">
          <Calendar size={24} />
          <span>Timetable Organizer</span>
        </div>
        
        <div className="date-navigation">
          <button 
            className="nav-btn"
            onClick={() => navigateDate('prev')}
            title="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button 
            className="today-btn"
            onClick={goToToday}
            title="Go to Today"
          >
            <Today size={16} />
            Today
          </button>
          
          <button 
            className="nav-btn"
            onClick={() => navigateDate('next')}
            title="Next"
          >
            <ChevronRight size={20} />
          </button>
          
          <h2 className="date-range">{getDateRange()}</h2>
        </div>
      </div>

      <div className="top-bar-center">
        <div className="view-toggle">
          {['month', 'week', 'day'].map((viewType) => (
            <button
              key={viewType}
              className={`view-btn ${view === viewType ? 'active' : ''}`}
              onClick={() => onViewChange(viewType)}
            >
              {viewType.charAt(0).toUpperCase() + viewType.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="top-bar-right">
        <button 
          className={`sync-btn ${isSyncing ? 'syncing' : ''}`}
          onClick={onSync}
          disabled={isSyncing}
          title="Sync with Google Calendar"
        >
          <Sync size={18} className={isSyncing ? 'spinning' : ''} />
          {isSyncing ? 'Syncing...' : 'Sync'}
        </button>

        <div className="user-menu">
          <div className="user-info">
            <img 
              src={user.photoURL || '/default-avatar.png'} 
              alt={user.displayName}
              className="user-avatar"
            />
            <span className="user-name">{user.displayName}</span>
          </div>
          
          <button 
            className="logout-btn"
            onClick={onLogout}
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
