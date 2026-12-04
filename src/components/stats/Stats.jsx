import { useState, useEffect, useRef } from 'react'
import {
  FaBicycle,
  FaWheelchair,
  FaFemale,
  FaFutbol,
  FaHandsHelping,
  FaVial,
} from 'react-icons/fa'
import { GiGoat } from 'react-icons/gi'
import './Stats.css'
import Water from '../../assets/img/projects/icons2/water.webp'
import Scholarship from '../../assets/img/projects/icons2/scholarship.webp'
import Food from '../../assets/img/projects/icons2/food.webp'
import Education from '../../assets/img/projects/icons2/education.webp'
import Medicine from '../../assets/img/projects/icons2/medicine.webp'
import DreamSchool from '../../assets/img/projects/icons2/Dream School.webp'
import MarriageGift from '../../assets/img/projects/icons2/Marrigae Gift.webp'
import Tree from '../../assets/img/projects/icons2/tree.webp'
import Home from '../../assets/img/projects/icons2/home.webp'
import AidPackages from '../../assets/img/projects/icons2/aid_packages.webp'

const INITIAL_VISIBLE_COUNT = 12

// Source: MTJF Program Data Beneficiaries — October 2026
// Ration Bags = Ramzan Ration (74,826) + Monthly Ration (96,654)
const STATS_DATA = [
  {
    id: 'disaster-rehab',
    icon: (
      <img
        src={Education}
        alt="Disaster Rehabilitation Relief"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '1,653,643',
    description: 'Disaster Rehabilitation Relief',
    iconColor: '#f6b319',
  },
  {
    id: 'aas-lab',
    icon: <FaVial aria-hidden />,
    statistic: '1,042,506',
    description: 'Aas Lab & Diagnostic Centre',
    iconColor: '#2cade3',
  },
  {
    id: 'health',
    icon: (
      <img
        src={Medicine}
        alt="Health"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '455,808',
    description: 'Health',
    iconColor: '#e02228',
  },
  {
    id: 'rations',
    icon: (
      <img
        src={Food}
        alt="Ration Bags Distributed"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '171,480',
    description: 'Ration Bags Distributed',
    iconColor: '#53af47',
  },
  {
    id: 'seed-of-change',
    icon: (
      <img
        src={Tree}
        alt="Seed of Change"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '169,686',
    description: 'Seed of Change',
    iconColor: '#53af47',
  },
  {
    id: 'water-wfp',
    icon: (
      <img
        src={Water}
        alt="Water Filtration Plants"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '75,000',
    description: 'Water Filtration Plants',
    iconColor: '#2cade3',
  },
  {
    id: 'qurbani',
    icon: <GiGoat aria-hidden />,
    statistic: '60,325',
    description: 'Qurbani',
    iconColor: '#f6b319',
  },
  {
    id: 'scholarship',
    icon: (
      <img
        src={Scholarship}
        alt="Education Scholarship Program"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '46,680',
    description: 'Education Scholarship Program',
    iconColor: '#e02228',
  },
  {
    id: 'financial-assistance',
    icon: (
      <img
        src={AidPackages}
        alt="Financial Assistance Program"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '29,172',
    description: 'Financial Assistance Program',
    iconColor: '#2cade3',
  },
  {
    id: 'dream-schools',
    icon: (
      <img
        src={DreamSchool}
        alt="Education Dream Schools"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '3,372',
    description: 'Education Dream Schools',
    iconColor: '#f6b319',
  },
  {
    id: 'marriage-gift',
    icon: (
      <img
        src={MarriageGift}
        alt="Marriage Gift Program"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '3,240',
    description: 'Marriage Gift Program',
    iconColor: '#e02228',
  },
  {
    id: 'hand-pump',
    icon: (
      <img
        src={Water}
        alt="Hand Pump Program"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '2,730',
    description: 'Hand Pump Program',
    iconColor: '#53af47',
  },
  {
    id: 'kasb-football',
    icon: <FaFutbol aria-hidden />,
    statistic: '1,980',
    description: 'KASB Football',
    iconColor: '#f6b319',
  },
  {
    id: 'community-services',
    icon: <FaHandsHelping aria-hidden />,
    statistic: '756',
    description: 'Community Services',
    iconColor: '#2cade3',
  },
  {
    id: 'maskan',
    icon: (
      <img
        src={Home}
        alt="MASKAN Program"
        width="50"
        height="50"
        loading="lazy"
        decoding="async"
      />
    ),
    statistic: '630',
    description: 'MASKAN Program',
    iconColor: '#e02228',
  },
  {
    id: 'kasb-sewing',
    icon: <FaFemale aria-hidden />,
    statistic: '624',
    description: 'KASB Sewing Machine Distribution',
    iconColor: '#53af47',
  },
  {
    id: 'wheelchair',
    icon: <FaWheelchair aria-hidden />,
    statistic: '342',
    description: 'Wheelchair Distribution Program',
    iconColor: '#2cade3',
  },
  {
    id: 'bike',
    icon: <FaBicycle aria-hidden />,
    statistic: '300',
    description: 'Bike Distribution',
    iconColor: '#f6b319',
  },
]

const AnimatedCounter = ({ targetValue, suffix = '' }) => {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const counterRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            animateCounter()
          }
        })
      },
      { threshold: 0.5 },
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current)
      }
    }
  }, [hasAnimated])

  const animateCounter = () => {
    const duration = 2000
    const steps = 60
    const increment = targetValue / steps
    const stepDuration = duration / steps

    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const newValue = Math.min(
        Math.floor(increment * currentStep),
        targetValue,
      )
      setCount(newValue)

      if (currentStep >= steps || newValue >= targetValue) {
        setCount(targetValue)
        clearInterval(timer)
      }
    }, stepDuration)
  }

  const formatNumber = (num) => num.toLocaleString()

  return (
    <span ref={counterRef}>
      {formatNumber(count)}
      {suffix}
    </span>
  )
}

const Stats = () => {
  const [showAll, setShowAll] = useState(false)

  const parseStatistic = (statString) => {
    const match = String(statString).match(/([\d,]+)(.*)/)
    if (match) {
      const numberStr = match[1].replace(/,/g, '')
      const suffix = match[2].trim()
      return {
        value: parseInt(numberStr, 10),
        suffix: suffix ? ` ${suffix}` : '',
      }
    }
    return { value: 0, suffix: '' }
  }

  const visibleStats = showAll
    ? STATS_DATA
    : STATS_DATA.slice(0, INITIAL_VISIBLE_COUNT)
  const hasMoreStats = STATS_DATA.length > INITIAL_VISIBLE_COUNT

  return (
    <section className="stats-section container py-64">
      <div className="stats-header text-center mb-48">
        <p className="heading-secondary mb-16">Since 2019 We Have</p>
        <h2>
          Brought Hope to 3.7 Million+ &nbsp; People, with your Help
        </h2>
      </div>

      <div className="stats-grid">
        {visibleStats.map((stat) => {
          const { value, suffix } = parseStatistic(stat.statistic)
          return (
            <div key={stat.id} className="stat-card card text-center">
              <div
                className="stat-icon-container"
                style={{ backgroundColor: stat.iconColor }}
              >
                <div className="stat-icon" style={{ color: 'white' }}>
                  {stat.icon}
                </div>
              </div>
              <h3 className="stat-number bold mb-8">
                <AnimatedCounter targetValue={value} suffix={suffix} />
              </h3>
              <p className="stat-description text-sm muted">{stat.description}</p>
            </div>
          )
        })}
      </div>

      {hasMoreStats && (
        <div className="stats-see-more">
          <button
            type="button"
            className="stats-see-more-btn bold"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'Show Less' : 'See More'}
          </button>
        </div>
      )}
    </section>
  )
}

export default Stats
