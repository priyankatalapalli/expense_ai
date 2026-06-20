import type { PropsWithChildren } from 'react'
import { App as AntApp, ConfigProvider, theme } from 'antd'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#2f6f3e',
          colorInfo: '#2f6f3e',
          colorSuccess: '#2f6f3e',
          colorWarning: '#c98511',
          colorError: '#b23a48',
          borderRadius: 18,
          colorBgLayout: '#f0efe8',
          colorBgContainer: 'rgba(255,255,255,0.72)',
          colorTextBase: '#132a13',
          fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
        },
      }}
    >
      <AntApp>{children}</AntApp>
    </ConfigProvider>
  )
}
