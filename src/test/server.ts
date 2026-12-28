// The React Native adapter supplies the fetch/XHR interceptors and polyfills for Expo.
import { network } from '@msw/react-native';

export const server = network;
