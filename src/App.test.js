import React from 'react';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App, { BackgroundAnimation } from './App';

describe('Greeting App - Requirements', () => {
  describe('Initial load', () => {
    test('displays label "Enter Your Name"', () => {
      render(<App />);
      expect(screen.getByText('Enter Your Name')).toBeInTheDocument();
    });

    test('displays text input with placeholder "Type your name here"', () => {
      render(<App />);
      const input = screen.getByPlaceholderText('Type your name here');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('type', 'text');
    });

    test('displays button labeled "Greet"', () => {
      render(<App />);
      expect(screen.getByRole('button', { name: /greet/i })).toBeInTheDocument();
    });

    test('does not show greeting message on initial load', () => {
      render(<App />);
      expect(screen.queryByText(/^Hello /)).not.toBeInTheDocument();
    });
  });

  describe('Greet button behavior', () => {
    test('clicking Greet with name entered displays "Hello " with the name below the button', async () => {
      render(<App />);
      const input = screen.getByPlaceholderText('Type your name here');
      await userEvent.type(input, 'Alice');
      await userEvent.click(screen.getByRole('button', { name: /greet/i }));
      expect(screen.getByText('Hello Alice')).toBeInTheDocument();
    });

    test('clicking Greet with empty input displays "Hello there"', async () => {
      render(<App />);
      await userEvent.click(screen.getByRole('button', { name: /greet/i }));
      expect(screen.getByText('Hello there')).toBeInTheDocument();
    });

    test('greeting message appears below the button', async () => {
      render(<App />);
      await userEvent.type(screen.getByPlaceholderText('Type your name here'), 'Bob');
      await userEvent.click(screen.getByRole('button', { name: /greet/i }));
      const greeting = screen.getByText('Hello Bob');
      const card = greeting.closest('.greeting-card');
      const button = within(card).getByRole('button');
      expect(card).toContainElement(button);
      expect(card).toContainElement(greeting);
      expect(card.querySelector('.greeting-message')).toBeInTheDocument();
    });
  });

  describe('Background animations', () => {
    test('BackgroundAnimation renders confetti layer when type is confetti', () => {
      render(<BackgroundAnimation type="confetti" onComplete={() => {}} />);
      expect(document.querySelector('.confetti-layer')).toBeInTheDocument();
    });

    test('BackgroundAnimation renders popper layer when type is popper', () => {
      render(<BackgroundAnimation type="popper" onComplete={() => {}} />);
      expect(document.querySelector('.popper-layer')).toBeInTheDocument();
    });

    test('BackgroundAnimation renders burst layer when type is burst', () => {
      render(<BackgroundAnimation type="burst" onComplete={() => {}} />);
      expect(document.querySelector('.burst-layer')).toBeInTheDocument();
    });

    test('clicking Greet triggers an animation (one of the three layers appears)', async () => {
      render(<App />);
      await userEvent.click(screen.getByRole('button', { name: /greet/i }));
      await waitFor(() => {
        const hasAnimation =
          document.querySelector('.confetti-layer') ||
          document.querySelector('.popper-layer') ||
          document.querySelector('.burst-layer');
        expect(hasAnimation).toBeTruthy();
      });
    });

    test('only one animation layer is active at a time after a single click', async () => {
      render(<App />);
      await userEvent.click(screen.getByRole('button', { name: /greet/i }));
      await waitFor(() => {
        const layers = [
          document.querySelectorAll('.confetti-layer').length,
          document.querySelectorAll('.popper-layer').length,
          document.querySelectorAll('.burst-layer').length,
        ];
        const total = layers.reduce((a, b) => a + b, 0);
        expect(total).toBe(1);
      });
    });
  });

  describe('UI structure', () => {
    test('main app has centered layout class', () => {
      const { container } = render(<App />);
      const appDiv = container.querySelector('.App');
      expect(appDiv).toBeInTheDocument();
      expect(appDiv).toHaveClass('App');
    });

    test('greeting card is present for centered content', () => {
      render(<App />);
      expect(document.querySelector('.greeting-card')).toBeInTheDocument();
    });
  });
});
