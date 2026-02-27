import { formatUserName } from '@nx-test-workspace/helpers';
import { User } from '@nx-test-workspace/models';
import { capitalize } from '@nx-test-workspace/utils';
import { isValidUser } from '@nx-test-workspace/validators';
import { shared } from '@nx-test-workspace/shared';

const testUser: User = { id: '1', name: 'alice', email: 'alice@example.com' };

export function App() {
  return (
    <div>
      <h1>Webpack App</h1>
      <p>User: {formatUserName(testUser)}</p>
      <p>Valid: {isValidUser(testUser) ? 'Yes' : 'No'}</p>
      <p>Name: {capitalize(testUser.name)}</p>
      <p>Shared: {shared()}</p>
    </div>
  );
}

export default App;
