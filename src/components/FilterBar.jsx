import React from 'react';
import { Search, Filter } from 'lucide-react';
import styles from '../styles/FilterBar.module.css';

const FilterBar = ({ filters, setFilters, districts, species }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.filterBar}>
      <div className={styles.searchWrapper}>
        <Search className={styles.searchIcon} size={18} />
        <input
          type="text"
          name="search"
          placeholder="Search records..."
          value={filters.search}
          onChange={handleChange}
          className={styles.searchInput}
        />
      </div>
      
      <div className={styles.selectGroup}>
        <div className={styles.selectWrapper}>
          <Filter className={styles.filterIcon} size={16} />
          <select
            name="district"
            value={filters.district}
            onChange={handleChange}
            className={styles.select}
          >
            <option value="">All Districts</option>
            {districts.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className={styles.selectWrapper}>
          <Filter className={styles.filterIcon} size={16} />
          <select
            name="species"
            value={filters.species}
            onChange={handleChange}
            className={styles.select}
          >
            <option value="">All Species</option>
            {species.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
