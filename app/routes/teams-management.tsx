import { TeamsHeader } from '../blocks/teams-management/teams-header';
import { TeamsTable } from '../blocks/teams-management/teams-table';
import styles from './teams-management.module.css';

export default function TeamsManagement() {
  return (
    <div className={styles.root}>
      <TeamsHeader />
      <TeamsTable />
    </div>
  );
}
