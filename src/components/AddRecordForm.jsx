import React, { useState } from 'react';
import { PlusCircle, CheckCircle } from 'lucide-react';
import styles from '../styles/AddRecordForm.module.css';

const AddRecordForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    district: '',
    species: '',
    planted: '',
    date: '',
    health: 'Good'
  });
  
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.district || !formData.species || !formData.planted || !formData.date) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    if (Number(formData.planted) <= 0) {
      setStatus({ type: 'error', message: 'Number of trees must be greater than 0.' });
      return;
    }

    onAdd(formData);
    
    setStatus({ type: 'success', message: 'Record added successfully!' });
    setFormData({
      district: '',
      species: '',
      planted: '',
      date: '',
      health: 'Good'
    });

    setTimeout(() => {
      setStatus({ type: '', message: '' });
    }, 3000);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {status.message && (
        <div className={`${styles.alert} ${status.type === 'error' ? styles.alertError : styles.alertSuccess}`}>
          {status.type === 'success' && <CheckCircle size={18} />}
          {status.message}
        </div>
      )}

      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label htmlFor="district">District *</label>
          <input
            type="text"
            id="district"
            name="district"
            value={formData.district}
            onChange={handleChange}
            placeholder="e.g. Wayanad"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="species">Tree Species *</label>
          <input
            type="text"
            id="species"
            name="species"
            value={formData.species}
            onChange={handleChange}
            placeholder="e.g. Teak"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="planted">Number of Trees *</label>
          <input
            type="number"
            id="planted"
            name="planted"
            value={formData.planted}
            onChange={handleChange}
            placeholder="e.g. 500"
            min="1"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="date">Planting Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="health">Health Status</label>
          <select
            id="health"
            name="health"
            value={formData.health}
            onChange={handleChange}
          >
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
            <option value="Poor">Poor</option>
          </select>
        </div>
      </div>

      <div className={styles.formActions}>
        <button type="submit" className={styles.submitBtn}>
          <PlusCircle size={18} />
          Add Record
        </button>
      </div>
    </form>
  );
};

export default AddRecordForm;
