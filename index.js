// index.js
import './shim' // Keep this line if it's in your original file
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import { Provider } from 'react-redux';
import React from 'react';
import store from './src/redux/store'; // Make sure this path is correct

// This wrapper component ensures that the App component and all its children
// have access to the Redux store via the Provider.
const AppWithRedux = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

AppRegistry.registerComponent(appName, () => AppWithRedux);
