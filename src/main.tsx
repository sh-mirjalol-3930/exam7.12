import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/routes'
import '@ant-design/v5-patch-for-react-19';
import ProviderConf from './routes/provider/ProviderConf'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProviderConf>
      <RouterProvider router={router} />
    </ProviderConf>
  </StrictMode>,
)
