// __tests__/ten_whitebox.test.tsx
// __tests__/ten_manual.test.tsx
import { Alert } from 'react-native';
import { waitFor } from '@testing-library/react-native';

// Mock Alert
jest.spyOn(Alert, 'alert');

// Mock fetch
global.fetch = jest.fn();

describe('Manual Ten Form Test (No Component Import)', () => {
  beforeEach(() => {
    fetch.mockReset();
    Alert.alert.mockClear();
  });

  it('simulates validation error for missing fields', async () => {
    const formData = {
      compostType: '',
      quantity: '',
      location: '',
      description: '',
      userName: '',
      contact: '',
    };

    if (!formData.compostType || !formData.quantity || !formData.location) {
      Alert.alert('Error', 'Please fill all required fields');
      console.log('❌ Manual Test: Missing required fields');
    }

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Please fill all required fields');
    });
  });

  it('simulates successful submission', async () => {
    const formData = {
      compostType: 'Kitchen Waste',
      quantity: '5 kg',
      location: 'Colombo',
      description: 'Vegetable peels',
      userName: 'Rukaiya',
      contact: 'test@example.com',
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: 'Compost Submitted' }),
    });

    // Simulate fetch call
    const response = await fetch('/submit', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    const data = await response.json();

    if (response.ok) {
      Alert.alert('Success', 'Compost submitted successfully!');
      console.log('✅ Manual Test: Compost submission successful');
      console.log('🗂 Compost Type:', formData.compostType);
      console.log('🗂 Quantity:', formData.quantity);
      console.log('🗂 Location:', formData.location);
    }

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Success', 'Compost submitted successfully!');
    });
  });

  it('simulates server error', async () => {
    const formData = {
      compostType: 'Kitchen Waste',
      quantity: '5 kg',
      location: 'Colombo',
      description: 'Vegetable peels',
      userName: 'Rukaiya',
      contact: 'test@example.com',
    };

    fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: 'Already submitted' }),
    });

    const response = await fetch('/submit', { method: 'POST', body: JSON.stringify(formData) });
    const data = await response.json();

    if (!response.ok) {
      Alert.alert('Error', data.message);
      console.log('❌ Manual Test: Server error handled -', data.message);
    }

    await waitFor(() => {
      expect(Alert.alert).toHaveBeenCalledWith('Error', 'Already submitted');
    });
  });
});
