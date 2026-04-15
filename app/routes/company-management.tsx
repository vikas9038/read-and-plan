import { useState } from 'react';
import { CompanyManagementHeader } from '../blocks/company-management/company-management-header';
import { CompaniesTable } from '../blocks/company-management/companies-table';
import styles from './company-management.module.css';

export default function CompanyManagement() {
  const [search, setSearch] = useState('');

  return (
    <div className={styles.root}>
      <CompanyManagementHeader onSearch={setSearch} />
      <CompaniesTable search={search} />
    </div>
  );
}
