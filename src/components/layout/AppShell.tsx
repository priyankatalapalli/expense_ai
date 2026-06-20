import { useState, type PropsWithChildren, type ReactNode } from 'react'
import { ConfigProvider, Layout, Menu, Typography } from 'antd'
import { BankOutlined, TagOutlined, UserOutlined, WalletOutlined } from '@ant-design/icons'
import { AppHeader } from './AppHeader'
import { GoalsPage } from './GoalsPage'
import { AccountsPage } from './AccountsPage'
import { ExpensePage } from './ExpensePage'

type AppShellProps = PropsWithChildren<{
  title?: string
  subtitle?: string
  badge?: ReactNode
}>

export function AppShell({ title, subtitle, badge, children }: AppShellProps) {
  const [activeKey, setActiveKey] = useState<string>('goals')

  // 4 Icon menu items for the left portion
  const siderMenuItems = [
    { key: 'goals', icon: <TagOutlined />, label: 'Goals' },
    { key: 'account', icon: <UserOutlined />, label: 'Account' },
    { key: 'expense', icon: <WalletOutlined />, label: 'Expense' },
    { key: 'income', icon: <BankOutlined />, label: 'Income' },
  ]

  // Get the display title based on the currently active menu item
  const activeMenu = siderMenuItems.find(item => item.key === activeKey)
  const displayTitle = activeMenu ? activeMenu.label : title

  return (
    <ConfigProvider theme={{ token: { borderRadius: 0 } }}>
      <Layout className="min-h-screen">
        <AppHeader />
        <Layout>
          {/* Left Side: Sidebar */}
          <Layout.Sider width={240} theme="light" className="border-r border-gray-200">
            <Menu
              mode="inline"
              selectedKeys={[activeKey]}
              onClick={(e) => setActiveKey(e.key)}
              items={siderMenuItems}
              className="h-full border-r-0 py-4"
            />
          </Layout.Sider>

          {/* Right Side: Main Content (Shade of white) */}
          <Layout.Content className="bg-[#f8fafc] p-2 px-4 md:p-3 md:px-5"> 
            {displayTitle && (
              <header className="mb-8">
                {badge && <div className="mb-4 flex flex-wrap items-center gap-3">{badge}</div>}
                <Typography.Title level={2} className="!mb-2 text-gray-900">{displayTitle}</Typography.Title>
                {subtitle && <Typography.Paragraph className="!mb-0 text-gray-600">{subtitle}</Typography.Paragraph>}
              </header>
            )}
            
            {/* Render Active Pages corresponding to selected menu */}
            {activeKey === 'goals' && <GoalsPage />}
            {activeKey === 'account' && <AccountsPage />}
            {activeKey === 'expense' && <ExpensePage />}
            {activeKey === 'income' && <div className="flex h-64 items-center justify-center border border-dashed border-gray-300 text-lg text-gray-500">Income tracking coming soon...</div>}
          </Layout.Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  )
}
