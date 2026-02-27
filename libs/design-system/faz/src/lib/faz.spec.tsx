import { render } from '@testing-library/react';

import Faz from './faz';

describe('Faz', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Faz />);
    expect(baseElement).toBeTruthy();
  });
});
