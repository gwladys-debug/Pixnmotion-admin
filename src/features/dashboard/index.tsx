import { useState } from 'react'
import {
  Camera,
  Video,
  FileText,
  Gauge,
  ExternalLink,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { TopNav } from '@/components/layout/top-nav'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Analytics } from './components/analytics'

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://www.pixnmotion.com'

interface LighthouseScores {
  performance: number | null
  accessibility: number | null
  bestPractices: number | null
  seo: number | null
  checkedAt: string
}

function getScoreTextColor(score: number | null) {
  if (score === null) return 'text-muted-foreground'
  if (score >= 90) return 'text-emerald-500'
  if (score >= 50) return 'text-amber-500'
  return 'text-rose-500'
}

function getScoreBarColor(score: number | null) {
  if (score === null) return 'bg-muted'
  if (score >= 90) return 'bg-emerald-500'
  if (score >= 50) return 'bg-amber-500'
  return 'bg-rose-500'
}

export function Dashboard() {
  const [lighthouse] = useState<LighthouseScores>({
    performance: 94,
    accessibility: 96,
    bestPractices: 95,
    seo: 92,
    checkedAt: 'Dernier relevé manuel',
  })

  const pageSpeedUrl = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(
    SITE_URL
  )}`

  const metrics = [
    { label: 'Performance', value: lighthouse.performance },
    { label: 'Accessibilité', value: lighthouse.accessibility },
    { label: 'Bonnes pratiques', value: lighthouse.bestPractices },
    { label: 'SEO', value: lighthouse.seo },
  ]

  return (
    <>
      <Header>
        <TopNav links={topNav} className='me-auto' />
        <Search />
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </Header>

      <Main>
        {/* Bannière d'en-tête */}
        <div className='mb-5 rounded-2xl border border-border/80 bg-gradient-to-r from-amber-500/10 via-card to-card p-5 shadow-sm'>
          <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <div className='space-y-1'>
              <div className='inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400'>
                <Sparkles className='h-3.5 w-3.5' />
                Espace Studio • Martinique
              </div>
              <h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
                Tableau de bord — Pix&apos;nMotion
              </h1>
              <p className='text-sm text-muted-foreground'>
                Pilotage des productions photo &amp; vidéo, demandes de devis et
                visibilité web.
              </p>
            </div>

            <Button
              type='button'
              variant='outline'
              size='sm'
              className='w-fit border-amber-500/30 hover:border-amber-500/60'
              asChild
            >
              <a href={SITE_URL} target='_blank' rel='noopener noreferrer'>
                Voir le site vitrine
                <ExternalLink className='ml-1.5 h-3.5 w-3.5' />
              </a>
            </Button>
          </div>
        </div>

        <Tabs
          orientation='vertical'
          defaultValue='overview'
          className='space-y-4'
        >
          <div className='w-full overflow-x-auto pb-2'>
            <TabsList>
              <TabsTrigger value='overview'>Vue d&apos;ensemble</TabsTrigger>
              <TabsTrigger value='lighthouse'>Visibilité Lighthouse</TabsTrigger>
              <TabsTrigger value='analytics'>Statistiques</TabsTrigger>
              <TabsTrigger value='reports' disabled>
                Rapports
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value='overview' className='space-y-5'>
            {/* Cartes indicateurs */}
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              <Card className='border-border/80 transition-colors hover:border-amber-500/40'>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Projets Photo
                  </CardTitle>
                  <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400'>
                    <Camera className='h-4 w-4' />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>—</div>
                  <p className='mt-1 text-xs text-muted-foreground'>
                    Galeries &amp; reportages publiés
                  </p>
                </CardContent>
              </Card>

              <Card className='border-border/80 transition-colors hover:border-amber-500/40'>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Projets Vidéo &amp; Réseaux
                  </CardTitle>
                  <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400'>
                    <Video className='h-4 w-4' />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>—</div>
                  <p className='mt-1 text-xs text-muted-foreground'>
                    YouTube, Instagram &amp; formats courts
                  </p>
                </CardContent>
              </Card>

              <Card className='border-border/80 transition-colors hover:border-amber-500/40'>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Demandes de devis
                  </CardTitle>
                  <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400'>
                    <FileText className='h-4 w-4' />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>—</div>
                  <p className='mt-1 text-xs text-muted-foreground'>
                    Mariages, événements &amp; corporate
                  </p>
                </CardContent>
              </Card>

              <Card className='border-border/80 transition-colors hover:border-amber-500/40'>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Score SEO Lighthouse
                  </CardTitle>
                  <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
                    <Gauge className='h-4 w-4' />
                  </div>
                </CardHeader>
                <CardContent>
                  <div
                    className={`text-2xl font-bold ${getScoreTextColor(
                      lighthouse.seo
                    )}`}
                  >
                    {lighthouse.seo !== null ? `${lighthouse.seo}/100` : '—'}
                  </div>
                  <p className='mt-1 text-xs text-muted-foreground'>
                    {lighthouse.checkedAt}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Bloc Visibilité Lighthouse avec jauges */}
            <Card className='border-border/80 shadow-sm'>
              <CardHeader className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                  <CardTitle className='text-base sm:text-lg'>
                    Visibilité &amp; Audit Lighthouse
                  </CardTitle>
                  <CardDescription>
                    {SITE_URL} • {lighthouse.checkedAt}
                  </CardDescription>
                </div>
                <Button type='button' variant='outline' size='sm' asChild>
                  <a
                    href={pageSpeedUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Ouvrir PageSpeed Insights
                    <ExternalLink className='ml-1.5 h-3.5 w-3.5' />
                  </a>
                </Button>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                  {metrics.map((item) => {
                    const widthPct =
                      item.value !== null
                        ? Math.max(0, Math.min(100, item.value))
                        : 0
                    return (
                      <div
                        key={item.label}
                        className='rounded-xl border border-border/70 bg-muted/30 p-4'
                      >
                        <div className='flex items-baseline justify-between'>
                          <p className='text-xs font-medium text-muted-foreground'>
                            {item.label}
                          </p>
                          <p
                            className={`text-xl font-bold ${getScoreTextColor(
                              item.value
                            )}`}
                          >
                            {item.value !== null ? `${item.value}` : '—'}
                          </p>
                        </div>
                        <div className='mt-3 h-2 w-full overflow-hidden rounded-full bg-muted'>
                          <div
                            className={`h-full rounded-full transition-all ${getScoreBarColor(
                              item.value
                            )}`}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='lighthouse' className='space-y-4'>
            <Card>
              <CardHeader>
                <CardTitle>Détail de la visibilité Lighthouse</CardTitle>
                <CardDescription>
                  Vérifiez la rapidité d&apos;affichage des galeries photo/vidéo,
                  l&apos;accessibilité et le référencement naturel de {SITE_URL}.
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
                  {metrics.map((item) => (
                    <div
                      key={item.label}
                      className='rounded-xl border border-border p-4 text-center'
                    >
                      <p className='text-xs text-muted-foreground'>
                        {item.label}
                      </p>
                      <p
                        className={`mt-1 text-3xl font-bold ${getScoreTextColor(
                          item.value
                        )}`}
                      >
                        {item.value !== null ? `${item.value}/100` : '—'}
                      </p>
                    </div>
                  ))}
                </div>
                <Button type='button' asChild>
                  <a
                    href={pageSpeedUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Lancer un audit complet sur PageSpeed Insights
                    <ExternalLink className='ml-1.5 h-4 w-4' />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value='analytics' className='space-y-4'>
            <Analytics />
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}

const topNav = [
  {
    title: "Vue d'ensemble",
    href: '/',
    isActive: true,
    disabled: false,
  },
]