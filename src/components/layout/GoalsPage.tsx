import { useState } from 'react'
import { Button, Card, Col, DatePicker, Empty, Form, Input, InputNumber, List, Row, Select, Switch, Typography } from 'antd'
import { create } from 'zustand'

interface Goal {
  id: string
  name: string
  type: string
  targetAmount: number
  startDate: string
  endDate: string
  suggestionsEnabled: boolean
}

interface GoalState {
  goals: Goal[]
  addGoal: (goal: Goal) => void
}

const useGoalStore = create<GoalState>((set) => ({
  goals: [],
  addGoal: (goal) => set((state) => ({ goals: [...state.goals, goal] })),
}))

export function GoalsPage() {
  const { goals, addGoal } = useGoalStore()
  const [isFormVisible, setIsFormVisible] = useState(false)
  const [form] = Form.useForm()

  const handleAddGoal = (values: any) => {
    addGoal({
      id: Date.now().toString(),
      name: values.name,
      type: values.type,
      targetAmount: values.targetAmount,
      startDate: values.dateRange[0].toISOString(),
      endDate: values.dateRange[1].toISOString(),
      suggestionsEnabled: values.suggestionsEnabled || false,
    })
    setIsFormVisible(false)
    form.resetFields()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Typography.Title level={3} className="!mb-0">My Financial Goals</Typography.Title>
        {goals.length > 0 && !isFormVisible && (
          <Button type="primary" onClick={() => setIsFormVisible(true)}>
            Add New Goal
          </Button>
        )}
      </div>

      {goals.length === 0 && !isFormVisible ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center shadow-sm">
          <Empty description={<span className="text-gray-500">No goals currently defined.</span>} />
          <Button type="primary" className="mt-6" size="large" onClick={() => setIsFormVisible(true)}>
            ADD GOALS
          </Button>
        </Card>
      ) : isFormVisible ? (
        <Card className="shadow-sm">
          <Typography.Title level={4} className="!mb-6">Create a New Goal</Typography.Title>
          <Form form={form} layout="vertical" onFinish={handleAddGoal}>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="name" label="Goal Name" rules={[{ required: true }]}>
                  <Input placeholder="e.g. Downpayment for a house" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="type" label="Goal Type" rules={[{ required: true }]}>
                  <Select placeholder="Select type">
                    <Select.Option value="savings">Savings</Select.Option>
                    <Select.Option value="investment">Investment</Select.Option>
                    <Select.Option value="debt_payoff">Debt Payoff</Select.Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="targetAmount" label="Target Amount" rules={[{ required: true }]}>
                  <InputNumber className="w-full" placeholder="Enter target amount" prefix="₹" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="dateRange" label="Start & End Date" rules={[{ required: true }]}>
                  <DatePicker.RangePicker className="w-full" />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item name="suggestionsEnabled" valuePropName="checked">
              <div className="flex items-center gap-3">
                <Switch />
                <span>Enable smart suggestions for this goal</span>
              </div>
            </Form.Item>
            <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-4">
              <Button onClick={() => setIsFormVisible(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit">Save Goal</Button>
            </div>
          </Form>
        </Card>
      ) : (
        <List
          grid={{ gutter: 16, xs: 1, sm: 2, md: 3 }}
          dataSource={goals}
          renderItem={(goal) => (
            <List.Item>
              <Card title={goal.name} className="shadow-sm border-t-4 border-t-blue-500">
                <p className="mb-2 text-xs font-semibold tracking-wider text-gray-500">
                  {goal.type.replace('_', ' ').toUpperCase()}
                </p>
                <Typography.Title level={3} className="!mb-4 !mt-0 text-[#2f6f3e]">
                  ₹{goal.targetAmount.toLocaleString('en-IN')}
                </Typography.Title>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><strong>Start:</strong> {new Date(goal.startDate).toLocaleDateString()}</p>
                  <p><strong>Target:</strong> {new Date(goal.endDate).toLocaleDateString()}</p>
                  <p><strong>Suggestions:</strong> {goal.suggestionsEnabled ? 'Active' : 'Inactive'}</p>
                </div>
              </Card>
            </List.Item>
          )}
        />
      )}
    </div>
  )
}