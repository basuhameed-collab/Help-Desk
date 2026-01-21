import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL =  'http://localhost:5000';

function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    fetchIssues();
  }, [filterStatus]);

  const fetchIssues = async () => {
    try {
      setLoading(true);
      const url = filterStatus === 'All' 
        ? `${API_BASE_URL}/api/issues`
        : `${API_BASE_URL}/api/issues?status=${filterStatus}`;
      
      const response = await axios.get(url);
      let sortedIssues = [...response.data];
      
      if (sortBy === 'priority') {
        const priorityOrder = { High: 1, Medium: 2, Low: 3 };
        sortedIssues.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
      }
      
      setIssues(sortedIssues);
    } catch (error) {
      console.error('Error fetching issues:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await axios.put(`${API_BASE_URL}/api/issues/${id}`, { status: newStatus });
      setIssues(issues.map(issue => 
        issue.id === id ? { ...issue, status: newStatus } : issue
      ));
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handlePriorityChange = async (id, newPriority) => {
    setUpdatingId(id);
    try {
      await axios.put(`${API_BASE_URL}/api/issues/${id}`, { priority: newPriority });
      setIssues(issues.map(issue => 
        issue.id === id ? { ...issue, priority: newPriority } : issue
      ));
    } catch (error) {
      console.error('Error updating priority:', error);
      alert('Failed to update priority');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this issue?')) return;
    
    setDeletingId(id);
    try {
      await axios.delete(`${API_BASE_URL}/api/issues/${id}`);
      setIssues(issues.filter(issue => issue.id !== id));
    } catch (error) {
      console.error('Error deleting issue:', error);
      alert('Failed to delete issue');
    } finally {
      setDeletingId(null);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'status-open';
      case 'In Progress': return 'status-in-progress';
      case 'Resolved': return 'status-resolved';
      default: return '';
    }
  };

  const openIssuesCount = issues.filter(issue => issue.status === 'Open').length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 Mini Helpdesk System</h1>
        <div className="stats">
          <span className="stat-item">Total Issues: {issues.length}</span>
          <span className="stat-item open-issues">Open Issues: {openIssuesCount}</span>
        </div>
      </header>

      <div className="controls">
        <div className="filter-section">
          <label>
            Filter by Status:
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="All">All</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </label>
          
          <label>
            Sort by:
            <select 
              value={sortBy} 
              onChange={(e) => {
                setSortBy(e.target.value);
                if (e.target.value === 'priority') {
                  const priorityOrder = { High: 1, Medium: 2, Low: 3 };
                  const sorted = [...issues].sort((a, b) => 
                    priorityOrder[a.priority] - priorityOrder[b.priority]
                  );
                  setIssues(sorted);
                }
              }}
              className="sort-select"
            >
              <option value="">None</option>
              <option value="priority">Priority</option>
            </select>
          </label>
        </div>
      </div>

      <main className="main-content">
        {loading ? (
          <div className="loader">
            <div className="spinner"></div>
            <p>Loading issues...</p>
          </div>
        ) : issues.length === 0 ? (
          <div className="no-issues">
            <p>No issues found. 🎉</p>
          </div>
        ) : (
          <div className="issues-grid">
            {issues.map(issue => (
              <div key={issue.id} className="issue-card">
                <div className="issue-header">
                  <h3 className="issue-title">{issue.title}</h3>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(issue.id)}
                    disabled={deletingId === issue.id}
                  >
                    {deletingId === issue.id ? 'Deleting...' : '🗑️'}
                  </button>
                </div>
                
                <p className="issue-description">{issue.description}</p>
                <p className="issue-reporter">Reported by: {issue.reportedBy}</p>
                
                <div className="issue-details">
                  <div className="detail-item">
                    <span className="detail-label">Priority:</span>
                    <span className={`priority-badge ${getPriorityColor(issue.priority)}`}>
                      {issue.priority}
                    </span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Status:</span>
                    <span className={`status-badge ${getStatusColor(issue.status)}`}>
                      {issue.status}
                    </span>
                  </div>
                </div>
                
                <div className="issue-controls">
                  <div className="control-group">
                    <label>Update Status:</label>
                    <select
                      value={issue.status}
                      onChange={(e) => handleStatusChange(issue.id, e.target.value)}
                      disabled={updatingId === issue.id}
                      className="status-select"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>
                  
                  <div className="control-group">
                    <label>Update Priority:</label>
                    <select
                      value={issue.priority}
                      onChange={(e) => handlePriorityChange(issue.id, e.target.value)}
                      disabled={updatingId === issue.id}
                      className="priority-select"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                  
                  {updatingId === issue.id && (
                    <span className="saving-text">Saving...</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;