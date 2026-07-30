import React, { useState } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { store, persistor } from './redux';
import AppNavigator from './navigators/AppNavigator';
import { paperTheme } from './theme';
import LoadingView from './components/Common/LoadingView';
import ToastProvider from './components/Common/Toast';
import SplashScreen from './screens/Common/SplashScreen';

export const ShoeCartApp = () => {
  const [isSplashFinished, setIsSplashFinished] = useState(false);

  return (
    <ReduxProvider store={store}>
      {!isSplashFinished ? (
        <PaperProvider theme={paperTheme}>
          <SafeAreaProvider>
            <SplashScreen onFinish={() => setIsSplashFinished(true)} />
          </SafeAreaProvider>
        </PaperProvider>
      ) : (
        <PersistGate loading={<LoadingView fullScreen />} persistor={persistor}>
          <PaperProvider theme={paperTheme}>
            <SafeAreaProvider>
              <StatusBar style="dark" />
              <ToastProvider>
                <AppNavigator />
              </ToastProvider>
            </SafeAreaProvider>
          </PaperProvider>
        </PersistGate>
      )}
    </ReduxProvider>
  );
};

export default ShoeCartApp;
