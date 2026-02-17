STEP 0: Product Foundations (Before Any Code)
0.1 Product Positioning

Primary ICP (MVP): Freelancers & small agencies (1–10 people)
Primary Use Case: Book qualified meetings via cold email
Primary Success Metric: Meetings booked per user per week

0.2 Non-Negotiable Product Principles

Time to first campaign < 15 minutes
Zero setup confusion
Deliverability > feature count
Meetings > vanity metrics

0.3 Brand Identity

Name: Leadmaxer
Color Scheme: Sky Blue (#0EA5E9) + White (#FFFFFF)
Design Language: Clean, modern, trustworthy


STEP 1: System Architecture Setup
1.1 High-Level Architecture
Frontend Stack:

Framework: React 18+
Build Tool: Vite
Mobile: Capacitor (iOS + Android native apps)
Styling: Tailwind CSS (sky blue palette)
State Management: Zustand or React Query
UI Components: shadcn/ui (customized to sky blue theme)

Backend Stack:

Backend-as-a-Service: Supabase

PostgreSQL database
Real-time subscriptions
Authentication
Row-level security (RLS) (MCP already connected, project name arvyn-git's project)
Edge Functions (Deno runtime)
Storage for attachments



External Services:

Email Sending: SendGrid or Resend
AI: OpenAI GPT-4
Lead Data: Apollo.io API
Payments: Stripe
Analytics: Mixpanel or PostHog

Deployment:

Web App: cPanel hosting (domain.com)
Admin Panel: domain.com/1234/admin (protected route)
Mobile Apps:

Android: Google Play Store
iOS: Apple App Store (Phase 2)



1.2 Environment Setup
PRODUCTION:
- Web: https://yourdomain.com
- Admin: https://yourdomain.com/1234/admin
- API: Supabase project URL

STAGING:
- staging.yourdomain.com

STEP 2: Database Schema Design (Supabase PostgreSQL)
2.1 Core Tables
users
sqlid: uuid (pk)
email: text (unique)
password_hash: text
full_name: text
company_name: text
industry: text
value_proposition: jsonb
created_at: timestamp
last_login: timestamp
subscription_tier: text
trial_ends_at: timestamp
leads
sqlid: uuid (pk)
user_id: uuid (fk)
email: text
first_name: text
last_name: text
company: text
job_title: text
website: text
linkedin_url: text
location: text
source: text (apollo/manual/import)
do_not_contact: boolean
created_at: timestamp
campaigns
sqlid: uuid (pk)
user_id: uuid (fk)
name: text
status: text (draft/active/paused/completed)
daily_send_limit: integer
timezone: text
created_at: timestamp
updated_at: timestamp
email_sequences
sqlid: uuid (pk)
campaign_id: uuid (fk)
step_number: integer
subject_line: text
email_body: text
delay_days: integer
ai_generated: boolean
created_at: timestamp
campaign_leads
sqlid: uuid (pk)
campaign_id: uuid (fk)
lead_id: uuid (fk)
status: text (pending/sent/opened/replied/bounced/unsubscribed)
current_step: integer
last_sent_at: timestamp
next_send_at: timestamp
emails_sent
sqlid: uuid (pk)
campaign_id: uuid (fk)
lead_id: uuid (fk)
sequence_id: uuid (fk)
sent_at: timestamp
opened_at: timestamp
replied_at: timestamp
bounce_reason: text
replies
sqlid: uuid (pk)
email_sent_id: uuid (fk)
lead_id: uuid (fk)
message_body: text
sentiment: text (interested/neutral/not_interested/ooo)
meeting_booked: boolean
received_at: timestamp
admin_users
sqlid: uuid (pk)
email: text
role: text (super_admin/support)
created_at: timestamp
2.2 Row-Level Security Policies
sql-- Users can only see their own data
CREATE POLICY user_isolation ON leads
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY user_campaigns ON campaigns
  FOR ALL USING (auth.uid() = user_id);

-- Admin access
CREATE POLICY admin_full_access ON users
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE email = auth.jwt() ->> 'email'
    )
  );

STEP 3: Authentication & User Management
3.1 User Registration Flow
Frontend (React + Vite):

Registration form with validation
Call Supabase Auth API
Email verification sent automatically
Redirect to onboarding

Supabase Setup:
javascriptimport { createClient } from '@supabase/supabase-js'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Sign up
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
  options: {
    data: {
      full_name: 'John Doe',
      company_name: 'Acme Inc'
    }
  }
})
Acceptance Criteria:

Signup completed <2 minutes
Verification email delivered <30 seconds
Auto-login after verification

3.2 OAuth Integration

Google Sign-In (Supabase built-in)
LinkedIn OAuth (Phase 2)

3.3 Mobile App Authentication

Capacitor + Supabase Auth (biometric support)
Token refresh handling
Secure storage (Capacitor SecureStorage plugin)


STEP 4: Onboarding Experience (Critical)
4.1 Onboarding Flow (4 Screens)
Screen 1: Welcome
jsx<OnboardingWelcome>
  <h1 className="text-sky-600">Welcome to Leadmaxer</h1>
  <p>Launch your first campaign in 10 minutes</p>
  <Button className="bg-sky-500">Get Started</Button>
</OnboardingWelcome>
Screen 2: Niche Selection

Radio buttons with icons
Options: SaaS, Agencies, Consultants, Ecommerce
Stored in users.industry

Screen 3: Value Proposition
jsx<Form>
  <Input label="Who do you help?" />
  <Input label="What problem do you solve?" />
  <Input label="What result do you deliver?" />
</Form>

Stored as JSONB in users.value_proposition

Screen 4: Sample Campaign

Auto-create demo campaign with 10 fake leads
3-step email sequence pre-populated
"Start Real Campaign" CTA

Implementation:
javascript// Supabase Edge Function: create-sample-campaign
export default async (req) => {
  const { userId } = await req.json()
  
  // Create demo campaign
  const { data: campaign } = await supabase
    .from('campaigns')
    .insert({
      user_id: userId,
      name: 'Demo Campaign',
      status: 'draft'
    })
    .select()
    .single()
  
  // Insert 10 demo leads
  // Insert 3-step sequence
  // Return campaign_id
}
Acceptance Criteria:

60%+ completion rate
Skip option available with warning modal
Mobile-responsive design


STEP 5: Lead Discovery Engine
5.1 Lead Search Interface
Frontend Component:
jsx<LeadSearch className="bg-white shadow-sky-100">
  <FilterPanel>
    <Select label="Industry" />
    <Input label="Location" />
    <Input label="Job Title" />
    <Select label="Company Size" />
  </FilterPanel>
  
  <ResultsTable className="border-sky-200">
    {/* Lead cards with sky-blue accents */}
  </ResultsTable>
</LeadSearch>
Backend (Supabase Edge Function):
typescript// apollo-search.ts
import { Apollo } from 'apollo-io-sdk'

export default async (req) => {
  const { industry, location, jobTitle, companySize } = await req.json()
  
  // Query Apollo API
  const apolloResults = await Apollo.search({
    industry,
    location,
    title: jobTitle,
    company_size: companySize
  })
  
  // Deduplicate by email
  const uniqueLeads = deduplicateByEmail(apolloResults)
  
  // Cache in Supabase (table: apollo_cache)
  await supabase.from('apollo_cache').insert({
    query_hash: hash(filters),
    results: uniqueLeads,
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000)
  })
  
  return new Response(JSON.stringify(uniqueLeads))
}
Lead Actions:

Bulk select → Add to campaign
Export CSV
Mark as "Do Not Contact"

Acceptance Criteria:

Results load <5 seconds
0% duplicate rate
Mobile-friendly cards layout


STEP 6: Campaign Creation Flow
6.1 Campaign Setup Wizard
Step 1: Basic Info
jsx<CampaignForm>
  <Input label="Campaign Name" required />
  <Select label="Timezone" default={userTimezone} />
  <Number label="Daily Send Limit" default={50} max={200} />
</CampaignForm>
Step 2: Select Leads

Import from search
Upload CSV
Manual entry
Show lead count + estimated campaign duration

Step 3: Email Sequence Builder
jsx<SequenceBuilder>
  {steps.map((step, i) => (
    <EmailStep key={i} number={i+1}>
      <Input label="Subject Line" />
      <Textarea label="Email Body" rows={10} />
      <Number label="Send after (days)" min={1} max={14} />
      <Button onClick={() => generateWithAI(step)}>
        ✨ Generate with AI
      </Button>
    </EmailStep>
  ))}
  <Button onClick={addStep} disabled={steps.length >= 5}>
    + Add Follow-up
  </Button>
</SequenceBuilder>
Step 4: Review & Launch

Preview first email
Deliverability score (basic checks)
"Start Campaign" button

Backend Logic:
typescript// create-campaign.ts
export default async (req) => {
  const { name, leads, sequence, settings } = await req.json()
  
  // Create campaign record
  const campaign = await supabase.from('campaigns').insert(...)
  
  // Create sequence steps
  await supabase.from('email_sequences').insert(sequence)
  
  // Create campaign_leads relationships
  await supabase.from('campaign_leads').insert(
    leads.map(lead => ({
      campaign_id: campaign.id,
      lead_id: lead.id,
      status: 'pending',
      current_step: 1,
      next_send_at: calculateNextSend(settings)
    }))
  )
  
  // Schedule first batch (queue job)
  await scheduleEmailJob(campaign.id)
}

STEP 7: AI Personalization Engine (Core Feature)
7.1 AI Generation Interface
User Interaction:

Click "✨ Generate with AI" on any email step
Loading modal (sky blue spinner)
Preview generated email
Options: Accept / Regenerate / Edit manually

Supabase Edge Function:
typescript// generate-email.ts
import OpenAI from 'openai'

export default async (req) => {
  const { leadData, valueProposition, tone, cta } = await req.json()
  
  // Fetch lead's website content (if available)
  const websiteData = leadData.website 
    ? await scrapeWebsite(leadData.website)
    : null
  
  // Build prompt
  const prompt = `
    You are writing a cold outreach email.
    
    LEAD INFO:
    - Name: ${leadData.first_name}
    - Company: ${leadData.company}
    - Title: ${leadData.job_title}
    - Website insights: ${websiteData?.summary || 'N/A'}
    
    YOUR VALUE PROP:
    ${valueProposition}
    
    REQUIREMENTS:
    - Tone: ${tone}
    - CTA: ${cta}
    - Max 150 words
    - Personalize using website insights
    - No hallucinated facts
    
    Write the email body only (no subject line):
  `
  
  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7
  })
  
  const emailBody = completion.choices[0].message.content
  
  // Quality check
  const confidence = await assessQuality(emailBody, leadData)
  
  if (confidence < 0.7) {
    return fallbackTemplate(leadData, valueProposition)
  }
  
  return new Response(JSON.stringify({ 
    emailBody, 
    confidence 
  }))
}
Acceptance Criteria:

Generation completes <10 seconds
80%+ user approval rate (track via ai_approved field)
Fallback triggers if confidence low

7.2 Subject Line Generator
Separate endpoint for subject line suggestions:
typescript// generate-subject.ts
const subjects = await openai.chat.completions.create({
  messages: [{
    role: 'user',
    content: `Generate 3 subject lines for: ${emailBody}`
  }]
})

return subjects.split('\n').slice(0, 3)

STEP 8: Email Sending Infrastructure
8.1 Email Provider Connection
Option 1: Gmail OAuth (Recommended MVP)
javascript// Supabase stores OAuth tokens encrypted
const { data } = await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: {
    scopes: 'https://www.googleapis.com/auth/gmail.send',
    redirectTo: 'https://yourdomain.com/auth/callback'
  }
})
Option 2: SendGrid/Resend SMTP
typescript// Store API key in Supabase Vault
const SENDGRID_API_KEY = await supabase.rpc('get_secret', { 
  name: 'SENDGRID_KEY' 
})
8.2 Sending Engine (Supabase Edge Function + Cron)
Cron Job (runs every 15 minutes):
typescript// process-email-queue.ts
export default async () => {
  const now = new Date()
  
  // Find emails ready to send
  const { data: pendingEmails } = await supabase
    .from('campaign_leads')
    .select(`
      *,
      campaigns(*),
      leads(*),
      email_sequences(*)
    `)
    .eq('status', 'pending')
    .lte('next_send_at', now.toISOString())
    .limit(100) // Process in batches
  
  for (const item of pendingEmails) {
    // Rate limiting check
    if (await exceedsRateLimit(item.campaigns.user_id)) {
      continue
    }
    
    // Send email via provider
    const sent = await sendEmail({
      to: item.leads.email,
      subject: item.email_sequences.subject_line,
      body: personalizeVariables(
        item.email_sequences.email_body,
        item.leads
      ),
      from: item.campaigns.user_email
    })
    
    if (sent.success) {
      // Update status
      await supabase.from('campaign_leads')
        .update({
          status: 'sent',
          current_step: item.current_step + 1,
          next_send_at: calculateNextSend(item)
        })
        .eq('id', item.id)
      
      // Log in emails_sent table
      await supabase.from('emails_sent').insert({
        campaign_id: item.campaign_id,
        lead_id: item.lead_id,
        sequence_id: item.email_sequences.id,
        sent_at: now
      })
    }
  }
}
Rate Limiting:
typescriptasync function exceedsRateLimit(userId: string): Promise<boolean> {
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000)
  
  const { count } = await supabase
    .from('emails_sent')
    .select('id', { count: 'exact' })
    .eq('user_id', userId)
    .gte('sent_at', hourAgo.toISOString())
  
  return count >= 30 // 30 emails/hour
}
8.3 Deliverability Safeguards
Warmup Mode:

First 3 days: 10 emails/day max
Days 4-7: 25 emails/day
Days 8+: Full limit

Bounce Handling:
typescript// Webhook endpoint for email provider
export default async (req) => {
  const { event, email, reason } = await req.json()
  
  if (event === 'bounce') {
    await supabase.from('leads')
      .update({ email_status: 'bounced' })
      .eq('email', email)
    
    await supabase.from('campaign_leads')
      .update({ status: 'bounced', bounce_reason: reason })
      .eq('lead_email', email)
  }
}
Acceptance Criteria:

99.5% delivery rate (non-bounce)
No sends outside 8am-6pm recipient timezone
Auto-pause campaign if bounce rate >5%


STEP 9: Inbox & Reply Management
9.1 Unified Inbox UI
jsx<InboxContainer className="h-screen flex">
  <ConversationList className="w-1/3 border-r border-sky-200">
    {conversations.map(conv => (
      <ConversationCard 
        key={conv.id}
        lead={conv.lead}
        lastMessage={conv.last_reply}
        unread={conv.unread}
        sentiment={conv.sentiment}
        className="hover:bg-sky-50"
      />
    ))}
  </ConversationList>
  
  <ConversationThread className="w-2/3 p-6">
    <EmailThread messages={selectedConversation.messages} />
    <ReplyComposer />
    <ActionButtons>
      <Button variant="sky">Mark as Booked</Button>
      <Button variant="outline">Add Note</Button>
      <Button variant="ghost">Snooze</Button>
    </ActionButtons>
  </ConversationThread>
</InboxContainer>
9.2 Reply Sync (Webhook + Polling)
Gmail Pub/Sub Webhook:
typescript// gmail-webhook.ts
export default async (req) => {
  const { emailAddress, historyId } = await req.json()
  
  // Fetch new messages
  const messages = await gmail.users.messages.list({
    userId: 'me',
    q: 'is:unread'
  })
  
  for (const msg of messages) {
    // Find matching campaign_lead
    const { data: campaignLead } = await supabase
      .from('campaign_leads')
      .select('*, leads(*)')
      .eq('leads.email', msg.from)
      .single()
    
    if (campaignLead) {
      // Store reply
      await supabase.from('replies').insert({
        email_sent_id: campaignLead.last_email_id,
        lead_id: campaignLead.lead_id,
        message_body: msg.body,
        received_at: new Date()
      })
      
      // Classify sentiment with AI
      const sentiment = await classifyReply(msg.body)
      await supabase.from('replies')
        .update({ sentiment })
        .eq('id', reply.id)
      
      // Stop sequence if replied
      await supabase.from('campaign_leads')
        .update({ status: 'replied' })
        .eq('id', campaignLead.id)
    }
  }
}
AI Sentiment Classification:
typescriptasync function classifyReply(body: string): Promise<string> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{
      role: 'user',
      content: `Classify this email reply as: interested, neutral, not_interested, or ooo.\n\nEmail: ${body}`
    }],
    max_tokens: 10
  })
  
  return completion.choices[0].message.content.toLowerCase()
}
Acceptance Criteria:

Replies synced <5 minutes
Sentiment accuracy >75% (track via user corrections)
Thread view includes full history


STEP 10: Analytics Dashboard
10.1 Core Metrics View
jsx<Dashboard className="p-8 bg-sky-50">
  <MetricsGrid>
    <MetricCard 
      title="Emails Sent" 
      value={stats.sent} 
      icon={<MailIcon />}
      trend="+12% vs last week"
      color="sky"
    />
    <MetricCard 
      title="Open Rate" 
      value={`${stats.openRate}%`}
      trend={stats.openRate > 30 ? 'good' : 'warning'}
    />
    <MetricCard 
      title="Reply Rate" 
      value={`${stats.replyRate}%`}
      highlight={true}
    />
    <MetricCard 
      title="Meetings Booked" 
      value={stats.meetingsBooked}
      icon={<CalendarIcon />}
      color="green"
    />
  </MetricsGrid>
  
  <Charts className="mt-8 grid grid-cols-2 gap-6">
    <FunnelChart data={stats.funnel} />
    <CampaignComparisonChart campaigns={activeCampaigns} />
  </Charts>
  
  <CampaignTable 
    data={campaigns}
    columns={['name', 'sent', 'replied', 'booked']}
  />
</Dashboard>
10.2 Real-time Updates (Supabase Realtime)
javascriptconst subscription = supabase
  .channel('campaign_stats')
  .on('postgres_changes', 
    { 
      event: 'INSERT', 
      schema: 'public', 
      table: 'emails_sent' 
    },
    (payload) => {
      // Update stats in real-time
      setStats(prev => ({
        ...prev,
        sent: prev.sent + 1
      }))
    }
  )
  .subscribe()
10.3 Export Functionality
CSV Export (Edge Function):
typescript// export-analytics.ts
export default async (req) => {
  const { campaignId, format } = await req.json()
  
  const { data } = await supabase
    .from('emails_sent')
    .select('*, leads(*), campaigns(*)')
    .eq('campaign_id', campaignId)
  
  if (format === 'csv') {
    const csv = convertToCSV(data)
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="campaign-report.csv"'
      }
    })
  }
  
  // PDF generation with jsPDF
  const pdf = generatePDF(data)
  return new Response(pdf, {
    headers: { 'Content-Type': 'application/pdf' }
  })
}
Acceptance Criteria:

Dashboard loads <3 seconds
Metrics update in real-time
Export completes <10 seconds


STEP 11: Admin Panel (/1234/admin)
11.1 Protected Route Setup
jsx// AdminRoute.tsx
import { Navigate } from 'react-router-dom'

export function AdminRoute({ children }) {
  const { user } = useAuth()
  const [isAdmin, setIsAdmin] = useState(false)
  
  useEffect(() => {
    checkAdminStatus()
  }, [user])
  
  async function checkAdminStatus() {
    const { data } = await supabase
      .from('admin_users')
      .select('*')
      .eq('email', user.email)
      .single()
    
    setIsAdmin(!!data)
  }
  
  if (!isAdmin) return <Navigate to="/" />
  return children
}

// App.tsx
<Route path="/1234/admin" element={
  <AdminRoute>
    <AdminDashboard />
  </AdminRoute>
} />
11.2 Admin Dashboard Features
jsx<AdminDashboard className="bg-gray-900 text-white min-h-screen">
  <Sidebar>
    <NavItem icon={<UsersIcon />} to="/1234/admin/users">
      Users
    </NavItem>
    <NavItem icon={<MailIcon />} to="/1234/admin/campaigns">
      All Campaigns
    </NavItem>
    <NavItem icon={<ChartIcon />} to="/1234/admin/analytics">
      Platform Analytics
    </NavItem>
    <NavItem icon={<SettingsIcon />} to="/1234/admin/settings">
      Settings
    </NavItem>
  </Sidebar>
  
  <MainContent className="p-8">
    {/* User Management */}
    <UserTable 
      data={allUsers}
      actions={['view', 'suspend', 'delete']}
    />
    
    {/* Platform Metrics */}
    <PlatformMetrics>
      <Stat label="Total Users" value={metrics.totalUsers} />
      <Stat label="Active Campaigns" value={metrics.activeCampaigns} />
      <Stat label="Emails Sent (24h)" value={metrics.emailsSent24h} />
      <Stat label="Revenue (MTD)" value={`$${metrics.revenueMTD}`} />
    </PlatformMetrics>
    
    {/* Feature Flags */}
    <FeatureFlagPanel>
      <Toggle label="AI Generation Enabled" />
      <Toggle label="Apollo Integration Enabled" />
    </FeatureFlagPanel>
  </MainContent>
</AdminDashboard>
11.3 Admin Actions (Edge Functions)
typescript// admin-suspend-user.ts
export default async (req) => {
  // Verify admin authentication
  const adminEmail = req.headers.get('x-admin-email')
  const { data: admin } = await supabase
    .from('admin_users')
    .select('*')
    .eq('email', adminEmail)
    .single()
  
  if (!admin) {
    return new Response('Unauthorized', { status: 401 })
  }
  
  const { userId, reason } = await req.json()
  
  // Suspend user
  await supabase.from('users')
    .update({ 
      status: 'suspended',
      suspended_at: new Date(),
      suspension_reason: reason
    })
    .eq('id', userId)
  
  // Pause all campaigns
  await supabase.from('campaigns')
    .update({ status: 'paused' })
    .eq('user_id', userId)
  
  return new Response('User suspended')
}
Features:

User search & filtering
Campaign monitoring
Email deliverability dashboard
API key management
Billing override
System health checks

Acceptance Criteria:

Admin access restricted to verified emails only
Audit log for all admin actions
Mobile-responsive (Capacitor app includes admin panel)


STEP 12: Billing & Subscription (Stripe)
12.1 Pricing Plans
PlanPriceLeads/moAI CreditsCampaignsStarter$49/mo5001003Pro$99/mo2,00050010Agency$249/mo10,000UnlimitedUnlimited
Trial: 7 days free, all Pro features
12.2 Stripe Integration
Checkout Flow:
typescript// create-checkout-session.ts
import Stripe from 'stripe'

export default async (req) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
  const { priceId, userId } = await req.json()
  
  const session = await stripe.checkout.sessions.create({
    customer_email: user.email,
    payment_method_types: ['card'],
    line_items: [{
      price: priceId,
      quantity: 1
    }],
    mode: 'subscription',
    success_url: 'https://yourdomain.com/billing/success',
    cancel_url: 'https://yourdomain.com/billing',
    metadata: { userId }
  })
  
  return new Response(JSON.stringify({ url: session.url }))
}
Webhook Handler:
typescript// stripe-webhook.ts
export default async (req) => {
  const sig = req.headers.get('stripe-signature')
  const event = stripe.webhooks.constructEvent(
    await req.text(),
    sig,
    process.env.STRIPE_WEBHOOK_SECRET
  )
  
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object
      await supabase.from('users').update({
        subscription_tier: session.metadata.plan,
        subscription_status: 'active',
        stripe_customer_id: session.customer
      }).eq('id', session.metadata.userId)
      break
    
    case 'invoice.payment_failed':
      // Pause campaigns, notify user
      break
    
    case 'customer.subscription.deleted':
      // Downgrade to free tier
      break
  }
  
  return new Response('OK')
}
12.3 Usage Tracking
typescript// Check before email send
async function checkUsageLimits(userId: string): Promise<boolean> {
  const { data: user } = await supabase
    .from('users')
    .select('subscription_tier')
    .eq('id', userId)
    .single()
  
  const limits = {
    starter: 500,
    pro: 2000,
    agency: 10000
  }
  
  const { count } = await supabase
    .from('emails_sent')
    .select('id', { count: 'exact' })
    .eq('user_id', userId)
    .gte('sent_at', startOfMonth())
  
  return count < limits[user.subscription_tier]
}
Overage Handling:

Show warning at 80% usage
Hard stop at 100% OR offer pay-as-you-go ($0.10/lead)

Acceptance Criteria:

Checkout completes <5 seconds
Webhooks processed <2 seconds
No data loss on plan changes


STEP 13: Mobile App (Capacitor)
13.1 Capacitor Setup
bashnpm install @capacitor/core @capacitor/cli
npm install @capacitor/android @capacitor/ios

npx cap init Leadmaxer com.leadmaxer.app
npx cap add android
npx cap add ios
13.2 Platform-Specific Features
Push Notifications (Capacitor Push Plugin):
typescriptimport { PushNotifications } from '@capacitor/push-notifications'

// Register for notifications
await PushNotifications.requestPermissions()
await PushNotifications.register()

// Listen for new replies
PushNotifications.addListener('pushNotificationReceived', (notification) => {
  // Show notification: "New reply from John at Acme Corp"
})
Biometric Authentication:
typescriptimport { BiometricAuth } from '@capacitor/biometric-auth'

const result = await BiometricAuth.authenticate({
  reason: 'Login to Leadmaxer'
})

if (result.success) {
  // Auto-login
}
Offline Support:
typescript// Cache critical data with Capacitor Storage
import { Storage } from '@capacitor/storage'

await Storage.set({
  key: 'campaigns',
  value: JSON.stringify(campaigns)
})

// Sync when back online
const { value } = await Storage.get({ key: 'campaigns' })
13.3 Build & Deployment
Android:
bashnpx cap sync android
npx cap open android
# Build signed APK in Android Studio
iOS (Phase 2):
bashnpx cap sync ios
npx cap open ios
# Build in Xcode
App Store Submission:

Google Play: Submit APK + screenshots + description
Apple App Store: Requires developer account ($99/year)


STEP 14: Deployment (cPanel)
14.1 Web App Deployment
Build for Production:
bashnpm run build
# Output: dist/ folder
cPanel Setup:

Upload dist/ contents to public_html/
Setup .htaccess for React Router:

apache<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

3. Configure environment variables in cPanel (if supported) or use `.env` file:
```
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_STRIPE_PUBLIC_KEY=pk_live_...
14.2 Domain & SSL

Point domain to cPanel server
Enable AutoSSL (Let's Encrypt) in cPanel
Force HTTPS redirect

14.3 Performance Optimization
Vite Config:
javascript// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'supabase': ['@supabase/supabase-js'],
          'ui': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu']
        }
      }
    }
  }
}
Image Optimization:

Use Supabase Storage with CDN
Lazy load images with loading="lazy"

Acceptance Criteria:

First load <3 seconds
Lighthouse score >90
Mobile-responsive on all screens


STEP 15: Testing & QA
15.1 Test Pyramid
Unit Tests (Vitest):
typescript// email-generation.test.ts
import { describe, it, expect } from 'vitest'
import { generateEmail } from './ai'

describe('Email Generation', () => {
  it('should personalize with lead name', async () => {
    const email = await generateEmail({
      lead: { first_name: 'John', company: 'Acme' },
      valueProp: 'We help SaaS companies...'
    })
    
    expect(email).toContain('John')
    expect(email).toContain('Acme')
  })
  
  it('should fallback if confidence low', async () => {
    // Test fallback logic
  })
})
Integration Tests:
typescript// campaign-flow.test.ts
it('should create campaign end-to-end', async () => {
  const user = await createTestUser()
  const campaign = await createCampaign({
    name: 'Test Campaign',
    userId: user.id
  })
  
  expect(campaign.status).toBe('draft')
  
  const leads = await addLeads(campaign.id, mockLeads)
  expect(leads.length).toBe(10)
  
  await launchCampaign(campaign.id)
  
  const updated = await supabase
    .from('campaigns')
    .select('*')
    .eq('id', campaign.id)
    .single()
  
  expect(updated.status).toBe('active')
})
Load Tests (Artillery):
yaml# artillery-config.yml
config:
  target: 'https://yourdomain.com'
  phases:
    - duration: 300
      arrivalRate: 50
scenarios:
  - name: "Campaign sending"
    flow:
      - post:
          url: "/api/send-emails"
          json:
            campaignId: "test-123"
```

### 15.2 Beta Testing Program

**Recruit 20 Users:**
* 10 freelancers
* 5 small agencies
* 5 consultants

**Onboarding Process:**
1. Founder-led demo call (30 mins)
2. Slack channel access
3. Weekly feedback survey
4. Bug bounty ($50/critical bug)

**Success Metrics:**
* 80%+ complete onboarding
* 50%+ launch first campaign
* 30%+ book meeting within 14 days

### 15.3 Pre-Launch Checklist

- [ ] All critical bugs fixed (<5 P0 issues)
- [ ] 99%+ uptime on staging (7 days)
- [ ] Load test passes (100 concurrent users)
- [ ] Security audit completed
- [ ] GDPR compliance verified
- [ ] Email deliverability >98%
- [ ] Mobile app approved by Google Play
- [ ] Stripe live mode configured
- [ ] Admin panel secured
- [ ] Monitoring dashboards live (Sentry, LogRocket)

---

## STEP 16: Launch & Growth

### 16.1 Launch Day Plan

**T-7 Days:**
* Email waitlist (if applicable)
* Social media teasers
* Product Hunt submission draft

**T-1 Day:**
* Final smoke tests
* Support email monitored 24/7
* Emergency rollback plan ready

**Launch Day:**
* Product Hunt launch (aim for #1)
* Founder posts on Twitter/LinkedIn
* Monitor error rates in real-time

### 16.2 Post-Launch Metrics (30 Days)

| Metric | Target | Actual |
|--------|--------|--------|
| Activation rate | >40% | ___ |
| Avg meetings/user/week | ≥2 | ___ |
| Churn rate | <5% | ___ |
| NPS | >30 | ___ |
| Support tickets/user | <0.5 | ___ |

### 16.3 Growth Initiatives

**Month 1-3:**
* Content marketing (SEO blog)
* Cold outreach templates library
* Integration with Zapier
* Affiliate program (20% commission)

**Month 4-6:**
* LinkedIn automation (Phase 2)
* Team features (multi-user accounts)
* API access for developers
* White-label option for agencies

---

## STEP 17: Post-MVP Roadmap

### Phase 2 (Q2 2026)
- [ ] LinkedIn automation
- [ ] Multi-channel campaigns (email + LinkedIn)
- [ ] Team collaboration features
- [ ] Custom domain email sending
- [ ] A/B testing for subject lines
- [ ] Advanced AI: sentiment analysis, lead scoring

### Phase 3 (Q3 2026)
- [ ] CRM integrations (HubSpot, Salesforce)
- [ ] Calendar integration (auto-book meetings)
- [ ] SMS outreach
- [ ] Zapier/Make.com integrations
- [ ] Custom AI training on user's data

### Phase 4 (Q4 2026)
- [ ] White-label platform for agencies
- [ ] Enterprise SSO (SAML)
- [ ] API marketplace
- [ ] AI optimization engine (auto-improve campaigns)
- [ ] Predictive analytics (lead quality scoring)

---

## APPENDIX

### A. Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite + Tailwind CSS |
| Mobile | Capacitor (Android/iOS) |
| Backend | Supabase (PostgreSQL + Edge Functions) |
| Authentication | Supabase Auth (OAuth, JWT) |
| Email | SendGrid / Resend |
| AI | OpenAI GPT-4 |
| Payments | Stripe |
| Lead Data | Apollo.io |
| Hosting | cPanel (web) + Google Play (Android) |
| Monitoring | Sentry + LogRocket |

### B. API Contracts

**Example: Create Campaign**
```
POST /api/campaigns

Request:
{
  "name": "Q1 Outreach",
  "leads": ["lead_id_1", "lead_id_2"],
  "sequence": [
    {
      "step": 1,
      "subject": "Quick question about {{company}}",
      "body": "Hi {{first_name}}...",
      "delay_days": 0
    }
  ],
  "settings": {
    "daily_limit": 50,
    "timezone": "America/New_York"
  }
}

Response:
{
  "id": "campaign_123",
  "status": "draft",
  "created_at": "2026-02-16T10:00:00Z"
}
C. Database Indexes (Performance)
sqlCREATE INDEX idx_campaign_leads_status ON campaign_leads(status, next_send_at);
CREATE INDEX idx_emails_sent_user_sent_at ON emails_sent(user_id, sent_at);
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_replies_sentiment ON replies(sentiment);
D. Environment Variables
bash# Supabase
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_KEY=eyJhbGc... (server-side only)

# Stripe
VITE_STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# OpenAI
OPENAI_API_KEY=sk-...

# Apollo
APOLLO_API_KEY=your_apollo_key

# SendGrid
SENDGRID_API_KEY=SG...

FINAL NOTES
This revised PRD for Leadmaxer is:
✅ Fully executable with React + Vite + Capacitor + Supabase
✅ Deployment-ready for cPanel + Android app
✅ Brand-aligned with sky blue color scheme
✅ Secure with admin panel at /1234/admin
✅ Scalable from MVP to enterprise