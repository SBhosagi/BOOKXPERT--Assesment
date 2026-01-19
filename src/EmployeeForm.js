import React, { useState, useEffect } from 'react';
export default function EmployeeForm({ onSave, editing, onCancel }) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('Male');
  const [state, setState] = useState('');
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (editing) {
      setName(editing.name);
      setGender(editing.gender);
      setState(editing.state);
      setActive(editing.active);
    } else {
      resetForm();
    }
  }, [editing]);

  const resetForm = () => {
    setName('');
    setGender('Male');
    setState('');
    setActive(true);
  };

  const handleSubmit = () => {
    if (!name || !state) {
      alert('Please fill all required fields');
      return;
    }
    onSave({ name, gender, state, active });
    resetForm();
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>
        {editing ? 'Edit Employee' : 'Add New Employee'}
      </h3>
      
      <div style={styles.formGrid}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Full Name *</label>
          <input
            style={styles.input}
            placeholder="Enter full name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Gender</label>
          <select
            style={styles.select}
            value={gender}
            onChange={e => setGender(e.target.value)}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>State *</label>
          <input
            style={styles.input}
            placeholder="Enter state"
            value={state}
            onChange={e => setState(e.target.value)}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Status</label>
          <div style={styles.checkboxGroup}>
            <input
              type="checkbox"
              id="active"
              checked={active}
              onChange={e => setActive(e.target.checked)}
              style={styles.checkbox}
            />
            <label htmlFor="active" style={styles.checkboxLabel}>
              Active Employee
            </label>
          </div>
        </div>
      </div>

      <div style={styles.buttonGroup}>
        {editing && onCancel && (
          <button style={styles.cancelButton} onClick={onCancel}>
            Cancel
          </button>
        )}
        <button style={styles.saveButton} onClick={handleSubmit}>
          {editing ? 'Update Employee' : 'Add Employee'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  title: {
    color: '#2c3e50',
    margin: '0',
    fontSize: '20px',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '10px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#495057',
  },
  input: {
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ced4da',
    fontSize: '16px',
    transition: 'border-color 0.3s',
  },
  select: {
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ced4da',
    fontSize: '16px',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  checkboxGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginTop: '8px',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
  },
  checkboxLabel: {
    fontSize: '16px',
    color: '#495057',
    cursor: 'pointer',
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
  },
  saveButton: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};