import React from 'react';
import ReactECharts from 'echarts-for-react';

interface MunicipalityChartProps {
  title: string;
  data: { name: string; value: number }[];
  type?: 'line' | 'bar' | 'pie';
  color?: string;
}

const MunicipalityChart = ({ title, data, type = 'line', color = '#4f46e5' }: MunicipalityChartProps) => {
  const option = {
    title: {
      text: title,
      textStyle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#64748b',
        fontFamily: 'Inter, sans-serif'
      },
      top: 0,
      left: 0
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#fff',
      borderColor: '#e2e8f0',
      borderWidth: 1,
      textStyle: { color: '#1e293b', fontSize: 12 },
      padding: [8, 12],
      borderRadius: 8,
      shadowBlur: 10,
      shadowColor: 'rgba(0,0,0,0.05)'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.name),
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      axisLabel: { color: '#94a3b8', fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } },
      axisLabel: { color: '#94a3b8', fontSize: 10 }
    },
    series: [
      {
        data: data.map(d => d.value),
        type: type,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        itemStyle: { color: color },
        areaStyle: type === 'line' ? {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: `${color}33` },
              { offset: 1, color: `${color}00` }
            ]
          }
        } : undefined,
        barWidth: '40%',
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.1)'
          }
        }
      }
    ]
  };

  return (
    <div className="w-full h-64">
      <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
    </div>
  );
};

export default MunicipalityChart;