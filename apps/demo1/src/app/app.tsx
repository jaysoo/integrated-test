// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import NxWelcome from './nx-welcome';
import { Ui } from '@nx-test-workspace/design-system/ui';
import { buildable } from '@nx-test-workspace/buildable';

export function App() {
  return (
    <div>
      {buildable()}
      <Ui />
      <NxWelcome title="demo1" />
    </div>
  );
}

export default App;
