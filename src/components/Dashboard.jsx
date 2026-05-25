import React, { useState, useEffect } from 'react';
import { initialData } from '../data/mockData';
import DataTable from './DataTable';
import ChartSection from './ChartSection';
import AddRecordForm from './AddRecordForm';
import FilterBar from './FilterBar';
import styles from '../styles/Dashboard.module.css';

const Dashboard = () => {
  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters state
  const [filters, setFilters] = useState({
    district: '',
    species: '',
    search: '',
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        // Fetch data from local storage or initialize with default dataset
        const stored = localStorage.getItem('agroforestry_data');
        if (stored) {
          setRecords(JSON.parse(stored));
        } else {
          setRecords(initialData);
          localStorage.setItem('agroforestry_data', JSON.stringify(initialData));
        }
      } catch (error) {
        console.error('Error loading dataset:', error);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(() => {
      loadData();
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let result = records;

    if (filters.district) {
      result = result.filter(r => r.district === filters.district);
    }
    if (filters.species) {
      result = result.filter(r => r.species === filters.species);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(r => 
        r.district.toLowerCase().includes(searchLower) ||
        r.species.toLowerCase().includes(searchLower)
      );
    }

    setFilteredRecords(result);
  }, [records, filters]);

  const handleAddRecord = (newRecord) => {
    const updatedRecords = [{ ...newRecord, id: Date.now().toString() }, ...records];
    setRecords(updatedRecords);
    localStorage.setItem('agroforestry_data', JSON.stringify(updatedRecords));
  };

  const uniqueDistricts = [...new Set(records.map(r => r.district))];
  const uniqueSpecies = [...new Set(records.map(r => r.species))];

  if (isLoading) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.spinner}></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.topSection}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Overview</h2>
          <div className={styles.statsGrid}>
            <div className={styles.statBox}>
              <span className={styles.statLabel}>Total Trees</span>
              <span className={styles.statValue}>
                {records.reduce((acc, curr) => acc + Number(curr.planted), 0).toLocaleString()}
              </span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statLabel}>Districts Active</span>
              <span className={styles.statValue}>{uniqueDistricts.length}</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statLabel}>Species Planted</span>
              <span className={styles.statValue}>{uniqueSpecies.length}</span>
            </div>
          </div>
        </div>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Add New Record</h2>
          <AddRecordForm onAdd={handleAddRecord} />
        </div>
      </div>

      <div className={styles.chartSection}>
        <ChartSection data={records} />
      </div>

      <div className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h2 className={styles.cardTitle}>Monitoring Records</h2>
          <FilterBar 
            filters={filters} 
            setFilters={setFilters} 
            districts={uniqueDistricts} 
            species={uniqueSpecies} 
          />
        </div>
        
        {filteredRecords.length > 0 ? (
          <DataTable records={filteredRecords} />
        ) : (
          <div className={styles.emptyState}>
            <p>No records found matching your filters.</p>
            <button 
              className={styles.clearBtn}
              onClick={() => setFilters({ district: '', species: '', search: '' })}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
