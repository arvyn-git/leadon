import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'

// Layout
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AdminRoute } from '@/components/AdminRoute'

// Public pages
import { Landing } from '@/pages/Landing'
import { Pricing } from '@/pages/Pricing'
import { Login } from '@/pages/auth/Login'
import { Signup } from '@/pages/auth/Signup'
import { AuthCallback } from '@/pages/auth/AuthCallback'
import { VerifyEmail } from '@/pages/auth/VerifyEmail'
import { ForgotPassword } from '@/pages/auth/ForgotPassword'
import { ResetPassword } from '@/pages/auth/ResetPassword'

// Legal
import { Terms } from '@/pages/legal/Terms'
import { Privacy } from '@/pages/legal/Privacy'
import { Cookies } from '@/pages/legal/Cookies'

// App pages
import { OnboardingLayout } from '@/pages/onboarding/OnboardingLayout'
import { Welcome } from '@/pages/onboarding/Welcome'
import { Niche } from '@/pages/onboarding/Niche'
import { ValueProp } from '@/pages/onboarding/ValueProp'
import { SampleCampaign } from '@/pages/onboarding/SampleCampaign'
import { Dashboard } from '@/pages/Dashboard'
import { Leads } from '@/pages/Leads'
import { LeadsSearch } from '@/pages/LeadsSearch'
import { Campaigns } from '@/pages/Campaigns'
import { CampaignAnalytics } from '@/pages/CampaignAnalytics'
import { CampaignBuilderLayout } from '@/pages/campaigns/CampaignBuilderLayout'
import { SequenceEditor } from '@/pages/campaigns/SequenceEditor'
import { AiMessageGenerator } from '@/pages/campaigns/AiMessageGenerator'
import { CampaignReview } from '@/pages/campaigns/CampaignReview'
import { GlobalAnalytics } from '@/pages/Analytics'
// Settings pages
import { SettingsLayout } from '@/pages/settings/SettingsLayout'
import { ProfileSettings } from '@/pages/settings/ProfileSettings'
import { EmailSettings } from '@/pages/settings/EmailSettings'
import { AiSettings } from '@/pages/settings/AiSettings'
import { BillingSettings } from '@/pages/settings/BillingSettings'
import { NotificationSettings } from '@/pages/settings/NotificationSettings'
import { TeamSettings } from '@/pages/settings/TeamSettings'
import { SecuritySettings } from '@/pages/settings/SecuritySettings'
import { HelpCenter } from '@/pages/HelpCenter'
import { SupportTicket } from '@/pages/SupportTicket'
import { SystemStatus } from '@/pages/SystemStatus'
import { Inbox } from '@/pages/Inbox'

// Errors
import { NotFound } from '@/pages/errors/NotFound'

// Admin
import { AdminLayout } from '@/pages/admin/AdminLayout'
import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { AdminUsers } from '@/pages/admin/AdminUsers'
import { AdminCampaigns } from '@/pages/admin/AdminCampaigns'

export default function App() {
  const { initialize } = useAuthStore()

  useEffect(() => {
    initialize()
  }, [initialize])

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Legal */}
        <Route path="/terms-of-service" element={<Terms />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/cookie-policy" element={<Cookies />} />

        {/* Onboarding (protected but no app shell) */}
        <Route element={<ProtectedRoute><OnboardingLayout /></ProtectedRoute>}>
          <Route path="/onboarding" element={<Welcome />} />
          <Route path="/onboarding/welcome" element={<Welcome />} />
          <Route path="/onboarding/niche" element={<Niche />} />
          <Route path="/onboarding/value-prop" element={<ValueProp />} />
          <Route path="/onboarding/sample-campaign" element={<SampleCampaign />} />
        </Route>

        {/* App routes with sidebar/header layout */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<GlobalAnalytics />} />

          <Route path="/leads" element={<Leads />} />
          <Route path="/leads/search" element={<LeadsSearch />} />

          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/campaigns/:id/analytics" element={<CampaignAnalytics />} />
          <Route element={<CampaignBuilderLayout />}>
            <Route path="/campaigns/:id/sequence" element={<SequenceEditor />} />
            <Route path="/campaigns/:id/ai" element={<AiMessageGenerator />} />
            <Route path="/campaigns/:id/review" element={<CampaignReview />} />
          </Route>


          <Route path="/inbox" element={<Inbox />} />
          <Route path="/inbox/:threadId" element={<Inbox />} />

          <Route element={<SettingsLayout />}>
            <Route path="/settings" element={<ProfileSettings />} />
            <Route path="/settings/account" element={<ProfileSettings />} />
            <Route path="/settings/email" element={<EmailSettings />} />
            <Route path="/settings/ai" element={<AiSettings />} />
            <Route path="/settings/billing" element={<BillingSettings />} />
            <Route path="/settings/notifications" element={<NotificationSettings />} />
            <Route path="/settings/team" element={<TeamSettings />} />
            <Route path="/settings/security" element={<SecuritySettings />} />
          </Route>

          <Route path="/help" element={<HelpCenter />} />
          <Route path="/support" element={<SupportTicket />} />
          <Route path="/status" element={<SystemStatus />} />
        </Route>

        {/* Admin routes */}
        <Route element={<AdminRoute><AppLayout /></AdminRoute>}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/campaigns" element={<AdminCampaigns />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
