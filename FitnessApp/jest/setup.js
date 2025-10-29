import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native/Libraries/Interaction/InteractionManager', () => ({
  ...jest.requireActual('react-native/Libraries/Interaction/InteractionManager'),
  clearInteractionHandle: jest.fn(),
  createInteractionHandle: jest.fn(),
}));
