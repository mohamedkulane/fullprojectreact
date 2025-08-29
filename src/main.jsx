import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import Store from './redux/store/store.js'
import { persistStore } from 'redux-persist'
import { PersistGate } from 'redux-persist/integration/react'

const persistor=persistStore(Store)

createRoot(document.getElementById('root')).render(
  <Provider store={Store}>
  <BrowserRouter>
  <PersistGate persistor={persistor}>
    <App />
    </PersistGate>
  </BrowserRouter>,
  </Provider>
)
