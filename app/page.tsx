import { PortfolioSite } from '@/components/portfolio-site'
import { cms } from '@/lib/cms'

export default async function Page() {
  const [projectEntries, profileEntries] = await Promise.all([
    cms.getEntries('projects'),
    cms.getEntries('profile'),
  ])

  const projects = projectEntries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({
      title: entry.data.title,
      category: entry.data.category,
      summary: entry.data.summary,
      stack: entry.data.stack,
      accent: entry.data.accent,
    }))

  const profile = profileEntries[0]?.data

  if (!profile) {
    return <main className="mx-auto max-w-3xl px-6 py-24">Portfolio profile content is missing.</main>
  }

  return <PortfolioSite profile={profile} projects={projects} />
}
