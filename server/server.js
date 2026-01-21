const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory data store
let issues = [
  { id: 1, title: "Internet not working", description: "WiFi disconnects frequently", priority: "High", status: "Open", reportedBy: "Alice" },
  { id: 2, title: "AC not cooling", description: "Meeting room AC not functioning", priority: "Medium", status: "In Progress", reportedBy: "Bob" },
  { id: 3, title: "Printer paper jam", description: "Printer in room 301 has paper stuck", priority: "Medium", status: "Open", reportedBy: "Charlie" },
  { id: 4, title: "Software license expired", description: "Adobe Creative Suite needs renewal", priority: "High", status: "Open", reportedBy: "Diana" },
  { id: 5, title: "Keyboard not working", description: "Some keys not responding on desktop", priority: "Low", status: "Resolved", reportedBy: "Eve" },
  { id: 6, title: "Monitor flickering", description: "Screen flickers intermittently", priority: "Medium", status: "In Progress", reportedBy: "Frank" },
  { id: 7, title: "Email access issue", description: "Cannot send emails externally", priority: "High", status: "Open", reportedBy: "Grace" },
  { id: 8, title: "VPN connection failed", description: "Unable to connect to company VPN", priority: "High", status: "In Progress", reportedBy: "Henry" },
  { id: 9, title: "Phone line dead", description: "Desk phone has no dial tone", priority: "Medium", status: "Open", reportedBy: "Ivy" },
  { id: 10, title: "Projector bulb replacement", description: "Conference room projector is dim", priority: "Low", status: "Resolved", reportedBy: "Jack" },
  { id: 11, title: "Server slow response", description: "Application server responding slowly", priority: "High", status: "In Progress", reportedBy: "Karen" },
  { id: 12, title: "Mouse not working", description: "Wireless mouse disconnects", priority: "Low", status: "Open", reportedBy: "Leo" },
  { id: 13, title: "Software installation needed", description: "Need Visual Studio Code installed", priority: "Medium", status: "Open", reportedBy: "Mona" },
  { id: 14, title: "Network drive access", description: "Cannot access shared drive", priority: "High", status: "Resolved", reportedBy: "Nathan" },
  { id: 15, title: "Website blocked", description: "Legitimate website blocked by firewall", priority: "Medium", status: "Open", reportedBy: "Olivia" },
  { id: 16, title: "Headset microphone issue", description: "Microphone not working on headset", priority: "Low", status: "In Progress", reportedBy: "Paul" },
  { id: 17, title: "Air conditioner too cold", description: "Office temperature very low", priority: "Medium", status: "Open", reportedBy: "Quinn" },
  { id: 18, title: "Door access card not working", description: "Cannot access server room", priority: "High", status: "Resolved", reportedBy: "Rachel" },
  { id: 19, title: "Webcam not detected", description: "Video conferencing webcam not found", priority: "Medium", status: "Open", reportedBy: "Sam" },
  { id: 20, title: "Desk chair adjustment", description: "Chair height adjustment broken", priority: "Low", status: "In Progress", reportedBy: "Tom" }
];

// Get all issues
app.get('/api/issues', (req, res) => {
  // Optional filtering by status
  const { status } = req.query;
  let filteredIssues = issues;
  
  if (status && status !== 'All') {
    filteredIssues = issues.filter(issue => issue.status === status);
  }
  
  res.json(filteredIssues);
});

// Update an issue
app.put('/api/issues/:id', (req, res) => {
  const { id } = req.params;
  const { status, priority } = req.body;
  
  const issueIndex = issues.findIndex(issue => issue.id === parseInt(id));
  
  if (issueIndex === -1) {
    return res.status(404).json({ error: 'Issue not found' });
  }
  
  // Validate status
  const validStatuses = ['Open', 'In Progress', 'Resolved'];
  const validPriorities = ['Low', 'Medium', 'High'];
  
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }
  
  if (priority && !validPriorities.includes(priority)) {
    return res.status(400).json({ error: 'Invalid priority value' });
  }
  
  // Update issue
  if (status) issues[issueIndex].status = status;
  if (priority) issues[issueIndex].priority = priority;
  
  res.json(issues[issueIndex]);
});

// Delete an issue
app.delete('/api/issues/:id', (req, res) => {
  const { id } = req.params;
  const issueIndex = issues.findIndex(issue => issue.id === parseInt(id));
  
  if (issueIndex === -1) {
    return res.status(404).json({ error: 'Issue not found' });
  }
  
  const deletedIssue = issues.splice(issueIndex, 1)[0];
  res.json({ 
    message: 'Issue deleted successfully', 
    deletedIssue 
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});