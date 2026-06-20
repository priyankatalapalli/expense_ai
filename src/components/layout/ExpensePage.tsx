import { useState, useEffect } from 'react'
import {
  Button,
  Card,
  Col,
  DatePicker,
  Empty,
  Form,
  Input,
  InputNumber,
  List,
  Modal,
  Row,
  Select,
  Typography,
} from 'antd'
import { LeftOutlined, RightOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { useExpenseStore, type Expense } from './useExpenseStore'
import { useAccountStore } from './useAccountStore'
import dayjs from 'dayjs'

// Helper to group expenses by date
const groupExpensesByDate = (expenses: Expense[]) => {
  return expenses.reduce(
    (acc, expense) => {
      const date = new Date(expense.date).toISOString().split('T')[0] // 'YYYY-MM-DD'
      if (!acc[date]) {
        acc[date] = []
      }
      acc[date].push(expense)
      return acc
    },
    {} as Record<string, Expense[]>,
  )
}

export function ExpensePage() {
  const { expenses, addExpense, updateExpense, deleteExpense, fetchExpenses } = useExpenseStore()
  const { accounts, updateBalance, fetchAccounts } = useAccountStore()
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [form] = Form.useForm()

  useEffect(() => {
    fetchExpenses()
    fetchAccounts()
  }, [fetchExpenses, fetchAccounts])

  const handleSaveExpense = async (values: any) => {
    const formattedDate = values.date.toISOString()
    
    if (editingExpense) {
      const amountDiff = values.amount - editingExpense.amount
      await updateExpense({ ...editingExpense, ...values, date: formattedDate })
      
      // Simulate DB calculation adjustment for frontend temp store
      if (editingExpense.accountId === values.accountId) {
        updateBalance(values.accountId, -amountDiff)
      } else {
        // Refresh accounts if the expense moved to a different account entirely
        fetchAccounts()
      }
    } else {
      await addExpense({
        date: formattedDate,
        amount: values.amount,
        type: values.type,
        notes: values.notes || '',
        accountId: values.accountId,
      })
      // Simulate DB calculation: Subtract from account balance
      updateBalance(values.accountId, -values.amount)
    }
    closeModal()
  }

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense)
    form.setFieldsValue({ ...expense, date: dayjs(expense.date) })
    setIsModalVisible(true)
  }

  const handleDeleteExpense = async (expense: Expense) => {
    await deleteExpense(expense.id)
    updateBalance(expense.accountId, expense.amount) // Revert the balance
  }

  const closeModal = () => {
    setEditingExpense(null)
    form.resetFields()
    setIsModalVisible(false)
  }

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  // Filter expenses for the current month
  const filteredExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date)
    return (
      expenseDate.getFullYear() === currentDate.getFullYear() &&
      expenseDate.getMonth() === currentDate.getMonth()
    )
  })

  const groupedExpenses = groupExpensesByDate(filteredExpenses)
  const sortedDates = Object.keys(groupedExpenses).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  return (
    <div className="space-y-6">
      {/* Header with month navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Typography.Title level={3} className="!mb-0">
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </Typography.Title>
          <div className="flex gap-2">
            <Button icon={<LeftOutlined />} onClick={goToPreviousMonth} />
            <Button icon={<RightOutlined />} onClick={goToNextMonth} />
          </div>
        </div>
        <Button type="primary" onClick={() => setIsModalVisible(true)}>
          Add Expense
        </Button>
      </div>

      {sortedDates.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center shadow-sm">
          <Empty description={<span className="text-gray-500">No expenses recorded for this month.</span>} />
        </Card>
      ) : (
        <div className="space-y-6">
          {sortedDates.map((date) => (
            <div key={date}>
              <Typography.Title level={5} className="!mb-2 border-b pb-2">
                {new Date(date).toLocaleDateString('en-IN', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}
              </Typography.Title>
              <List
                itemLayout="horizontal"
                dataSource={groupedExpenses[date]}
                renderItem={(item) => {
                  const account = accounts.find(acc => acc.id === item.accountId)
                  return (
                    <List.Item
                      actions={[
                        <Button type="link" icon={<EditOutlined />} onClick={() => handleEditClick(item)} />,
                        <Button type="link" danger icon={<DeleteOutlined />} onClick={() => handleDeleteExpense(item)} />
                      ]}
                    >
                      <List.Item.Meta
                        title={<span className="capitalize">{item.type}</span>}
                        description={
                          <div className="flex flex-col">
                            <span>{item.notes}</span>
                            <span className="text-xs text-gray-400">Paid from: {account?.name || 'N/A'}</span>
                          </div>
                        }
                      />
                      <Typography.Text type="danger" className="font-semibold">
                        - ₹{item.amount.toLocaleString('en-IN')}
                      </Typography.Text>
                    </List.Item>
                  )
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Add Expense Modal */}
      <Modal
        title={editingExpense ? "Edit Expense" : "Record a New Expense"}
        open={isModalVisible}
        onCancel={closeModal}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleSaveExpense} className="mt-4" initialValues={{ date: null }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="date" label="Expense Date" rules={[{ required: true }]}>
                <DatePicker className="w-full" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="amount" label="Expense Amount" rules={[{ required: true }]}>
                <InputNumber className="w-full" placeholder="Enter amount" prefix="₹" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="type" label="Expense Type" rules={[{ required: true }]}>
            <Select placeholder="Select category">
              <Select.Option value="food">Food</Select.Option>
              <Select.Option value="transport">Transport</Select.Option>
              <Select.Option value="shopping">Shopping</Select.Option>
              <Select.Option value="bills">Bills & Utilities</Select.Option>
              <Select.Option value="entertainment">Entertainment</Select.Option>
              <Select.Option value="other">Other</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="accountId" label="Account" rules={[{ required: true }]}>
            <Select placeholder="Select account">
              {accounts.map((acc) => (
                <Select.Option key={acc.id} value={acc.id}>
                  {acc.name} (Balance: ₹{acc.balance.toLocaleString('en-IN')})
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="notes" label="Notes (Optional)">
            <Input.TextArea rows={2} placeholder="e.g. Lunch with colleagues" />
          </Form.Item>
          <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-4">
            <Button onClick={closeModal}>Cancel</Button>
            <Button type="primary" htmlType="submit">Save Expense</Button>
          </div>
        </Form>
      </Modal>
    </div>
  )
}