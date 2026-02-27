import styles from './bar.module.css';

export function Bar() {
  return (
    <div className={styles['container']}>
      <h1>Welcome to Bar!</h1>
    </div>
  );
}

export default Bar;
