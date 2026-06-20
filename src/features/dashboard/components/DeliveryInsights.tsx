import { Progress, Space, Tag, Typography } from 'antd'
import { formatPercent } from '@/utils/formatters'

type DeliveryInsightsProps = {
  adoptionRate: number
  microfrontends: string[]
}

export function DeliveryInsights({ adoptionRate, microfrontends }: DeliveryInsightsProps) {
  return (
    <section className="rounded-[32px] border border-white/50 bg-white/70 p-6 shadow-[0_20px_65px_rgba(19,42,19,0.08)] backdrop-blur">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Typography.Title level={3} className="!mb-2 !text-[#132a13]">
            Delivery insights
          </Typography.Title>
          <Typography.Paragraph className="!mb-0 max-w-2xl !text-[#4b6040]">
            Shared components, utilities, and federated boundaries are already prepared so future feature teams can
            ship independently without reshaping the host shell.
          </Typography.Paragraph>
        </div>
        <div className="min-w-[220px] rounded-[24px] bg-[#f6f2df] px-5 py-4">
          <Typography.Text className="!text-xs !font-semibold uppercase tracking-[0.2em] !text-[#8c6a10]">
            State adoption
          </Typography.Text>
          <Typography.Title level={2} className="!mb-0 !mt-2 !text-[#132a13]">
            {formatPercent(adoptionRate)}
          </Typography.Title>
        </div>
      </div>
      <Progress
        percent={Math.round(adoptionRate * 100)}
        strokeColor="#2f6f3e"
        trailColor="#d6dcc9"
        showInfo={false}
      />
      <Space className="mt-5 flex flex-wrap">
        {microfrontends.map((entry) => (
          <Tag key={entry} className="rounded-full border-0 bg-[#e6f0e1] px-3 py-1 text-sm font-medium text-[#2f6f3e]">
            {entry}
          </Tag>
        ))}
      </Space>
    </section>
  )
}
