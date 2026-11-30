import { fireEvent, render, screen } from '@testing-library/react';
import FlexCarousel from './FlexCarousel';

jest.mock('ogl', () => ({
  Renderer: jest.fn(),
  Program: jest.fn(),
  Mesh: jest.fn(),
  Triangle: jest.fn(),
  Plane: jest.fn(),
  Texture: jest.fn(),
  RenderTarget: jest.fn(),
}));

test('provides selectable image cards when WebGL2 is unavailable', async () => {
  const item = { src: '/dry-martini.webp', alt: 'Dry Martini cocktail', title: 'Dry Martini' };
  const onChange = jest.fn();

  render(
    <FlexCarousel items={[item]} onChange={onChange} />
  );

  fireEvent.click(await screen.findByRole('button', { name: 'Select Dry Martini' }));

  expect(onChange).toHaveBeenCalledWith(0, item);
});
