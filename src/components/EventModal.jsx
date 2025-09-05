import React, { useState, useEffect } from 'react';
import { X, Save, Trash2, Calendar, Clock, Tag, MapPin, FileText } from '../mocks/lucide-react';
import { format } from '../mocks/date-fns';
import './EventModal.css';

const EventModal = ({ event, selectedDate, onSave, onDelete, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start: '',
    end: '',
    type: 'other',
    location: '',
    reminder: 15
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title || '',
        description: event.description || '',
        start: format(event.start, "yyyy-MM-dd'T'HH:mm"),
        end: format(event.end, "yyyy-MM-dd'T'HH:mm"),
        type: event.type || 'other',
        location: event.location || '',
        reminder: event.reminder || 15
      });
    } else {
      const startTime = new Date(selectedDate);
      startTime.setHours(9, 0, 0, 0);
      const endTime = new Date(startTime);
      endTime.setHours(10, 0, 0, 0);
      
      setFormData({
        title: '',
        description: '',
        start: format(startTime, "yyyy-MM-dd'T'HH:mm"),
        end: format(endTime, "yyyy-MM-dd'T'HH:mm"),
        type: 'other',
        location: '',
        reminder: 15
      });
    }
  }, [event, selectedDate]);

  const eventTypes = [
    { value: 'coaching', label: 'Coaching', color: '#e74c3c' },
    { value: 'school', label: 'School', color: '#3498db' },
    { value: 'exam', label: 'Exam', color: '#f39c12' },
    { value: 'assignment', label: 'Assignment', color: '#9b59b6' },
    { value: 'meeting', label: 'Meeting', color: '#1abc9c' },
    { value: 'other', label: 'Other', color: '#95a5a6' }
  ];

  const reminderOptions = [
    { value: 0, label: 'No reminder' },
    { value: 5, label: '5 minutes before' },
    { value: 15, label: '15 minutes before' },
    { value: 30, label: '30 minutes before' },
    { value: 60, label: '1 hour before' },
    { value: 1440, label: '1 day before' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.start) {
      newErrors.start = 'Start time is required';
    }

    if (!formData.end) {
      newErrors.end = 'End time is required';
    }

    if (formData.start && formData.end) {
      const startTime = new Date(formData.start);
      const endTime = new Date(formData.end);
      
      if (endTime <= startTime) {
        newErrors.end = 'End time must be after start time';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const eventData = {
      ...formData,
      start: new Date(formData.start),
      end: new Date(formData.end)
    };

    onSave(eventData);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      onDelete(event.id);
    }
  };

  const selectedType = eventTypes.find(type => type.value === formData.type);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{event ? 'Edit Event' : 'Add New Event'}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="event-form">
          <div className="form-group">
            <label htmlFor="title">
              <FileText size={16} />
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter event title"
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="start">
                <Clock size={16} />
                Start Time *
              </label>
              <input
                type="datetime-local"
                id="start"
                name="start"
                value={formData.start}
                onChange={handleChange}
                className={errors.start ? 'error' : ''}
              />
              {errors.start && <span className="error-message">{errors.start}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="end">
                <Clock size={16} />
                End Time *
              </label>
              <input
                type="datetime-local"
                id="end"
                name="end"
                value={formData.end}
                onChange={handleChange}
                className={errors.end ? 'error' : ''}
              />
              {errors.end && <span className="error-message">{errors.end}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="type">
              <Tag size={16} />
              Event Type
            </label>
            <div className="type-selector">
              {eventTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  className={`type-option ${formData.type === type.value ? 'selected' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                  style={{ '--type-color': type.color }}
                >
                  <div className="type-color" style={{ backgroundColor: type.color }} />
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="location">
              <MapPin size={16} />
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter location (optional)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">
              <FileText size={16} />
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter event description (optional)"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="reminder">
              <Clock size={16} />
              Reminder
            </label>
            <select
              id="reminder"
              name="reminder"
              value={formData.reminder}
              onChange={handleChange}
            >
              {reminderOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="modal-actions">
            {event && (
              <button
                type="button"
                className="delete-btn"
                onClick={handleDelete}
              >
                <Trash2 size={16} />
                Delete
              </button>
            )}
            
            <div className="action-buttons">
              <button
                type="button"
                className="cancel-btn"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="save-btn"
              >
                <Save size={16} />
                {event ? 'Update' : 'Create'} Event
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
