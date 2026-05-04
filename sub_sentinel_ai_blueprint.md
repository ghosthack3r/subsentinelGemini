# SubSentinel AI — Blueprint & Objective Retainment Document

## 1. Project Identity

**Project Name:** SubSentinel AI  
**Product Type:** AI-powered subscription, free-trial, and recurring payment management application  
**Primary User:** Individuals who want one dashboard to track, manage, cancel, and receive reminders for subscriptions and free trials across email and payment accounts.  
**Core Promise:** SubSentinel AI helps users stop forgetting free trials, wasting money on unused subscriptions, missing renewals, and losing visibility across scattered email/payment accounts.

---

## 2. Core Vision

SubSentinel AI is a personal financial-defense assistant focused specifically on subscriptions, recurring charges, memberships, and free trials.

The app connects to the user’s email accounts and payment sources, detects recurring services and trial-related activity, organizes everything into a clean dashboard, and gives the user practical tools to manage, cancel, filter, organize, and set reminders for each subscription.

The product should feel like a serious fintech application with an intelligent assistant layer — part dashboard, part subscription manager, part free-trial watchdog, and part cancellation assistant.

The experience should feel simple enough for everyday users but powerful enough to eventually compete with tools like Rocket Money, Trim, and other subscription-management apps.

---

## 3. Primary Objectives

### Objective 1: Detect subscriptions and trials automatically
SubSentinel should scan connected emails, payment records, imported statements, and manually entered data to identify:

- Active subscriptions
- Free trials
- Recurring charges
- Annual renewals
- Memberships
- SaaS services
- Streaming services
- App store subscriptions
- PayPal recurring payments
- Cancellation confirmations
- Price increases
- Failed payments
- Duplicate or suspicious recurring charges

### Objective 2: Create a single source of truth
The user should be able to see all subscriptions and trials in one place, regardless of which email account, payment method, or platform they came from.

### Objective 3: Prevent surprise charges
SubSentinel should help users avoid accidental payments by sending reminders before:

- Free trials end
- Subscriptions renew
- Annual plans rebill
- Promotional pricing expires
- Price increases take effect

### Objective 4: Make cancellation easier
The app should not just track subscriptions. It should help users take action through:

- Cancellation links
- Step-by-step cancellation instructions
- AI-generated cancellation emails
- Cancellation confirmation tracking
- Status updates after cancellation is detected

### Objective 5: Build trust through privacy and transparency
Because this app touches sensitive financial and email data, trust must be central to the design.

The app should emphasize:

- Read-only access whenever possible
- Clear permission explanations
- User approval before any action
- Secure storage concepts
- Encryption messaging
- Data export controls
- Data deletion controls
- No selling user data

---

## 4. Product Positioning

**SubSentinel AI is not just a budgeting app.**  
It is a specialized subscription-defense system.

### Positioning Statement
SubSentinel AI helps users automatically detect, organize, monitor, and cancel subscriptions and free trials before they become unwanted charges.

### Brand Personality
- Protective
- Intelligent
- Trustworthy
- Clean
- Modern
- Financially responsible
- Calm but alert
- Premium but approachable

### Possible Taglines
- “Never forget a free trial again.”
- “Your AI watchdog for subscriptions and renewals.”
- “See every subscription. Stop every surprise charge.”
- “Track, manage, and cancel recurring payments with AI.”
- “A smarter way to protect your money from forgotten subscriptions.”

---

## 5. MVP Scope

The first version should focus on creating a convincing, useful prototype with realistic mock data and strong UX.

### MVP Must-Have Features

1. **Dashboard Overview**
   - Monthly subscription spend
   - Projected annual subscription spend
   - Upcoming renewals
   - Trials ending soon
   - Potential savings estimate
   - AI-detected items needing review

2. **Subscription Manager**
   - List/grid of subscriptions
   - Search
   - Filters
   - Sort controls
   - Subscription status labels
   - Category tags
   - Payment source labels

3. **Free Trial Tracker**
   - Trial end dates
   - Days remaining
   - Urgency indicators
   - Reminder settings
   - Cancel-before date

4. **AI Review Queue**
   - Detected subscription candidates
   - Confidence score
   - Source explanation
   - Approve/reject controls
   - Edit-before-saving option

5. **Subscription Detail Page**
   - Full subscription record
   - Billing history placeholder
   - Source account
   - Reminder settings
   - Cancellation link/instructions
   - Notes and tags

6. **Cancellation Assistant**
   - Cancellation URL button
   - Step-by-step instructions
   - AI email template generator
   - Cancellation status tracker

7. **Manual Add Subscription**
   - Add service name
   - Price
   - Billing cycle
   - Category
   - Next billing date
   - Trial end date if applicable
   - Payment source
   - Notes

8. **Settings / Privacy Page**
   - Connected accounts
   - Permissions explanation
   - Data export
   - Data deletion
   - Notification preferences

---

## 6. Future Expansion Scope

These features should be considered after the MVP.

### Phase 2 Features
- Real Gmail OAuth integration
- Outlook OAuth integration
- PayPal API integration
- CSV statement import
- Calendar sync for renewal reminders
- Email notification system
- Browser extension for detecting signup and free-trial pages
- Better AI classification of receipts and subscriptions
- Price increase tracking
- Duplicate subscription detection
- Shared/family subscription tracking

### Phase 3 Features
- Plaid integration for bank/card transaction data
- Apple Wallet / Apple Cash import workflow, where supported
- Mobile app
- Push notifications
- SMS alerts
- AI cancellation automation with user approval
- AI savings coach
- Negotiation assistant
- Subscription usage analysis
- Budgeting features
- Spending trend reports
- Merchant cancellation knowledge base

---

## 7. Important Integration Boundaries

The app should be realistic about what integrations are available.

### Email Accounts
Possible sources:
- Gmail via OAuth
- Outlook / Microsoft via OAuth
- Yahoo or IMAP in future
- Manual email import in future

### PayPal
Possible sources:
- PayPal transaction API
- PayPal recurring payments / billing agreements if API access allows
- PayPal email receipt detection
- Manual import fallback

### Apple Cash / Apple Pay
Important note:
Direct Apple Cash and Apple Pay transaction access may be limited. The app should not pretend full direct API access exists unless verified.

The app should support fallback options:
- Manual CSV import
- Statement upload
- Screenshot or PDF transaction import in future
- Email receipt detection
- Manual entry

### Bank and Card Data
Future source:
- Plaid
- Stripe Financial Connections
- Finicity
- Manual CSV upload

---

## 8. Core User Flow

### Flow 1: First-Time Onboarding
1. User lands on welcome screen.
2. App explains what SubSentinel does.
3. User connects first account or skips to demo mode.
4. App explains permissions clearly.
5. App scans mock data or connected account data.
6. App shows detected subscriptions in review queue.
7. User approves or rejects detected items.
8. User lands on dashboard.

### Flow 2: Managing a Subscription
1. User opens Subscriptions page.
2. User filters or searches for a service.
3. User opens subscription details.
4. User checks renewal date, amount, and payment source.
5. User sets reminder or opens cancellation assistant.
6. User marks as active, canceled, or needs review.

### Flow 3: Tracking a Free Trial
1. User opens Free Trials page.
2. User sees trial countdown.
3. User sets reminder.
4. User opens cancellation assistant before deadline.
5. User marks trial canceled or converted to paid.

### Flow 4: Reviewing AI-Detected Items
1. App detects possible subscription from email or payment activity.
2. Item appears in Review Needed queue.
3. User sees source, confidence, and extracted details.
4. User approves, edits, or rejects item.
5. Approved item becomes part of subscription list.

---

## 9. Main App Pages

### 1. Landing / Welcome Screen
Purpose: Introduce the product and establish trust.

Should include:
- Product name and tagline
- Core benefits
- Security/privacy messaging
- CTA: Connect Accounts
- CTA: Try Demo Mode

### 2. Connect Accounts Onboarding
Purpose: Let users connect sources or use demo mode.

Include cards for:
- Gmail
- Outlook
- PayPal
- Apple Cash / Apple Pay import
- CSV upload
- Manual entry

### 3. Dashboard
Purpose: Quick command center.

Include widgets:
- Monthly spend
- Annual spend
- Trials ending soon
- Upcoming renewals
- Potential savings
- AI review queue count
- Category breakdown chart
- Payment source breakdown
- Recent activity feed

### 4. Subscriptions Page
Purpose: Full subscription management.

Include:
- Search bar
- Filter controls
- Sort controls
- Table/list/card toggle
- Subscription cards or rows
- Bulk actions in future

### 5. Free Trials Page
Purpose: Prevent accidental trial charges.

Include:
- Countdown cards
- Urgency labels
- Reminder buttons
- Cancel-before dates
- Conversion status

### 6. Review Detected Items Page
Purpose: Human approval layer for AI discoveries.

Include:
- Detected service
- Extracted price
- Detected renewal/trial date
- Source email/payment record
- AI confidence score
- Approve / reject / edit actions

### 7. Subscription Detail Page
Purpose: Deep management for one service.

Include:
- Service name
- Amount
- Billing cycle
- Next billing date
- Source account
- Payment method
- Notes
- Tags
- Reminders
- Cancellation assistant access

### 8. Cancellation Assistant Page
Purpose: Help user cancel quickly and confidently.

Include:
- Cancellation link
- Instructions
- AI-generated cancellation email
- Copy button
- Status tracker
- Confirmation detection placeholder

### 9. Alerts & Reminders Page
Purpose: Manage notification rules.

Include:
- Default reminder preferences
- Per-subscription reminders
- Trial reminder presets
- Renewal reminder presets
- Notification channels placeholder

### 10. Settings / Privacy Page
Purpose: Build trust and manage user data.

Include:
- Connected accounts
- Permissions
- Notification settings
- Data export
- Delete account/data
- Security messaging

---

## 10. Suggested Data Model

### Subscription Object
```json
{
  "id": "sub_001",
  "name": "Netflix",
  "category": "Streaming",
  "amount": 15.99,
  "currency": "USD",
  "billingCycle": "monthly",
  "nextBillingDate": "2026-05-14",
  "paymentSource": "PayPal",
  "connectedAccount": "personal@email.com",
  "status": "active",
  "isTrial": false,
  "trialEndDate": null,
  "cancellationUrl": "https://example.com/cancel",
  "confidenceScore": 0.96,
  "notes": "Family streaming account",
  "tags": ["entertainment", "shared"],
  "lastDetectedSource": "email_receipt",
  "createdAt": "2026-04-24",
  "updatedAt": "2026-04-24"
}
```

### Free Trial Object
```json
{
  "id": "trial_001",
  "name": "Canva Pro",
  "category": "Design",
  "trialStartDate": "2026-04-20",
  "trialEndDate": "2026-05-04",
  "daysRemaining": 10,
  "convertsToAmount": 14.99,
  "billingCycle": "monthly",
  "paymentSource": "Apple Pay",
  "status": "trial_active",
  "riskLevel": "medium",
  "reminders": ["7_days_before", "1_day_before"]
}
```

### AI Detected Item Object
```json
{
  "id": "detect_001",
  "detectedName": "Adobe Creative Cloud",
  "detectedAmount": 59.99,
  "detectedBillingCycle": "monthly",
  "detectedDate": "2026-04-21",
  "sourceType": "email",
  "sourceAccount": "work@email.com",
  "sourceSnippet": "Your Adobe Creative Cloud subscription will renew...",
  "confidenceScore": 0.91,
  "status": "needs_review",
  "suggestedAction": "approve_as_subscription"
}
```

### Reminder Object
```json
{
  "id": "rem_001",
  "subscriptionId": "sub_001",
  "type": "renewal",
  "remindAt": "2026-05-07",
  "channel": "email",
  "status": "scheduled"
}
```

---

## 11. AI System Responsibilities

The AI should assist with detection, classification, summarization, and user guidance.

### AI Detection Tasks
- Parse email subject lines and bodies
- Identify receipt patterns
- Detect recurring language
- Extract service names
- Extract billing amounts
- Extract billing cycles
- Extract trial start/end dates
- Detect cancellation confirmations
- Detect failed payment notices
- Detect price increases
- Detect renewal reminders

### AI User Assistance Tasks
- Explain why an item was detected
- Suggest whether something is likely a subscription
- Summarize cancellation policy
- Generate cancellation email templates
- Identify possible duplicate subscriptions
- Suggest savings opportunities
- Warn about soon-ending trials

### AI Safety Rule
The AI should never cancel anything automatically without clear user approval.

---

## 12. UX Priorities

The user interface should prioritize clarity, confidence, and action.

### UX Principles
- Show the most urgent items first.
- Make free-trial deadlines visually obvious.
- Clearly separate confirmed subscriptions from AI-detected possibilities.
- Always explain why the AI thinks something is a subscription.
- Give users easy approve/reject/edit controls.
- Avoid overwhelming the user with too many charts.
- Keep financial data clean and readable.
- Make cancellation workflows feel guided and safe.

### Visual Indicators
- Green: Safe / active / low urgency
- Yellow: Upcoming / needs attention
- Red: urgent / ending soon / payment risk
- Blue: AI detected / informational
- Gray: canceled / inactive / unknown

---

## 13. Suggested UI Style

### Overall Feel
Premium fintech dashboard with AI assistant energy.

### Design Keywords
- Clean
- Secure
- Modern
- Calm
- Intelligent
- Minimal but powerful
- Glass cards or soft cards
- Smooth transitions
- Clear hierarchy

### Color Palette Direction
- Deep navy background
- Electric blue highlights
- Mint green success accents
- Soft white cards/text areas
- Amber warnings
- Red urgent alerts

### Layout
- Sidebar navigation on desktop
- Bottom navigation on mobile
- Dashboard card grid
- Responsive table/card hybrid
- Large top-level stats
- Clean filters
- Detail panels or slide-over drawers

---

## 14. Initial Mock Data Categories

Include a diverse mock dataset so the app feels real.

### Categories
- Streaming
- Music
- Cloud storage
- AI tools
- Design tools
- Fitness
- Delivery
- Gaming
- Education
- Productivity
- Finance
- Utilities

### Example Services
- Netflix
- Spotify
- YouTube Premium
- Adobe Creative Cloud
- Canva Pro
- ChatGPT Plus
- Google One
- iCloud+
- Dropbox
- Amazon Prime
- Instacart+
- DoorDash DashPass
- Xbox Game Pass
- Duolingo Super
- Notion AI
- Grammarly
- Squarespace
- Shopify

---

## 15. Development Phases

### Phase 1: Prototype / AI Studio Build
Goal: Create a clickable, beautiful front-end prototype with mock data.

Deliverables:
- Landing screen
- Onboarding flow
- Dashboard
- Subscription list
- Free trial tracker
- Review queue
- Cancellation assistant
- Settings/privacy page
- Mock data
- Filtering/sorting interactions
- Add/edit subscription modals

### Phase 2: Local App Logic
Goal: Add stronger state management and realistic workflows.

Deliverables:
- Persistent mock state
- Better forms
- Reminder settings saved locally
- Realistic detection review workflow
- More advanced filtering
- Export mock data

### Phase 3: Real Integrations
Goal: Connect to real services.

Deliverables:
- Gmail OAuth
- Outlook OAuth
- PayPal integration
- CSV import
- Secure backend
- Encrypted token storage
- Email parsing pipeline
- AI extraction pipeline

### Phase 4: Production MVP
Goal: Launch usable web app.

Deliverables:
- Authentication
- Database
- Backend API
- User account settings
- Secure integrations
- Notification system
- Privacy policy
- Terms of service
- Billing model if SaaS

### Phase 5: Advanced AI Assistant
Goal: Make SubSentinel truly intelligent.

Deliverables:
- Conversational assistant
- Savings recommendations
- Duplicate detection
- Cancellation guidance
- Merchant-specific cancellation database
- Renewal forecasting
- Smart alerts

---

## 16. Recommended Technical Architecture

### Front End
- React
- TypeScript
- Tailwind CSS
- Component-based architecture
- Dashboard charts
- Responsive design

### Backend
- Node.js / Express, Firebase Functions, or Supabase Edge Functions
- Authentication system
- Secure token management
- Integration services
- AI parsing workers

### Database
- Firebase Firestore or Supabase Postgres

### AI Layer
- Gemini for email/receipt extraction and summarization
- Structured JSON extraction prompts
- Confidence scoring
- Human review queue

### Integrations
- Gmail API
- Microsoft Graph API
- PayPal API
- Plaid in future
- Calendar API in future
- Notification service in future

---

## 17. Security and Privacy Requirements

Because the app handles sensitive information, these principles are mandatory.

### Requirements
- Use OAuth instead of asking for passwords.
- Request the minimum permissions needed.
- Prefer read-only access.
- Encrypt access tokens.
- Encrypt sensitive user data at rest.
- Provide account disconnect controls.
- Provide data deletion controls.
- Provide data export controls.
- Show clear permission explanations.
- Never take cancellation actions without explicit user confirmation.
- Never sell user data.

### User Trust Messaging
Use plain-language explanations like:

- “SubSentinel uses read-only access where possible.”
- “You stay in control. We never cancel anything without your approval.”
- “Your connected account data is used only to detect subscriptions, trials, renewals, and billing alerts.”
- “You can disconnect accounts or delete your data at any time.”

---

## 18. AI Builder Instructions

Any AI coding assistant working on this project should follow these rules:

1. Preserve the core purpose: subscription and free-trial management.
2. Do not turn the product into a general budgeting app too early.
3. Prioritize the dashboard, subscription manager, free-trial tracker, AI review queue, and cancellation assistant.
4. Keep the UI premium, trustworthy, and fintech-oriented.
5. Treat integrations realistically. Do not claim unsupported Apple Cash or Apple Pay API access.
6. Use mock data first, then build integration-ready architecture.
7. Always separate AI-detected items from confirmed user-approved subscriptions.
8. Always include a human approval layer before taking meaningful action.
9. Prioritize privacy and security in both copy and architecture.
10. Keep the app modular so future AI agents can work on separate areas without losing context.

---

## 19. Suggested Module Breakdown

### Module A: Core App Shell
Responsible for:
- Layout
- Navigation
- Theme
- Routing
- Responsive structure

### Module B: Dashboard
Responsible for:
- Summary cards
- Spend calculations
- Upcoming renewals
- Trial alerts
- Activity feed

### Module C: Subscription Manager
Responsible for:
- Subscription list
- Filters
- Search
- Sorting
- Detail view
- Add/edit forms

### Module D: Free Trial Tracker
Responsible for:
- Trial cards
- Countdown logic
- Urgency states
- Trial reminders

### Module E: AI Review Queue
Responsible for:
- Detected items
- Confidence display
- Approve/reject/edit workflows
- Source explanation

### Module F: Cancellation Assistant
Responsible for:
- Cancellation instructions
- Cancellation links
- AI-generated emails
- Cancellation confirmation status

### Module G: Account Connections
Responsible for:
- Onboarding
- Connected source cards
- OAuth placeholders
- CSV import
- Manual import

### Module H: Alerts and Reminders
Responsible for:
- Reminder preferences
- Notification rules
- Upcoming alert list

### Module I: Privacy and Settings
Responsible for:
- Account disconnect
- Data export
- Data deletion
- Permissions explanations
- Security messaging

### Module J: Data and AI Logic
Responsible for:
- Mock data
- Data models
- Detection logic placeholders
- AI extraction prompts
- Confidence scoring rules

---

## 20. Definition of Success

The prototype is successful if a user can open it and immediately understand:

1. How much they are spending monthly on subscriptions.
2. Which free trials are ending soon.
3. Which subscriptions renew soon.
4. Which detected items need review.
5. How to add or edit a subscription.
6. How to start canceling a subscription.
7. Why the app is trustworthy with sensitive data.

The final product is successful if it reliably helps users avoid surprise charges, reduce wasteful recurring payments, and feel fully in control of subscriptions across accounts.

---

## 21. MVP Build Prompt Summary

Use this condensed prompt when handing the project to an AI app builder:

Create SubSentinel AI, a premium fintech-style AI app that tracks subscriptions, free trials, renewals, and recurring payments across connected email/payment accounts and manual entries. Build a polished clickable MVP with mock data. Include onboarding, account connection placeholders, dashboard, subscription manager, free-trial tracker, AI review queue, cancellation assistant, alerts/reminders, and settings/privacy pages. The app should automatically detect possible subscriptions and trials from mock email/payment activity, show confidence scores, and require user approval before adding items. Prioritize privacy, read-only access messaging, clear reminders, and realistic integration boundaries. Do not pretend Apple Cash or Apple Pay direct API access exists unless verified; include manual import fallbacks. The app should feel like a real competitor to Rocket Money or Trim but with a stronger AI assistant layer.

