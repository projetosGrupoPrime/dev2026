import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Confetti from './Confetti'
import logo from './assets/logo_empresa.png'
import monteiro from './assets/history/monteiro.mp4'

const historyPhotos = Object.entries(
  import.meta.glob('./assets/history/*.{jpeg,jpg,png,webp}', { eager: true, import: 'default' }),
)
  .sort(([a], [b]) => Number(a.match(/(\d+)\.\w+$/)?.[1] ?? 0) - Number(b.match(/(\d+)\.\w+$/)?.[1] ?? 0))
  .map(([, src]) => src)

let stepHandler = null

export function consumeStep(direction) {
  return typeof stepHandler === 'function' && stepHandler(direction)
}

const ease = [0.22, 1, 0.36, 1]

function Reveal({ children, delay = 0, y = 22, className, style, x = 0 }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function CountUp({ value, decimals = 1, prefix = '', suffix = '', duration = 1.15 }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    let frame = 0
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / (duration * 1000))
      const eased = 1 - (1 - progress) ** 3
      setCurrent(value * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  const text = current.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <>
      {prefix}
      {text}
      {suffix}
    </>
  )
}

function DotIcon({ size = 86 }) {
  return (
    <span className="dot-icon" style={{ width: size, height: size }} aria-hidden="true">
      <span />
    </span>
  )
}

const years = [
  {
    year: '2021/2022',
    items: ['Fundação da Mailou Dev'],
  },
  {
    year: '2022',
    items: [
      'Contratação do 1º e do 2º funcionário',
      'Entrega do primeiro projeto (Manchester)',
    ],
  },
  {
    year: '2023',
    items: [
      'Lançamento do 1º produto: o Agenda Rápido',
      '3 clientes captados: ADE, Grêmio Whirlpool e AATUPY',
      'Contratação de mais 2 pessoas',
      'Mais de 7 clientes captados e novos projetos web entregues',
    ],
  },
  {
    year: '2024',
    items: [
      'Lançamento da plataforma Wedo',
      'Mais de 5 novos clientes e projetos, mantendo a base anterior',
      'Contratação de mais 1 pessoa',
    ],
  },
  {
    year: '2025',
    items: [
      'Contratação de mais 1 pessoa',
      '7 novos clientes captados',
      'Mudança para a nova sede da Mailou Dev',
      'Novas mesas, cadeiras e uma sala de reuniões',
      'Espaço 3 vezes maior que o anterior',
    ],
  },
  {
    year: '2026',
    items: [
      'Contratação de 2 novas pessoas e de Marketing SDR (Agenda Rápido)',
      '4 novos clientes captados',
      'Consultoria SaaS contratada para o Agenda Rápido',
    ],
  },
]

const growth = [
  { year: '2023', value: 33.5, label: '+33,5%' },
  { year: '2024', value: 28.8, label: '+28,8%' },
  { year: '2025', value: 36.3, label: '+36,3%' },
  { year: '2026*', value: 30.3, label: '+30,3%' },
]

const focuses = [
  'Segurança com IA',
  'Super automação RPA + IA',
  'Rescue de projetos com IA',
  'Smart Squad com IA',
  'Test as a Service',
]

const plan2027 = [
  {
    label: 'Consultoria SaaS',
    text: 'Contratar consultoria e marketing especializados em produtos SaaS, para expandir o Agenda Rápido e o Wedo.',
  },
  {
    label: 'Comercial',
    text: 'Dedicar mais esforço à área comercial e à capacitação para vendas.',
  },
  {
    label: 'Branding',
    text: 'Destinar mais recursos a marketing e à fixação das marcas.',
  },
  {
    label: 'Novo produto',
    text: 'Construir um novo produto, que já está em andamento.',
  },
]

function Cover() {
  return (
    <section className="slide cover">
      <div className="wm cover-wm">MAILOU DEV</div>
      <motion.div
        className="cover-ring"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease }}
      >
        <motion.img
          className="cover-logo"
          src={logo}
          alt="Mailou Dev"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease }}
        />
      </motion.div>
      <div className="cover-copy">
        <Reveal delay={0.15} className="cover-kicker">
          <svg className="slash" viewBox="0 0 369 523" aria-hidden="true">
            <polygon points="240,0 369,0 129,523 0,523" fill="#F9B13E" />
          </svg>
          <p className="eyebrow is-caps">Apresentação de fim de ano</p>
        </Reveal>
        <Reveal delay={0.28}>
          <h1>
            CRESCIMENTO DA
            <br />
            MAILOU DEV
          </h1>
        </Reveal>
        <Reveal delay={0.42}>
          <p className="cover-range">2022 a 2026</p>
        </Reveal>
      </div>
    </section>
  )
}

function Inicio() {
  return (
    <section className="slide inicio">
      <div className="wm inicio-wm">O INÍCIO</div>
      <div className="wm inicio-wm-brand">MAILOU DEV</div>
      <motion.span
        className="stroke-ring inicio-ring"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease }}
      />
      <div className="inicio-copy">
        <Reveal delay={0.12}>
          <p className="eyebrow">Onde tudo começou</p>
        </Reveal>
        <Reveal delay={0.24}>
          <h2>
            O INÍCIO DA
            <br />
            MAILOU DEV
          </h2>
        </Reveal>
        <Reveal delay={0.36}>
          <p className="inicio-story">
            A Mailou Dev nasceu das demandas do Grupo Prime, ainda antes de receber esse nome.
            Clientes do grupo buscavam empresas de desenvolvimento para integrações e automações.
          </p>
        </Reveal>
      </div>
      <Reveal delay={0.42} x={28} y={0} className="inicio-side">
        <article className="orange-card inicio-card">
          <p className="inicio-kicker">O primeiro grande projeto</p>
          <h3>RPA da We4u</h3>
          <span className="inicio-rule" />
          <p className="inicio-kicker">Na sequência</p>
          <h3>Portal web da Manchester</h3>
          <p className="inicio-detail">Desenvolvido para a renda variável.</p>
        </article>
      </Reveal>
    </section>
  )
}

function Timeline() {
  return (
    <section className="slide timeline">
      <div className="wm tl-wm">TEMPO</div>
      <header className="center-head">
        <Reveal delay={0.05}>
          <p className="eyebrow">De 2021 a 2026</p>
        </Reveal>
        <Reveal delay={0.16}>
          <h2>NOSSA LINHA DO TEMPO</h2>
        </Reveal>
      </header>
      <div className="tl">
        <motion.div
          className="tl-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        />
        <div className="tl-cols">
          {years.map((entry, index) => (
            <div className="tl-col" key={entry.year}>
              <motion.span
                className="tl-dot"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.28 + index * 0.08 }}
              />
              <Reveal delay={0.32 + index * 0.08} y={10}>
                <p className="tl-year">{entry.year}</p>
              </Reveal>
              <motion.article
                className="card tl-card"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.38 + index * 0.08, ease }}
              >
                {entry.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function History() {
  const [photo, setPhoto] = useState(0)
  const photoRef = useRef(photo)
  photoRef.current = photo

  useEffect(() => {
    historyPhotos.forEach((src) => {
      const image = new Image()
      image.src = src
    })
  }, [])

  useEffect(() => {
    stepHandler = (direction) => {
      const current = photoRef.current
      if (direction > 0 && current < historyPhotos.length - 1) {
        photoRef.current = current + 1
        setPhoto(photoRef.current)
        return true
      }
      if (direction < 0 && current > 0) {
        photoRef.current = current - 1
        setPhoto(photoRef.current)
        return true
      }
      return false
    }
    return () => {
      stepHandler = null
    }
  }, [])

  return (
    <section className="slide history">
      <header className="history-head">
        <p className="eyebrow">Em imagens</p>
        <h2>NOSSA HISTÓRIA</h2>
      </header>
      <div className="history-stage">
        <motion.img
          key={photo}
          className="history-photo"
          src={historyPhotos[photo]}
          alt={`Foto ${photo + 1} de ${historyPhotos.length} da história da Mailou Dev`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease }}
        />
        <p className="history-count">
          {String(photo + 1).padStart(2, '0')} <span>/ {String(historyPhotos.length).padStart(2, '0')}</span>
        </p>
      </div>
    </section>
  )
}

History.hint = 'setas para as fotos · F tela cheia'

function Jornada() {
  return (
    <section className="slide jornada">
      <motion.div
        className="jornada-panel"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, ease }}
      >
        <Reveal delay={0.35} className="jornada-foot">
          <DotIcon size={52} />
          <p>Cinco anos de faturamento, ano a ano.</p>
        </Reveal>
      </motion.div>
      <div className="jornada-main">
        <div className="wm jornada-wm">JORNADA</div>
        <Reveal delay={0.2} className="jornada-logo-wrap">
          <img className="jornada-logo" src={logo} alt="Mailou Dev" />
        </Reveal>
        <Reveal delay={0.28}>
          <h2>A JORNADA</h2>
        </Reveal>
        <Reveal delay={0.42}>
          <p className="jornada-range">2022 – 2026</p>
        </Reveal>
      </div>
    </section>
  )
}

function AnoAAno() {
  const max = 36.3
  return (
    <section className="slide ano">
      <div className="wm ano-wm">ANO A ANO</div>
      <div className="wm ano-wm-right">ANO A ANO</div>
      <header className="center-head ano-head">
        <Reveal delay={0.05}>
          <p className="eyebrow">Faturamento sobre o ano anterior</p>
        </Reveal>
        <Reveal delay={0.16}>
          <h2>CRESCIMENTO ANO A ANO</h2>
        </Reveal>
      </header>
      <div className="ano-grid">
        <Reveal delay={0.22} className="orange-card ano-hero">
          <span className="stroke-ring ano-hero-ring" />
          <p className="ano-hero-value">
            <CountUp value={30.3} prefix="+" suffix="%" />
          </p>
          <p className="ano-hero-label">2026 vs. 2025</p>
          <p className="ano-hero-note">
            O ano de 2026 ainda está em andamento: o período inclui valores que ainda vão vencer.
          </p>
        </Reveal>
        <Reveal delay={0.32} className="card ano-chart">
          <p className="ano-foot">* 2026 em andamento</p>
          <div className="bars">
            {growth.map((bar, index) => (
              <div className="bar-col" key={bar.year}>
                <motion.span
                  className="bar-label"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.12 }}
                >
                  {bar.label}
                </motion.span>
                <div className="bar-track">
                  <motion.div
                    className="bar"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.85, delay: 0.4 + index * 0.1, ease }}
                    style={{ height: `${(bar.value / max) * 100}%` }}
                  />
                </div>
                <span className="bar-year">{bar.year}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Media() {
  const rows = [
    ['2023', '+33,5%'],
    ['2024', '+28,8%'],
    ['2025', '+36,3%'],
    ['2026', '+30,3%'],
  ]
  return (
    <section className="slide media">
      <div className="wm media-wm">32,2%</div>
      <Reveal delay={0.1} className="orange-card media-card">
        <DotIcon size={64} />
        <ul>
          {rows.map(([year, value], index) => (
            <motion.li
              key={year}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.28 + index * 0.08, duration: 0.45, ease }}
            >
              <span>{year}</span>
              <strong>{value}</strong>
            </motion.li>
          ))}
        </ul>
      </Reveal>
      <div className="media-copy">
        <motion.span
          className="stroke-ring"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        />
        <Reveal delay={0.22}>
          <p className="eyebrow">Crescimento médio anual</p>
        </Reveal>
        <Reveal delay={0.32}>
          <p className="media-value">
            <CountUp value={32.2} suffix="%" />
          </p>
        </Reveal>
        <Reveal delay={0.48} className="media-caption">
          <span className="hairline" />
          <DotIcon size={42} />
          <p>Todos os anos perto ou acima de 30%: crescimento consistente de 2022 a 2026.</p>
        </Reveal>
      </div>
    </section>
  )
}

function TresVezes() {
  return (
    <section className="slide tres">
      <div className="wm tres-wm">3X</div>
      <div className="wm tres-wm-total">TOTAL</div>
      <Reveal delay={0.12} className="tres-note">
        <DotIcon size={48} />
        <p>
          Com o crescimento composto ano após ano, o faturamento da Mailou Dev chegou a cerca de três
          vezes o nível de 2022.
        </p>
      </Reveal>
      <Reveal delay={0.2} className="tres-side">
        <DotIcon size={52} />
        <p className="tres-avg">Média de 32,2% ao ano</p>
        <p>
          Crescimento composto: cada ano partiu de uma base maior que a do ano anterior.
        </p>
      </Reveal>
      <motion.article
        className="tres-block"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.18, ease }}
      >
        <span className="stroke-ring tres-ring" />
        <p className="tres-value">
          <CountUp value={205.5} prefix="+" suffix="%" />
        </p>
        <p>Cerca de 3 vezes o patamar de 2022</p>
        <p className="tres-sub">Acumulado de 2022 a 2026</p>
      </motion.article>
    </section>
  )
}

function Ia() {
  return (
    <section className="slide ia">
      <div className="wm ia-wm">IA</div>
      <header className="center-head">
        <Reveal delay={0.05}>
          <p className="eyebrow">Inteligência artificial</p>
        </Reveal>
        <Reveal delay={0.16}>
          <h2>FOCO PARA O PRÓXIMO ANO</h2>
        </Reveal>
      </header>
      <Reveal delay={0.28} className="ia-hub">
        <span>IA</span>
        <p>Ponto central</p>
      </Reveal>
      <div className="tl ia-tl">
        <motion.div
          className="tl-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.32, ease }}
        />
        <div className="ia-cols">
          {focuses.map((item, index) => (
            <div className="tl-col" key={item}>
              <motion.span
                className="tl-dot"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.4 + index * 0.08 }}
              />
              <motion.article
                className="card ia-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.46 + index * 0.08, ease }}
              >
                <p>{item}</p>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Plano() {
  return (
    <section className="slide plano">
      <div className="wm plano-wm">2027</div>
      <header className="center-head">
        <Reveal delay={0.05}>
          <p className="eyebrow">Produtos</p>
        </Reveal>
        <Reveal delay={0.16}>
          <h2>PLANEJAMENTO DE 2027</h2>
        </Reveal>
      </header>
      <Reveal delay={0.28} className="plano-focus">
        <p>Foco nos produtos existentes</p>
        <div>
          <span>Agenda Rápido</span>
          <span>Wedo</span>
        </div>
      </Reveal>
      <div className="plano-grid">
        {plan2027.map((item, index) => (
          <motion.article
            className="card plano-card"
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 + index * 0.1, ease }}
          >
            <p className="plano-label">{item.label}</p>
            <p>{item.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Registro() {
  const videoRef = useRef(null)
  const [soundLocked, setSoundLocked] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    const start = video.play()
    if (start) {
      start.catch(() => {
        video.muted = true
        video.play().then(() => setSoundLocked(true)).catch(() => setSoundLocked(true))
      })
    }
  }, [])

  const enableSound = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = false
    video.play()
    setSoundLocked(false)
  }

  return (
    <section className="slide registro">
      <div className="registro-dots" aria-hidden="true" />
      <header className="registro-head">
        <Reveal delay={0.05}>
          <p className="eyebrow">Arquivo oficial</p>
        </Reveal>
        <Reveal delay={0.14}>
          <h2>
            REGISTRO MAIS IMPORTANTE
            <br />
            DO ANO DE 2026
          </h2>
        </Reveal>
      </header>
      <Reveal delay={0.28} className="comic">
        <span className="comic-badge">2026</span>
        <video
          ref={videoRef}
          className="comic-video"
          src={monteiro}
          autoPlay
          playsInline
          controls
          loop
        />
        {soundLocked && (
          <button className="comic-sound" type="button" onClick={enableSound}>
            Ativar som
          </button>
        )}
      </Reveal>
    </section>
  )
}

function Obrigado() {
  return (
    <section className="slide thanks">
      <Confetti />
      <Reveal delay={0.1} className="thanks-meta">
        <p>Mailou Dev</p>
        <p>Crescimento de 2022 a 2026</p>
        <span className="hairline" />
      </Reveal>
      <div className="thanks-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          OBRIGADO!
        </motion.h2>
        <Reveal delay={0.4}>
          <p className="thanks-sub">Seguimos juntos</p>
        </Reveal>
      </div>
      <Reveal delay={0.55} className="thanks-foot">
        Apresentação de fim de ano
      </Reveal>
    </section>
  )
}

export const slides = [Cover, Inicio, Timeline, History, Jornada, AnoAAno, Media, TresVezes, Ia, Plano, Registro, Obrigado]
