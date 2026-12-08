<script setup lang="ts">
import { BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import { init, use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import type { ECharts, EChartsOption } from 'echarts'

use([BarChart, GridComponent, TooltipComponent, CanvasRenderer])

const props = defineProps<{
  categories: Array<{ name: string; count: number }>
}>()

const chartElement = ref<HTMLDivElement | null>(null)
let chart: ECharts | undefined
let resizeChart: (() => void) | undefined

const chartOptions: EChartsOption = {
  animationDuration: 700,
  grid: { top: 12, right: 24, bottom: 12, left: 12, containLabel: true },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  xAxis: {
    type: 'value',
    minInterval: 1,
    axisLabel: { color: '#64748b' },
    splitLine: { lineStyle: { color: '#e2e8f0' } },
  },
  yAxis: {
    type: 'category',
    axisLabel: { color: '#334155' },
    axisLine: { show: false },
    axisTick: { show: false },
  },
  series: [{
    type: 'bar',
    barMaxWidth: 24,
    showBackground: true,
    backgroundStyle: { color: '#f1f5f9', borderRadius: 8 },
    itemStyle: { color: '#6656d9', borderRadius: [0, 8, 8, 0] },
    label: { show: true, position: 'right', color: '#334155' },
  }],
}

onMounted(() => {
  if (!chartElement.value) return

  chart = init(chartElement.value)
  chart.setOption({
    ...chartOptions,
    yAxis: { ...chartOptions.yAxis, data: props.categories.map(category => category.name) },
    series: [{
      type: 'bar',
      barMaxWidth: 24,
      showBackground: true,
      backgroundStyle: { color: '#f1f5f9', borderRadius: 8 },
      itemStyle: { color: '#6656d9', borderRadius: [0, 8, 8, 0] },
      label: { show: true, position: 'right', color: '#334155' },
      data: props.categories.map(category => category.count),
    }],
  })
  resizeChart = () => chart?.resize()
  window.addEventListener('resize', resizeChart)
})

onBeforeUnmount(() => {
  if (resizeChart) window.removeEventListener('resize', resizeChart)
  chart?.dispose()
})
</script>

<template>
  <section class="card border border-base-300 bg-base-100 shadow-sm" aria-labelledby="skills-chart-title">
    <div class="card-body">
      <div>
        <h2 id="skills-chart-title" class="card-title font-display">My toolkit, by category</h2>
        <p class="mt-1 text-sm text-base-content/60">A count of the technologies listed on this page.</p>
      </div>
      <div
        ref="chartElement"
        class="h-64 w-full"
        role="img"
        aria-label="Bar chart showing the number of technologies in each category"
      ></div>
    </div>
  </section>
</template>
