import React, { useState, useEffect } from "react";
import '../styles.css';

function AdminDashboard() {
  const [attendance, setAttendance] = useState([]);

  const fetchAttendance = async () => {
    try {
      const res = await fetch('/api/attendance');
      const data = await res.json();
      setAttendance(data);
    } catch (error) {
      console.error("Error fetching attendance:", error);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleMarkPresent = async (id) => {
    try {
      const res = await fetch(`/api/attendance/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'Present' }),
      });

      if (res.ok) {
        // Update the local state to reflect the change
        setAttendance(attendance.map(record =>
          record._id === id ? { ...record, status: 'Present' } : record
        ));
      } else {
        console.error('Failed to mark present');
      }
    } catch (error) {
      console.error('Error marking present:', error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="user-info">
          <span>Welcome, Admin!</span>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((record) => (
            <tr key={record._id}>
              <td>{record.studentName}</td>
              <td>{record.status}</td>
              <td>{new Date(record.date).toLocaleDateString()}</td>
              <td>
                <button
                  onClick={() => handleMarkPresent(record._id)}
                  disabled={record.status === 'Present'}
                >
                  Mark Present
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
