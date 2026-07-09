import 'react-native';
import React from 'react';
import App from '../App';
import { render, cleanup } from '@testing-library/react-native';

// Cleanup after each test
afterEach(cleanup);

describe('App', () => {
  it('renders correctly', () => {
    const { toJSON } = render(<App />);
    expect(toJSON()).toBeTruthy();
  });
});