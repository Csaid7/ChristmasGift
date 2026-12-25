// Gives tests a window without notches, as the library recommends.
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
