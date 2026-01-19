import React, { useState } from 'react';
import EmployeeForm from './EmployeeForm';

export default function Dashboard({ onLogout }) {
  const [employees, setEmployees] = useState(
    JSON.parse(localStorage.getItem('emps') || '[]')
  );
  const [editing, setEditing] = useState(null);

  const save = (emp) => {
    let list = [...employees];
    if (editing !== null) {
      list[editing] = emp;
    } else {
      list.push(emp);
    }
    setEmployees(list);
    localStorage.setItem('emps', JSON.stringify(list));
    setEditing(null);
  };

  const deleteEmployee = (index) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      const list = employees.filter((_, i) => i !== index);
      setEmployees(list);
      localStorage.setItem('emps', JSON.stringify(list));
    }
  };

  const cancelEdit = () => {
    setEditing(null);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>Employee Dashboard</h1>
          <div style={styles.stats}>
            <div style={styles.statCard}>
              <span style={styles.statNumber}>{employees.length}</span>
              <span style={styles.statLabel}>Total Employees</span>
            </div>
          </div>
        </div>
        <button style={styles.logoutButton} onClick={onLogout}>
          Logout
        </button>
      </header>

      <main style={styles.main}>
        <div style={styles.formSection}>
          <EmployeeForm
            onSave={save}
            editing={editing !== null ? employees[editing] : null}
            onCancel={editing !== null ? cancelEdit : null}
          />
        </div>

        <div style={styles.tableSection}>
          <h2 style={styles.sectionTitle}>Employee List</h2>
          {employees.length === 0 ? (
            <div style={styles.emptyState}>
              <p style={styles.emptyText}>No employees added yet</p>
              <p style={styles.emptySubtext}>Add your first employee using the form above</p>
            </div>
          ) : (
            <div style={styles.tableContainer}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHeader}>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Gender</th>
                    <th style={styles.th}>State</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((e, i) => (
                    <tr key={i} style={styles.tableRow}>
                      <td style={styles.td}>
                        <div style={styles.nameCell}>
                          <span style={styles.avatar}>{e.name.charAt(0)}</span>
                          {e.name}
                        </div>
                      </td>
                      <td style={styles.td}>
                        <span style={styles.badge}>{e.gender}</span>
                      </td>
                      <td style={styles.td}>{e.state}</td>
                      <td style={styles.td}>
                        <span style={{
                          ...styles.status,
                          backgroundColor: e.active ? '#d4edda' : '#f8d7da',
                          color: e.active ? '#155724' : '#721c24'
                        }}>
                          {e.active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <div style={styles.actions}>
                          <button 
                            style={{...styles.actionButton, ...styles.editButton}}
                            onClick={() => setEditing(i)}
                          >
                            Edit
                          </button>
                          <button 
                            style={{...styles.actionButton, ...styles.deleteButton}}
                            onClick={() => deleteEmployee(i)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    padding: '20px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  headerContent: {
    flex: 1,
  },
  title: {
    color: '#2c3e50',
    margin: '0 0 10px 0',
    fontSize: '28px',
  },
  stats: {
    display: 'flex',
    gap: '20px',
  },
  statCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    minWidth: '120px',
  },
  statNumber: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#3498db',
  },
  statLabel: {
    fontSize: '14px',
    color: '#7f8c8d',
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.3s',
  },
  main: {
    padding: '30px 40px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  formSection: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    marginBottom: '30px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
  },
  tableSection: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
  },
  sectionTitle: {
    color: '#2c3e50',
    margin: '0 0 20px 0',
    fontSize: '22px',
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  emptyText: {
    fontSize: '18px',
    color: '#7f8c8d',
    marginBottom: '10px',
  },
  emptySubtext: {
    fontSize: '14px',
    color: '#bdc3c7',
  },
  tableContainer: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#f8f9fa',
  },
  th: {
    padding: '16px',
    textAlign: 'left',
    borderBottom: '2px solid #e9ecef',
    color: '#495057',
    fontWeight: '600',
    fontSize: '14px',
  },
  tableRow: {
    borderBottom: '1px solid #e9ecef',
    transition: 'background-color 0.2s',
  },
  td: {
    padding: '16px',
    verticalAlign: 'middle',
  },
  nameCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#3498db',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  badge: {
    backgroundColor: '#e8f4fc',
    color: '#3498db',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '500',
  },
  status: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '500',
    display: 'inline-block',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  actionButton: {
    padding: '8px 16px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  editButton: {
    backgroundColor: '#3498db',
    color: 'white',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
  },
};