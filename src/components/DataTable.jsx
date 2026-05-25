import React, { useState } from 'react';
import TableRow from './TableRow';
import { ArrowUpDown } from 'lucide-react';
import styles from '../styles/DataTable.module.css';

const DataTable = ({ records }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedRecords = [...records].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const columns = [
    { key: 'district', label: 'District' },
    { key: 'species', label: 'Tree Species' },
    { key: 'planted', label: 'Trees Planted', isNumeric: true },
    { key: 'date', label: 'Planting Date' },
    { key: 'health', label: 'Health Status' },
  ];

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th 
                key={col.key} 
                onClick={() => handleSort(col.key)}
                className={`${styles.th} ${sortConfig.key === col.key ? styles.activeSort : ''} ${col.isNumeric ? styles.textRight : ''}`}
              >
                <div className={`${styles.thContent} ${col.isNumeric ? styles.justifyEnd : ''}`}>
                  {col.label}
                  <ArrowUpDown className={styles.sortIcon} size={14} />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedRecords.map((record) => (
            <TableRow key={record.id} record={record} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
