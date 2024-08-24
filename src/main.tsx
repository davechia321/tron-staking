import { Buffer } from 'buffer';
import ReactDOM from 'react-dom/client';

import './assets/style/global.scss';
import { Routers } from './routers.tsx';
import { Provider } from './provider/index.tsx';
import { MuiThemeProvider } from './theme/index.tsx';

globalThis.Buffer = Buffer

ReactDOM.createRoot(document.getElementById('root')!).render(
  // <React.StrictMode>
  <Provider>
    <MuiThemeProvider>
      <Routers />
    </MuiThemeProvider>
  </Provider>
  // </React.StrictMode>
)