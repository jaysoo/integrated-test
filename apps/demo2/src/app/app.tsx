// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import NxWelcome from './nx-welcome';
import { Ui } from '@nx-test-workspace/design-system/ui';

export function App() {
  return (
    <div>
      <Ui />
      <NxWelcome title="demo2" />
    </div>
  );
}

export default App;
