import { Stack } from 'expo-router';

// The larger detent and a scrollable first child leave room for large fonts and more locales.
const sheet = {
  presentation: 'formSheet' as const,
  sheetAllowedDetents: [0.5, 1],
  sheetExpandsWhenScrolledToEdge: true,
  sheetGrabberVisible: true,
};

export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="appearance" options={sheet} />
      <Stack.Screen name="language" options={sheet} />
      {/* ui-catalog:start */}
      {/* Debug-only: the guard removes the route from navigation in Release builds. */}
      <Stack.Protected guard={__DEV__}>
        <Stack.Screen name="ui-catalog" />
      </Stack.Protected>
      {/* ui-catalog:end */}
    </Stack>
  );
}
