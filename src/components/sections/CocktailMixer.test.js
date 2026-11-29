import { fireEvent, render, screen, within } from '@testing-library/react';
import CocktailMixer from './CocktailMixer';

test('shows only cocktails whose required ingredients are all selected', () => {
  render(<CocktailMixer />);

  fireEvent.click(screen.getByRole('button', { name: 'Gin' }));
  expect(screen.getByText('No recipes match all those ingredients yet.')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Dry vermouth' }));
  fireEvent.click(screen.getByRole('button', { name: 'Ice' }));

  const results = document.querySelector('#cocktails');
  expect(within(results).getByRole('heading', { name: 'Dry Martini' })).toBeInTheDocument();
  expect(within(results).queryByRole('heading', { name: 'Paloma' })).not.toBeInTheDocument();
});

test('shows all featured cocktails when no ingredients are selected', () => {
  render(<CocktailMixer />);

  const results = document.querySelector('#cocktails');
  expect(within(results).getByRole('heading', { name: 'Dry Martini' })).toBeInTheDocument();
  expect(within(results).getByRole('heading', { name: 'Paloma' })).toBeInTheDocument();
  expect(within(results).getByRole('heading', { name: 'Mojito' })).toBeInTheDocument();
  expect(within(results).getByRole('heading', { name: 'Margarita' })).toBeInTheDocument();
});
