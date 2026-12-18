<script setup lang="ts">
import { BarChart } from 'echarts/charts'
import { AriaComponent, GridComponent, TooltipComponent } from 'echarts/components'
import { init, use } from 'echarts/core'
import type { ECharts, EChartsCoreOption } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

use([AriaComponent, BarChart, CanvasRenderer, GridComponent, TooltipComponent])

const props = defineProps<{
  categories: Array<{ name: string, count: number }>
}>()

const chartElement = ref<HTMLDivElement | null>(null)
let chart: ECharts | undefined

const chartOptions = computed<EChartsCoreOption>(() => ({
  aria: { enabled: true },
  color: ['#570df8'],
  grid: { left: 16, right: 16, top: 16, bottom: 24, containLabel: true },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  xAxis: {
    type: 'category',
    data: props.categories.map(category => category.name),
    axisTick: { alignWithLabel: true },
  },
  yAxis: {
    type: 'value',
    minInterval: 1,
    name: 'Skills',
  },
  series: [{
    name: 'Skills',
    type: 'bar',
    data: props.categories.map(category => category.count),
    barMaxWidth: 48,
    itemStyle: { borderRadius: [6, 6, 0, 0] },
  }],
}))

function resizeChart() {
  chart?.resize()
}

watch(chartOptions, (options) => {
  chart?.setOption(options)
}, { deep: true })

onMounted(() => {
  if (!chartElement.value) {
    throw new Error('Skill category chart element was not mounted.')
  }

  chart = init(chartElement.value)
  chart.setOption(chartOptions.value)
  window.addEventListener('resize', resizeChart)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart)
  chart?.dispose()
  chart = undefined
})
</script>

<template>
  <section class="card mt-10 border border-base-300 bg-base-100 shadow-sm" aria-labelledby="skill-category-title">
    <div class="card-body">
      <h2 id="skill-category-title" class="card-title font-display">Skills by category</h2>
      <p class="text-sm text-base-content/65">
        A count of the technologies listed above, grouped by category.
      </p>
      <div
        ref="chartElement"
        class="mt-2 h-72 w-full"
        role="img"
        :aria-label="`Bar chart showing ${categories.map(category => `${category.name}: ${category.count} ${category.count === 1 ? 'skill' : 'skills'}`).join(', ')} by category.`"
      />
      <ul class="sr-only">
        <li v-for="category in categories" :key="category.name">
          {{ category.name }}: {{ category.count }} {{ category.count === 1 ? 'skill' : 'skills' }}
        </li>
      </ul>
    </div>
  </section>
</template>
