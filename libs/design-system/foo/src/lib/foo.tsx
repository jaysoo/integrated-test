import styles from './foo.module.css';

export function Foo() {
  return (
    <div className={styles['container']}>
      <h1>Welcome to Foo!</h1>
    </div>
  );
}

export default Foo;
