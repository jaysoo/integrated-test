import styles from './baz.module.css';

export function Baz() {
  return (
    <div className={styles['container']}>
      <h1>Welcome to Baz!</h1>
    </div>
  );
}

export default Baz;
