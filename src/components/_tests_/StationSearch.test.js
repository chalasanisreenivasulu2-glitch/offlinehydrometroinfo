import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import StationSearch from '../StationSearch';  // This path is correct

describe('StationSearch Component', () => {
  const mockStations = [
    { id: 1, name: 'Miyapur', line: 'Red' },
    { id: 2, name: 'JNTU', line: 'Red' },
    { id: 3, name: 'Ameerpet', line: 'Red' },
  ];

  test('renders search input', () => {
    const { getByPlaceholderText } = render(
      <StationSearch stations={mockStations} onSelect={() => {}} />
    );
    expect(getByPlaceholderText('Search station...')).toBeTruthy();
  });

  test('filters stations based on search input', async () => {
    const { getByPlaceholderText, getByText, queryByText } = render(
      <StationSearch stations={mockStations} onSelect={() => {}} />
    );
    
    const searchInput = getByPlaceholderText('Search station...');
    fireEvent.changeText(searchInput, 'Miya');
    
    await waitFor(() => {
      expect(getByText('Miyapur')).toBeTruthy();
      expect(queryByText('JNTU')).toBeNull();
    });
  });

  test('calls onSelect when station is selected', () => {
    const mockOnSelect = jest.fn();
    const { getByText } = render(
      <StationSearch 
        stations={mockStations} 
        onSelect={mockOnSelect}
      />
    );
    
    fireEvent.press(getByText('Miyapur'));
    expect(mockOnSelect).toHaveBeenCalledWith(mockStations[0]);
  });
});