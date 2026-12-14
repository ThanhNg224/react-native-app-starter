import { toast } from '@/lib/toast';
import { fireEvent, screen } from '@testing-library/react-native';
import { usePreferencesStore } from '@/lib/preferences/preferences-store';
import { renderScreen } from '@/test/render';
import { FormControlsSection } from '../components/form-controls-section';
import { DataDisplaySection, StatesSection } from '../components/data-states-section';
import { UiCatalogScreen } from './ui-catalog-screen';

test('form control rows expose one named control and toggle their checked state', async () => {
  await renderScreen(<FormControlsSection />);
  const checkbox = screen.getByRole('checkbox', { name: 'Checkbox' });
  expect(screen.getAllByRole('checkbox')).toHaveLength(1);
  expect(checkbox).toBeChecked();
  await fireEvent.press(checkbox);
  expect(checkbox).not.toBeChecked();

  const toggle = screen.getByRole('switch', { name: 'Switch' });
  expect(screen.getAllByRole('switch')).toHaveLength(1);
  expect(toggle).not.toBeChecked();
  await fireEvent.press(toggle);
  expect(toggle).toBeChecked();

  expect(screen.getAllByRole('radio')).toHaveLength(2);
  await fireEvent.press(screen.getByRole('radio', { name: 'Option two' }));
  expect(screen.getByRole('radio', { name: 'Option two' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'Option one' })).not.toBeChecked();
});

test('the list switch toggles through its named row', async () => {
  await renderScreen(<DataDisplaySection />);
  const toggle = screen.getByRole('switch', { name: 'With switch' });
  expect(screen.getAllByRole('switch')).toHaveLength(1);
  expect(toggle).toBeChecked();
  await fireEvent.press(toggle);
  expect(toggle).not.toBeChecked();
});

test('the named dark mode control updates the theme preference', async () => {
  usePreferencesStore.setState({ theme: 'light' });
  await renderScreen(<UiCatalogScreen />);
  await fireEvent.press(screen.getByRole('switch', { name: 'Dark mode' }));
  expect(usePreferencesStore.getState().theme).toBe('dark');
});

test('the preview demonstrates recovery and repeatable failure without a backend', async () => {
  await renderScreen(<StatesSection />);
  expect(screen.getByText('Connection problem')).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
  expect(screen.getByText('Recovered')).toBeOnTheScreen();
  expect(screen.queryByText('Connection problem')).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Simulate network error' }));
  expect(screen.getByText('Connection problem')).toBeOnTheScreen();
});

test('gallery card action produces visible-feedback intent', async () => {
  await renderScreen(<DataDisplaySection />);
  await fireEvent.press(screen.getByRole('button', { name: 'Action' }));
  expect(toast.success).toHaveBeenLastCalledWith('Card action activated');
});
