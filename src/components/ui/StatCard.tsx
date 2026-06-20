import { Card, Statistic, Typography } from 'antd'

type StatCardProps = {
  title: string
  value: number | string
  suffix?: string
  description: string
}

export function StatCard({ title, value, suffix, description }: StatCardProps) {
  return (
    <Card
      className="rounded-[28px] border-0 shadow-[0_16px_50px_rgba(19,42,19,0.08)]"
      styles={{ body: { padding: 24 } }}
    >
      <Typography.Text className="!text-xs !font-semibold uppercase tracking-[0.24em] !text-[#6a7c59]">
        {title}
      </Typography.Text>
      <Statistic
        value={value}
        suffix={suffix}
        valueStyle={{
          color: '#132a13',
          fontSize: '2rem',
          fontWeight: 700,
          lineHeight: 1.1,
          marginTop: 12,
        }}
      />
      <Typography.Paragraph className="!mb-0 !mt-3 !text-sm !leading-6 !text-[#4b6040]">
        {description}
      </Typography.Paragraph>
    </Card>
  )
}
