import { BookOpen, Download as DownloadIcon, Mail } from 'lucide-react'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'
import { SITE } from '@/config/site'
import Section from '../Section'

const INSTALL_STEPS = [
  'Descarga el archivo APK en tu teléfono.',
  'Si Android lo solicita, permite la instalación desde esta fuente.',
  'Abre el archivo descargado y toca "Instalar".',
]

// Mientras SITE.apk.url esté vacío se muestra el estado "Próximamente".
export default function Download() {
  const { url, version, size, minAndroid } = SITE.apk
  const manual = SITE.manual
  const available = Boolean(url)

  const details = [
    ['Versión', version],
    ['Tamaño', size],
    ['Requiere', minAndroid],
  ].filter(([, value]) => value)

  const notifyHref = SITE.contactEmail
    ? `mailto:${SITE.contactEmail}?subject=${encodeURIComponent('Avísame cuando XíimbalApp esté disponible')}`
    : null

  return (
    <div className="relative bg-amber-100/50">
      {/* Onda orgánica superior (recorte sólido del color de fondo base para evitar líneas entre capas translúcidas) */}
      <div className="pointer-events-none relative -top-0.5 overflow-hidden text-amber-50" aria-hidden>
        <svg viewBox="0 0 1440 72" fill="currentColor" className="block h-10 w-full sm:h-16" preserveAspectRatio="none">
          <path d="M0,24 C360,78 720,-12 1080,42 C1260,68 1380,44 1440,28 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <Section
        id="descargar"
        title="¿Listo para explorar?"
        subtitle={
          available
            ? 'Por ahora, puedes disfrutar de XíimbalApp en dispositivos Android. ¡Descárgala y descubre tu próxima aventura!'
            : 'Disponible muy pronto para su descarga. ¡Esperanos y encuentra tu próxima aventura con XíimbalApp!'
        }
        align="center"
      >
        <Reveal className="mx-auto max-w-3xl rounded-3xl border border-amber-100 bg-white p-6 text-center shadow-xl shadow-amber-950/10 sm:rounded-[2.5rem] sm:p-12">
          <div className="relative mx-auto flex size-24 items-center justify-center sm:size-26">
            <span
              className="absolute inset-0 animate-circle-pulse rounded-4xl bg-amber-400/45 motion-reduce:animate-none"
              aria-hidden
            />
            <span className="relative flex size-18 items-center justify-center rounded-3xl bg-amber-950 p-3 shadow-lg shadow-amber-950/25 ring-1 ring-amber-800/50 sm:size-20">
              <img
                src="/favicon.png"
                alt="Ícono de XíimbalApp"
                className="size-full object-contain"
              />
            </span>
          </div>

          <h3 className="mt-5 text-xl font-extrabold sm:mt-6 sm:text-3xl">XíimbalApp para Android</h3>

          {details.length > 0 && (
            <dl className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-3">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-amber-800">{label}</dt>
                  <dd className="font-extrabold">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-4 sm:mt-8">
            {available ? (
              <Button href={url} size="lg" className="w-full sm:w-auto">
                <DownloadIcon className="size-5" aria-hidden />
                Descargar APK
              </Button>
            ) : (
              <>
                <Button
                  size="lg"
                  disabled
                  className="w-full disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-amber-950 sm:w-auto"
                >
                  <DownloadIcon className="size-5" aria-hidden />
                  Descargar APK
                </Button>
                {/*notifyHref && (
                  <Button href={notifyHref} variant="outline" size="lg">
                    <Mail className="size-5" aria-hidden />
                    Avísame cuando esté lista
                  </Button>
                )*/}
              </>
            )}
          </div>

          {manual?.url && (
            <p className="mt-3.5 text-sm sm:mt-4 sm:text-base">
              <a
                href={manual.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-amber-800 underline decoration-amber-800/40 underline-offset-4 transition-colors hover:text-amber-950 hover:decoration-amber-950"
              >
                <BookOpen className="size-4 shrink-0" aria-hidden />
                <span>Descargar {manual.title ? manual.title.toLowerCase() : 'manual de usuario'}</span>
              </a>
            </p>
          )}

          <div className="mt-8 border-t border-amber-100 pt-6 text-left sm:mt-10 sm:pt-8">
            <h4 className="text-center text-base font-extrabold text-amber-800 sm:text-lg">Cómo instalarla</h4>
            <ol className="relative mt-5 grid gap-4 sm:grid-cols-3">
              <div
                className="pointer-events-none absolute bottom-4 left-4.25 top-4 border-l-2 border-dashed border-amber-300/80 sm:hidden"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute left-[18%] right-[18%] top-4.5 hidden border-t-2 border-dashed border-amber-300/80 sm:block"
                aria-hidden
              />
              {INSTALL_STEPS.map((step, index) => (
                <li key={step} className="relative flex items-start gap-3.5 sm:flex-col sm:items-center sm:gap-3 sm:text-center">
                  <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-500 font-extrabold text-amber-950 ring-4 ring-white">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-sm leading-snug text-amber-800 sm:pt-0 sm:text-base">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Section>
    </div>
  )
}
