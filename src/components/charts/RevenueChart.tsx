import { Area } from '@ant-design/charts'
import { Card } from 'antd'
import type { RevenueDatum } from '@/types'

type RevenueChartProps = {
  data: RevenueDatum[]
}

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <Card
      className="h-full rounded-[28px] border-0 shadow-[0_16px_50px_rgba(19,42,19,0.08)]"
      styles={{ body: { padding: 24 } }}
      title="Revenue trajectory"
    >
      <Area
        data={data}
        xField="month"
        yField="revenue"
        paddingBottom={0}
        height={260}
        style={{
          fill: 'linear-gradient(-90deg, rgba(47,111,62,0.35) 0%, rgba(255,194,41,0.12) 100%)',
        }}
        line={{ style: { stroke: '#2f6f3e', lineWidth: 3 } }}
        axis={{
          x: { title: false, labelAutoRotate: false },
          y: { title: false },
        }}
        tooltip={{
          items: [
            {
              channel: 'y',
              name: 'Revenue',
              valueFormatter: (value) => `$${Number(value).toLocaleString()}k`,
            },
          ],
        }}
      />
    </Card>
  )
}
