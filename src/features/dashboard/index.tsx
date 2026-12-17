import { useState } from 'react'
import {
  Camera,
  Video,
  FileText,
  Gauge,
  RefreshCw,
  ExternalLink,
  PlusCircle,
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
import { Overview } from './components/overview'
import { RecentSales } from './components/recent-sales'

// Remplace par l'URL publique réelle du site vitrine Pix'nMotion
const SITE_URL = 'https://pixnmotion.com'

interface LighthouseScores {
  performance: number | null
  accessibility: number | null
  bestPractices: number | null
  seo: number | null
  checkedAt: string | null
}

function getScoreColor(score: number | null) {
  if (score === null) return 'text-muted-foreground'
  if (score >= 90) return 'text-emerald-400'
  if (score >= 50) return 'text-amber-400'
  return 'text-red-400'
}

export function Dashboard() {
  const [lighthouse, setLighthouse] = useState<LighthouseScores>({
    performance: 94,
    accessibility: 96,
    bestPractices: 95,
    seo: 92,
    checkedAt: 'Dernier relevé manuel',
  })
  const [isAuditing, setIsAuditing] = useState(false)
  const [auditError, setAuditError] = useState<string | null>(null)

  const handleRunLighthouseAudit = async () => {
    setIsAuditing(true)
    setAuditError(null)

    try {
      const endpoint = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(
        SITE_URL
      )}&category=PERFORMANCE&category=ACCESSIBILITY&category=BEST_PRACTICES&category=SEO`

      const res = await fetch(endpoint)
      if (!res.ok) {
        throw new Error('Impossible de récupérer le rapport PageSpeed.')
      }

      const data = await res.json()
      const categories = data?.lighthouseResult?.categories

      const toScore = (val?: number) =>
        typeof val === 'number' ? Math.round(val * 100) : null

      setLighthouse({
        performance: toScore(categories?.performance?.score),
        accessibility: toScore(categories?.accessibility?.score),
        bestPractices: toScore(categories?.['best-practices']?.score),
        seo: toScore(categories?.seo?.score),
        checkedAt: new Date().toLocaleString('fr-FR'),
      })
    } catch {
      setAuditError(
        "Audit en direct indisponible (vérifie que l'URL publique est accessible ou consulte PageSpeed Insights)."
      )
    } finally {
      setIsAuditing(false)
    }
  }

  const metrics = [
    {
      label: 'Performance',
      value: lighthouse.performance,
    },
    {
      label: 'Accessibilité',
      value: lighthouse.accessibility,
    },
    {
      label: 'Bonnes pratiques',
      value: lighthouse.bestPractices,
    },
    {
      label: 'SEO',
      value: lighthouse.seo,
    },
  ]

  return (
    <>
      {/* ===== En-tête supérieur ===== */}
      <Header>
        <TopNav links={topNav} className='me-auto' />
        <Search />
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </Header>

      {/* ===== Contenu principal ===== */}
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
          <div className='flex items-center space-x-2'>
            <Button asChild>
              <a href='#ajouter-medias'>
                <PlusCircle className='mr-2 h-4 w-4' />
                Ajouter des médias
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
                    {lighthouse.checkedAt ?? 'Non vérifié'}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Bloc Visibilité Lighthouse directement visible */}
            <Card>
              <CardHeader className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                  <CardTitle>Visibilité &amp; Audit Lighthouse</CardTitle>
                  <CardDescription>
                    Scores de {SITE_URL} — {lighthouse.checkedAt ?? 'En attente'}
                  </CardDescription>
                </div>
                <div className='flex flex-wrap items-center gap-2'>
                  <Button
                    type='button'
                    variant='outline'
                    size='sm'
                    onClick={handleRunLighthouseAudit}
                    disabled={isAuditing}
                  >
                    <RefreshCw
                      className={`mr-2 h-4 w-4 ${isAuditing ? 'animate-spin' : ''}`}
                    />
                    {isAuditing ? 'Analyse...' : 'Tester maintenant'}
                  </Button>
                  <Button type='button' variant='ghost' size='sm' asChild>
                    <a
                      href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(
                        SITE_URL
                      )}`}
                      target='_blank'
                      rel='noopener noreferrer'
                    >
                      PageSpeed
                      <ExternalLink className='ml-1.5 h-3.5 w-3.5' />
                    </a>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {auditError && (
                  <p className='mb-4 text-xs text-amber-400'>{auditError}</p>
                )}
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

            <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
              <Card className='col-span-1 lg:col-span-4'>
                <CardHeader>
                  <CardTitle>Activité mensuelle</CardTitle>
                  <CardDescription>
                    À relier aux données réelles de votre back-end
                  </CardDescription>
                </CardHeader>
                <CardContent className='ps-2'>
                  <Overview />
                </CardContent>
              </Card>

              <Card className='col-span-1 lg:col-span-3'>
                <CardHeader>
                  <CardTitle>Dernières demandes / activités</CardTitle>
                  <CardDescription>
                    Remplacez les données fictives dans recent-sales.tsx
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RecentSales />
                </CardContent>
              </Card>
            </div>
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
                <Button
                  type='button'
                  onClick={handleRunLighthouseAudit}
                  disabled={isAuditing}
                >
                  <RefreshCw
                    className={`mr-2 h-4 w-4 ${isAuditing ? 'animate-spin' : ''}`}
                  />
                  {isAuditing
                    ? 'Analyse en cours...'
                    : 'Lancer un nouvel audit Lighthouse'}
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
  {
    title: 'Portfolio',
    href: 'dashboard/portfolio',
    isActive: false,
    disabled: false,
  },
  {
    title: 'Devis',
    href: 'dashboard/devis',
    isActive: false,
    disabled: true,
  },
  {
    title: 'Paramètres',
    href: 'dashboard/settings',
    isActive: false,
    disabled: false,
  },
]