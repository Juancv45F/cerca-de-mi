import { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '@/constants/theme';
import { LocationProvider } from '@/hooks/useLocation';
import { AccountProvider, useAccount } from '@/auth/AccountProvider';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AccountProvider>
        <AccountSession />
      </AccountProvider>
    </SafeAreaProvider>
  );
}

function AccountSession() {
  const account = useAccount();
  return <SessionNavigation key={account.user?.id ?? 'guest'} />;
}

function SessionNavigation() {
  const account = useAccount();
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: 1 } } }),
  );
  useEffect(
    () => () => {
      void queryClient.cancelQueries();
      queryClient.clear();
    },
    [queryClient],
  );
  return (
    <QueryClientProvider client={queryClient}>
      <LocationProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Protected guard={account.status !== 'signed-in'}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="place/[id]" />
        </Stack>
      </LocationProvider>
    </QueryClientProvider>
  );
}
