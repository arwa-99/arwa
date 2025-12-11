import { render, screen } from '@testing-library/react';
import { Timer } from './Timer';

describe('Timer Component', () => {
  it('renders with initial time', () => {
    render(
      <Timer taskId="1" initialTime={0} isRunning={false} />
    );
    expect(screen.getByText('0s')).toBeInTheDocument();
  });

  it('formats time correctly', () => {
    render(
      <Timer taskId="1" initialTime={65} isRunning={false} />
    );
    expect(screen.getByText('1m 5s')).toBeInTheDocument();
  });
});
