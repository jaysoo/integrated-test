import { User } from '@nx-test-workspace/models';

export function formatUserName(user: User): string {
  return `${user.name} <${user.email}>`;
}

export function helpers(): string {
  return 'helpers';
}
