import React from 'react';
import styles from '../styles/DataTable.module.css';

const TableRow = ({ record }) => {
  const { district, species, planted, date, health } = record;

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getHealthClass = (status) => {
    switch (status.toLowerCase()) {
      case 'good':
        return styles.healthGood;
      case 'fair':
        return styles.healthFair;
      case 'poor':
        return styles.healthPoor;
      default:
        return '';
    }
  };

  return (
    <tr className={styles.tr}>
      <td className={styles.td}>
        <span className={styles.districtBadge}>{district}</span>
      </td>
      <td className={styles.td}>
        <span className={styles.speciesName}>{species}</span>
      </td>
      <td className={`${styles.td} ${styles.textRight} ${styles.fontMedium}`}>
        {Number(planted).toLocaleString()}
      </td>
      <td className={styles.td}>
        {formatDate(date)}
      </td>
      <td className={styles.td}>
        <span className={`${styles.healthBadge} ${getHealthClass(health)}`}>
          {health}
        </span>
      </td>
    </tr>
  );
};

export default TableRow;
