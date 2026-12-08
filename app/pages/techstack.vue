<script setup lang="ts">
import { Braces, CodeXml, Database, GitBranch, Monitor, Smartphone, Terminal } from '@lucide/vue'

usePortfolioSeo(
  'Tech Stack',
  'Explore the programming languages, databases, and tools Georcy Nilo Perez is learning and using.',
)

const skills = [
  { name: 'HTML', category: 'Web', icon: CodeXml, description: 'Structuring clear, accessible web pages.' },
  { name: 'CSS', category: 'Web', icon: Braces, description: 'Styling responsive and engaging interfaces.' },
  { name: 'Python', category: 'Programming', icon: Terminal, description: 'A versatile language for scripting and problem solving.' },
  { name: 'Java', category: 'Programming', icon: Braces, description: 'Learning object-oriented programming and application development.' },
  { name: 'JavaScript', category: 'Programming', icon: CodeXml, description: 'Adding interactive behavior to web applications.' },
  { name: 'MySQL', category: 'Databases', icon: Database, description: 'Working with relational data and SQL queries.' },
  { name: 'PostgreSQL', category: 'Databases', icon: Database, description: 'Exploring a feature-rich relational database system.' },
  { name: 'Android Studio', category: 'Platforms', icon: Smartphone, description: 'The development environment for Android applications.' },
  { name: 'Kotlin', category: 'Programming', icon: Braces, description: 'A modern language for Android development.' },
  { name: 'Git', category: 'Tools', icon: GitBranch, description: 'Tracking changes and collaborating on code.' },
  { name: 'GitHub', category: 'Tools', icon: CodeXml, description: 'Hosting code and collaborating on projects.' },
  { name: 'VS Code', category: 'Tools', icon: Monitor, description: 'A flexible editor for everyday development.' },
]

const categoryCounts = computed(() => {
  const counts = new Map<string, number>()
  for (const skill of skills) counts.set(skill.category, (counts.get(skill.category) ?? 0) + 1)
  return Array.from(counts, ([name, count]) => ({ name, count }))
})
</script>

<template>
  <div class="container mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
    <SectionHeading
      eyebrow="Tools I’m learning"
      title="My tech stack"
      description="A growing toolkit across programming, web development, databases, and software tools."
    />

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <SkillCard
        v-for="skill in skills"
        :key="skill.name"
        v-bind="skill"
      />
    </div>

    <div class="mx-auto mt-8 max-w-3xl">
      <SkillsChart :categories="categoryCounts" />
    </div>
  </div>
</template>
