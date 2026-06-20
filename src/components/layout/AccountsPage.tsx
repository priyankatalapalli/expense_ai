import { useState, useEffect } from 'react'
import { Button, Card, Empty, Form, Input, InputNumber, List, Modal, Select, Typography } from 'antd'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { useAccountStore, type Account } from './useAccountStore'

export function AccountsPage() {
  const { accounts, addAccount, updateAccount, deleteAccount, fetchAccounts } = useAccountStore()
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [editingAccount, setEditingAccount] = useState<Account | null>(null)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchAccounts()
  }, [fetchAccounts])

  const handleSaveAccount = async (values: any) => {
    if (editingAccount) {
      await updateAccount({ ...editingAccount, ...values })
    } else {
      await addAccount({
        name: values.name,
        type: values.type,
        balance: values.balance,
      })
    }
    closeModal()
  }

  const handleEditClick = (account: Account) => {
    setEditingAccount(account)
    form.setFieldsValue(account)
    setIsModalVisible(true)
  }

  const closeModal = () => {
    setEditingAccount(null)
    form.resetFields()
    setIsModalVisible(false)
  }

  return (
    <div className="space-y-6">
      {/* Header with parallel title and button */}
      <div className="flex items-center justify-between">
        <Typography.Title level={3} className="!mb-0">My Accounts</Typography.Title>
        <Button type="primary" onClick={() => setIsModalVisible(true)}>
          Add Account
        </Button>
      </div>

      {accounts.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center shadow-sm">
          <Empty description={<span className="text-gray-500">No accounts currently defined.</span>} />
          <Button type="primary" className="mt-6" size="large" onClick={() => setIsModalVisible(true)}>
            ADD ACCOUNT
          </Button>
        </Card>
      ) : (
        <List
          grid={{ gutter: 16, xs: 1, sm: 2, md: 3 }}
          dataSource={accounts}
          renderItem={(account) => (
            <List.Item>
              <Card 
                title={account.name} 
                className="shadow-sm border-t-4 border-t-[#001529]"
                extra={
                  <div className="flex gap-2">
                    <Button type="text" icon={<EditOutlined />} onClick={() => handleEditClick(account)} />
                    <Button type="text" danger icon={<DeleteOutlined />} onClick={() => deleteAccount(account.id)} />
                  </div>
                }
              >
                <p className="mb-2 text-xs font-semibold tracking-wider text-gray-500">
                  {account.type.toUpperCase()}
                </p>
                <Typography.Title level={3} className="!mb-0 !mt-0 text-[#2f6f3e]">
                  ₹{account.balance.toLocaleString('en-IN')}
                </Typography.Title>
              </Card>
            </List.Item>
          )}
        />
      )}

      {/* Add Account Modal */}
      <Modal
        title={editingAccount ? "Edit Account" : "Create a New Account"}
        open={isModalVisible}
        onCancel={closeModal}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSaveAccount} className="mt-4">
          <Form.Item name="name" label="Account Name" rules={[{ required: true }]}>
            <Input placeholder="e.g. HDFC Checking" />
          </Form.Item>
          <Form.Item name="type" label="Account Type" rules={[{ required: true }]}>
            <Select placeholder="Select type">
              <Select.Option value="checking">Checking</Select.Option>
              <Select.Option value="savings">Savings</Select.Option>
              <Select.Option value="credit">Credit Card</Select.Option>
              <Select.Option value="investment">Investment</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="balance" label="Account Balance" rules={[{ required: true }]}>
            <InputNumber className="w-full" placeholder="Enter current balance" prefix="₹" />
          </Form.Item>
          <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-4">
            <Button onClick={closeModal}>Cancel</Button>
            <Button type="primary" htmlType="submit">Save Account</Button>
          </div>
        </Form>
      </Modal>
    </div>
  )
}