import { useState, useEffect } from 'react'
import { Toaster } from 'sonner'
import { MainSite } from './components/MainSite'
import { AdminDashboard } from './components/admin/AdminDashboard'
import { CustomerPortal } from './components/CustomerPortal'

function App() {
  const [showAdmin, setShowAdmin] = useState(false)
  const [showCustomerPortal, setShowCustomerPortal] = useState(false)
  const [isOwner, setIsOwner] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await window.spark.user()
        setIsOwner(user?.isOwner || false)
      } catch (error) {
        setIsOwner(false)
      }
    }
    checkUser()
  }, [])

  if (showAdmin && isOwner) {
    return (
      <div className="min-h-screen bg-background">
        <Toaster position="top-right" richColors />
        <AdminDashboard onBackToSite={() => setShowAdmin(false)} />
      </div>
    )
  }

  if (showCustomerPortal) {
    return (
      <div className="min-h-screen bg-background">
        <Toaster position="top-right" richColors />
        <CustomerPortal onBack={() => setShowCustomerPortal(false)} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" richColors />
      <MainSite 
        onAdminClick={() => setShowAdmin(true)}
        onCustomerPortalClick={() => setShowCustomerPortal(true)}
      />
    </div>
  )
}

export default App
