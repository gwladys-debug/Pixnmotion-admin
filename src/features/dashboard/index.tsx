import { useState } from 'react'
import { Camera, Video, FileText, Gauge, ExternalLink } from 'lucide-react'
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

function getScoreColor(score: number | null) {
  if (score === null) return 'text-muted-foreground'
  if (score >= 90) return 'text-emerald-400'
  if (score >= 50) return 'text-amber-400'
  return 'text-red-400'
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
        <div className='mb-2 flex flex-wrap items-center justify-between gap-2'>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>
              Tableau de bord — Pix&apos;nMotion
            </h1>
            <p className='text-sm text-muted-foreground'>
              Suivi des contenus photo/vidéo, demandes de devis et visibilité du site.
            </p>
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

          <TabsContent value='overview' className='space-y-4'>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Projets Photo
                  </CardTitle>
                  <Camera className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>—</div>
                  <p className='text-xs text-muted-foreground'>
                    À connecter à vos projets publiés
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Projets Vidéo &amp; Réseaux
                  </CardTitle>
                  <Video className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>—</div>
                  <p className='text-xs text-muted-foreground'>
                    YouTube, Instagram &amp; clips
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Demandes de devis
                  </CardTitle>
                  <FileText className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>—</div>
                  <p className='text-xs text-muted-foreground'>
                    Mariages, événements &amp; corporate
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Score SEO Lighthouse
                  </CardTitle>
                  <Gauge className='h-4 w-4 text-muted-foreground' />
                </CardHeader>
                <CardContent>
                  <div
                    className={`text-2xl font-bold ${getScoreColor(lighthouse.seo)}`}
                  >
                    {lighthouse.seo !== null ? `${lighthouse.seo}/100` : '—'}
                  </div>
                  <p className='text-xs text-muted-foreground'>
                    {lighthouse.checkedAt}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                  <CardTitle>Visibilité &amp; Audit Lighthouse</CardTitle>
                  <CardDescription>
                    Scores de {SITE_URL} — {lighthouse.checkedAt}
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
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
                  {metrics.map((item) => (
                    <div
                      key={item.label}
                      className='rounded-xl border border-border bg-card/50 p-4 text-center'
                    >
                      <p className='text-xs text-muted-foreground'>
                        {item.label}
                      </p>
                      <p
                        className={`mt-1 text-2xl font-bold ${getScoreColor(
                          item.value
                        )}`}
                      >
                        {item.value !== null ? `${item.value}` : '—'}
                      </p>
                    </div>
                  ))}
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
                        className={`mt-1 text-3xl font-bold ${getScoreColor(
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
    href: 'dashboard/overview',
    isActive: true,
    disabled: false,
  },
]