// Uncomment this line to use CSS modules
// import styles from './app.module.css';
import NxWelcome from './nx-welcome';
import { Foo } from '@nx-test-workspace/design-system/foo';
import { Bar } from '@nx-test-workspace/design-system/bar';
import { Faz } from '@nx-test-workspace/design-system/faz';
import { Baz } from '@nx-test-workspace/design-system/baz';
import { Ui } from '@nx-test-workspace/design-system/ui';
import { buildable } from '@nx-test-workspace/buildable';

export function App() {
  return (
    <div>
      {buildable()}
      <Ui />
      <Foo />
      <Bar />
      <Faz />
      <Baz />
      <NxWelcome title="demo1" />
    </div>
  );
}

export default App;
