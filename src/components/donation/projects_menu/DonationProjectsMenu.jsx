import React, { useState, useMemo, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import { useDonation } from '../../../contexts/DonationContext'
import DonationProjectsMenuCard from './DonationProjectsMenuCard'
import DonationProjectsMenuForm from './DonationProjectsMenuForm'
import InitiativeDonationCard from './InitiativeDonationCard'
import DonationSidebar from './DonationSidebar'
import { getCheckoutPathForProjects } from '../../../lib/donationCheckoutPath'
import { useWebsiteDonationProjects } from '../../../hooks/useWebsiteDonationProjects'
import './DonationProjectsMenu.css'

import { FALLBACK_PROJECT_CARDS } from '../../../data/fallbackProjectCards'

export { FALLBACK_PROJECT_CARDS, FALLBACK_PROJECT_CARDS as projectCards }

const DonationProjectsMenu = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { projectId } = useParams()
  const { projectDonations, amount: totalDonationAmount, donationType, setDonationType, clearDonationData, updateProjectDonation, setRef } = useDonation()
  const projectCards = useWebsiteDonationProjects(FALLBACK_PROJECT_CARDS)
  const [selectedProjects, setSelectedProjects] = useState([])
  const [expandedProjectId, setExpandedProjectId] = useState(null)
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("General")
  const [qurbaniCurrency, setQurbaniCurrency] = useState('PKR')

  const QURBANI_PROJECT_IDS = ['qurbani-baraye-mustehqeen', 'qurbani']
  const QURBANI_EXCHANGE_RATES_PKR = useMemo(
    () => ({
      PKR: 1,
      CAD: 200,
      USD: 279,
      SAR: 74,
      AED: 76,
      GBP: 375,
      EUR: 326
    }),
    []
  )

  const isKnownProjectId = useMemo(
    () => (projectId ? projectCards.some((p) => p.id === projectId) : false),
    [projectId]
  )

  const hasInvalidProjectInUrl = Boolean(projectId && !isKnownProjectId)

  // Sync expanded state only for project ids that exist in projectCards
  useEffect(() => {
    if (projectId && isKnownProjectId) {
      const card = projectCards.find((p) => p.id === projectId)
      setExpandedProjectId(projectId)
      if (card) setSelectedProjects([card])
    } else if (!projectId) {
      setExpandedProjectId(null)
    }
  }, [projectId, isKnownProjectId])

  // Reset currency when leaving Qurbani project
  useEffect(() => {
    if (!QURBANI_PROJECT_IDS.includes(expandedProjectId) && qurbaniCurrency !== 'PKR') {
      setQurbaniCurrency('PKR')
    }
  }, [expandedProjectId, qurbaniCurrency])

  // Extract and store ref query parameter
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search)
    const refParam = searchParams.get('ref')
    if (refParam) {
      setRef(refParam)
    }
  }, [location.search, setRef])

  const numericAmount = (val) => {
    const n = Number(String(val).trim())
    return Number.isFinite(n) ? n : NaN
  }

  const handleSelectProject = (card) => {
    // console.log('handleSelectProject called with card:', card)
    
    // If project has initiatives, expand it and hide others
    // if (card.initiatives && card.initiatives.length > 0) {
      if (expandedProjectId === card.id) {
        // If already expanded, collapse it
        setExpandedProjectId(null)
        setSelectedProjects([])
        navigate({ pathname: '/donate', search: location.search }, { replace: true })
      } else {
        // Expand this project
        setExpandedProjectId(card.id)
        setSelectedProjects([card])
        navigate(
          { pathname: `/donate/${card.id}`, search: location.search },
          { replace: true }
        )
      }
    // } else {
    //   // Regular project without initiatives - toggle selection
    //   setExpandedProjectId(null)
    //   setSelectedProjects(prev => {
    //     console.log('Previous selectedProjects:', prev)
    //     const exists = prev.find(p => p.id === card.id)
    //     if (exists) {
    //       const filtered = prev.filter(p => p.id !== card.id)
    //       console.log('Removed card, new state:', filtered)
    //       return filtered
    //     } else {
    //       const added = [...prev, card]
    //       console.log('Added card, new state:', added)
    //       return added
    //     }
    //   })
    // }
    setMessage("")
  }

  // Filter projects based on selected category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === "General") {
      return projectCards // Show all projects when General is selected
    }
    return projectCards.filter(project => project.category === selectedCategory)
  }, [selectedCategory, projectCards])

  // Use total donation amount from context (already calculated from all sources)
  // No need to calculate separately - context handles it

  const handleSubmitDonation = async (quickDonateAmountValue) => {
    // Check if this is a Quick Donate from the form (when amount is passed)
    // Use the amount passed from the form (local state)
    if (quickDonateAmountValue && quickDonateAmountValue.toString().trim() !== '') {
      const numericAmount = Number(String(quickDonateAmountValue).trim())
      if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
        setMessage("⚠ Please enter a valid donation amount.")
        return
      }
      if (numericAmount < 100) {
        setMessage("⚠ Minimum donation amount is Rs. 100")
        return
      }
      
      // Determine project_id: expandedProject?.id or "general"
      const projectId = expandedProjectId || 'general'
      const expandedProject = expandedProjectId ? filteredProjects.find(p => p.id === expandedProjectId) : null
      
      setMessage("")
      
      // Create a unique quick donate item and add to projectDonations
      // This ensures it doesn't conflict with initiative card donations
      const quickDonateItem = {
        projectId: projectId,
        initiativeId: `quick-donate-${Date.now()}`, // Unique ID to avoid conflicts
        projectTitle: expandedProject?.title || 'General Donation',
        initiativeTitle: null,
        initiativeSubtitle: null,
        projectIcon: expandedProject?.icon || null,
        quantity: 1,
        donationType: donationType.toUpperCase(),
        basePrice: numericAmount,
        customAmount: 0,
        totalAmount: numericAmount
      }
      
      // Add to projectDonations in context (this will update the total amount)
      updateProjectDonation(quickDonateItem)
      
      // Navigate to checkout with the donation item
      navigate('/checkout')
      return
    }
    
    // Original logic for navigating to cards page
    // Prepare projects for navigation
    let projectsToNavigate = []
    
    if (expandedProjectId) {
      // If a project is expanded, use its selected initiatives
      const expandedProject = filteredProjects.find(p => p.id === expandedProjectId)
      if (expandedProject && expandedProject.initiatives) {
        // Get selected initiatives from selectedProjects
        const selectedInitiatives = selectedProjects
          .filter(p => p.parentProjectId === expandedProjectId)
          .map(p => expandedProject.initiatives.find(i => i.id === p.initiativeId))
          .filter(Boolean)
        
        if (selectedInitiatives.length > 0) {
          projectsToNavigate = [{
            ...expandedProject,
            selectedInitiatives: selectedInitiatives
          }]
        }
      }
    } else {
      // Regular projects without initiatives
      projectsToNavigate = selectedProjects.filter(p => !p.initiatives || p.initiatives.length === 0)
    }
    
    if (projectsToNavigate.length === 0) {
      setMessage("⚠ Please select at least one project or initiative.")
      return
    }

    navigate('/donate/cards', { state: { selectedProjects: projectsToNavigate } })
  }

  const handleCompleteDonation = () => {

    // if (totalDonationAmount <= 0) {
    //   setMessage("⚠ Please add at least one donation item.")
    //   return
    // }


    // Use projectDonations from context
    const donationsToCheckout = projectDonations.filter(donation => {
      return donation.totalAmount > 0
    })

    
    // if (donationsToCheckout.length === 0) {
    //   setMessage("⚠ Please add at least one donation item.")
    //   return
    // }

    

    // Navigate to checkout with donation data
    const checkoutPath = getCheckoutPathForProjects(
      donationsToCheckout.map((donation) => donation.projectId)
    )
    navigate(checkoutPath, { 
      state: { 
        donationItems: donationsToCheckout, 
        totalAmount: totalDonationAmount 
      } 
    })
  }

  return (
    <div className="donation-page">
      <div className="donation-content">
        <h2 className="section-title">Support a Project</h2>
        
        {/* Back Button - Show when a known project is expanded */}
        {expandedProjectId && !hasInvalidProjectInUrl && (
          <button
            className="back-to-projects-btn"
            onClick={() => {
              setExpandedProjectId(null) 
              navigate({ pathname: '/donate', search: location.search }, { replace: true })
              // clearDonationData()
            }}
          >
            <FaArrowLeft />
            <span>Projects Menu</span>
          </button>
        )}
        
        {/* Category Filter Buttons - Hide when project is expanded */}
        {/* {!expandedProjectId && (
          <div className="category-filter">
            <button
              className={`category-filter-btn ${selectedCategory === "General" ? "active" : ""}`}
              onClick={() => setSelectedCategory("General")}
            >
              General
            </button>
            <button
              className={`category-filter-btn ${selectedCategory === "Sadqa" ? "active" : ""}`}
              onClick={() => setSelectedCategory("Sadqa")}
            >
              Sadqa
            </button>
            <button
              className={`category-filter-btn ${selectedCategory === "Zakat" ? "active" : ""}`}
              onClick={() => setSelectedCategory("Zakat")}
            >
              Zakat
            </button>
          </div>
        )} */}

        <div className="grid-section">
          {/* Main donate page, or unknown /donate/:id — quick donate form only */}
          {(!expandedProjectId || hasInvalidProjectInUrl) && (
            <div className="general-donation-card form-card">
              <DonationProjectsMenuForm
                onQuickDonate={handleSubmitDonation}
                showMessage={message}
              />
            </div>
          )}

          {!hasInvalidProjectInUrl && filteredProjects.map((card) => {
            const isSelected = selectedProjects.some(p => p.id === card.id)
            const isExpanded = expandedProjectId === card.id
            const shouldShow = expandedProjectId === null || expandedProjectId === card.id
            
            // console.log('Rendering card:', card.title, 'selected:', isSelected, 'expanded:', isExpanded, 'shouldShow:', shouldShow)
            
            // Hide project card when it's expanded (only show initiatives)
            if (isExpanded) {
              return null
            }
            
            if (!shouldShow) {
              return null
            }
            
            return (
              <DonationProjectsMenuCard
                key={card.id}
                card={card}
                selected={isSelected || isExpanded}
                onSelect={handleSelectProject}
              />
            )
          })}
          
          {/* Show initiatives if a known project is expanded */}
          {!hasInvalidProjectInUrl && expandedProjectId && (() => {
            const expandedProject = filteredProjects.find(p => p.id === expandedProjectId)
            if (expandedProject && expandedProject?.initiatives.length === 0) return (
              <>
                <div className="general-donation-card form-card">
                  <DonationProjectsMenuForm
                    onQuickDonate={handleSubmitDonation}
                    showMessage={message}
                  />
                </div>
              </>
            )
            if (!expandedProject || !expandedProject.initiatives) return null

            return (
              <>
                {/* Custom Donation Form Card - First Card */}
                <div className="general-donation-card form-card">
                  <DonationProjectsMenuForm
                    onQuickDonate={handleSubmitDonation}
                    showMessage={message}
                  />
                </div>

                {/* Currency selector (Qurbani Baraye Mustehqeen only) */}
                {/* {QURBANI_PROJECT_IDS.includes(expandedProjectId) && (
                  <div className="general-donation-card form-card">
                    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                      <strong>Currency</strong>
                      <select
                        value={qurbaniCurrency}
                        onChange={(e) => setQurbaniCurrency(e.target.value)}
                        aria-label="Select currency for Qurbani prices"
                      >
                        <option value="PKR">Pakistan (PKR)</option>
                        <option value="CAD">Canadian Dollar (CAD)</option>
                        <option value="USD">American Dollar (USD)</option>
                        <option value="SAR">Saudi Riyal (SAR)</option>
                        <option value="AED">UAE Dirham (AED)</option>
                        <option value="GBP">UK Pound (GBP)</option>
                        <option value="EUR">Euro (EUR)</option>
                      </select>
                      <span style={{ opacity: 0.8 }}>
                        Amounts will be charged in PKR at checkout.
                      </span>
                    </div>
                  </div>
                )} */}
                
                {expandedProject.initiatives.map((initiative) => {
                  const initiativeData = {
                    ...initiative,
                    parentProjectId: expandedProject.id,
                    parentProjectTitle: expandedProject.title
                  }
                  
                  return (
                    <InitiativeDonationCard
                      key={initiative.id}
                      initiative={initiativeData}
                      displayCurrency={QURBANI_PROJECT_IDS.includes(expandedProjectId) ? qurbaniCurrency : 'PKR'}
                      exchangeRatesPKR={QURBANI_EXCHANGE_RATES_PKR}
                    />
                  )
                })}
              </>
            )
          })()}
        </div>
      </div>
      {totalDonationAmount > 0 && (
        <DonationSidebar 
          onCompleteDonation={handleCompleteDonation}
          displayCurrency={QURBANI_PROJECT_IDS.includes(expandedProjectId) ? qurbaniCurrency : 'PKR'}
          exchangeRatesPKR={QURBANI_EXCHANGE_RATES_PKR}
          convertOnlyForProjectId={expandedProjectId}
        />
      )}
    </div>
  )
}

export default DonationProjectsMenu

