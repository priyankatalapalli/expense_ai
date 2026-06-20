import { Layout, Menu } from 'antd'

const { Header } = Layout

export function AppHeader() {
  // 3 Menus to align on the right side of the header
  const menuItems = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'reports', label: 'Reports' },
    { key: 'settings', label: 'Settings' },
  ]

  return (
    <Header className="flex h-16 w-full items-center justify-between bg-[#001529] px-6">
      {/* Left side: Logo & Brand */}
      <div className="flex items-center gap-3 cursor-pointer">
        <div className="flex h-8 w-8 items-center justify-center bg-white text-[#001529] font-bold shadow-sm">
          M
        </div>
        <span className="text-lg font-semibold tracking-tight text-white">
          Micro Platform
        </span>
      </div>

      {/* Right side: 3 Menus */}
      <Menu
        theme="dark"
        mode="horizontal"
        items={menuItems}
        className="w-96 justify-end bg-transparent"
        selectedKeys={[]}
      />
    </Header>
  )
}