import { utils } from '@nx-test-workspace/utils';
import { models } from '@nx-test-workspace/models';

export function shared(): string {
  return `shared: ${utils()} + ${models()}`;
}
