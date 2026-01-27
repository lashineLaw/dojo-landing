# Planning Guide

A comprehensive Adobe-suite-style creator platform providing integrated tools for content creators - from ideation and scriptwriting to storyboarding, editing workflows, music sourcing, brand partnerships, community engagement, and revenue analytics across all major platforms.

**Experience Qualities**: 
1. **Professional** - Studio-quality interface that feels like industry-standard creative software with polished, premium aesthetics
2. **Integrated** - Seamless workflow between tools that work together as a cohesive creative ecosystem
3. **Empowering** - Comprehensive feature set that makes creators feel equipped to handle their entire content production pipeline

**Complexity Level**: Complex Application (advanced functionality with multiple views)
This is a multi-tool creative suite with sidebar navigation, persistent cross-tool state management, external integrations (revenue analytics), AI-powered features, and comprehensive project management across the entire content creation lifecycle.

## Essential Features

### Global Search System
- **Functionality**: Real-time intelligent search with keyword highlighting, auto-suggestions, multi-category filtering, and comprehensive analytics visualization
  - Real-time search-as-you-type with debounced queries for optimal performance
  - Smart keyword extraction and relevance scoring algorithm
  - Auto-suggestions showing recent searches, trending keywords, categories, and platforms
  - Advanced keyword highlighting in search results (title, description, content)
  - Filter by content type (videos, scripts, trends, products, brands, projects, music)
  - Categorized result tabs with result counts
  - Search engine persists recent searches to local storage
  - Mock content database with sample videos, scripts, trends, products for demonstration
  - **Search Analytics Tracking**: Comprehensive analytics system to track and improve search performance
    - Track all search queries with metadata (filters, result count, timestamp)
    - Monitor click-through rates (CTR) for search results
    - Track position and time-to-click for result interactions
    - Identify popular queries and trending searches
    - Detect zero-result queries to find content gaps
    - Analytics-powered result ranking that boosts frequently clicked content
    - Real-time analytics dashboard with insights and metrics
    - Trending query detection with growth percentages
    - Search insights displayed in suggestion dropdown
  - **Data Visualization & Trends**: Interactive charts showing search patterns over time
    - Timeline view: 30-day search volume trends with area charts showing total searches and unique queries
    - Daily CTR trend line chart tracking engagement over time
    - Day of week analysis showing search patterns by weekday
    - Hourly heatmap showing search activity by hour (last 24h)
    - Performance pie chart breaking down search outcomes (clicks, results without clicks, zero results)
    - Zero results trend tracking to identify content gaps
    - Engagement metrics with radial bar charts (avg click position, time to click, results per query)
    - Export functionality for all analytics data (JSON and CSV formats)
    - Responsive recharts visualizations with custom tooltips and color-coded insights
- **Purpose**: Enable creators to quickly find any content across the entire platform - from saved scripts to trending videos to product research, with continuous improvement through analytics and visual trend insights
- **Trigger**: User clicks search in sidebar or uses the navbar search bar
- **Progression**: Enter search query → View live suggestions with trending insights → Select suggestion or press enter → See categorized results with highlighted keywords → Filter by content type → Click result (tracked) → Switch to Analytics view for insights → View Trends charts for time-series data → Export reports → Analytics improve future searches
- **Success criteria**: Sub-200ms suggestion updates, accurate keyword highlighting, relevant results sorted by score with analytics boost, persistent search history, actionable analytics insights, clear visual trend patterns in charts, exportable reports

### Dojo (AI Assistant)
- **Functionality**: Voice-enabled AI assistant under the Home tab that learns creator workflows and automates platform tasks
  - **Initial Onboarding**: Multi-step training process to personalize Dojo
    - Upload previous work samples (videos, scripts, content links)
    - Describe typical workflow and how you get things done
    - Set guardrails and boundaries for content creation
    - Specify influencer category (Lifestyle, Beauty, Tech, Food, Fitness, Gaming, Business, Education, Travel)
  - **Voice Agent Interface**: Pop-up dialog with voice and text input modes
    - Voice activation with visual listening indicators
    - Text input as alternative to voice commands
    - Real-time transcription and command parsing
  - **Automation Capabilities**: 
    - Navigate between platform tabs automatically
    - Generate content (scripts, hooks, ads) based on learned preferences
    - Ask clarifying questions before execution
    - Edit and refine existing content
    - Publish content with approval workflows
  - **Learning System**:
    - Analyzes uploaded work to understand voice, style, and hooks
    - Observes user choices and editing patterns
    - Personalizes future actions based on interaction history
    - Gets smarter with every use - never starts from zero
  - **Automation Settings**:
    - Toggle between auto-execute and require-confirmation modes
    - View configured category, workflow style, and guardrails
    - Reconfigure preferences at any time
  - **Performance Metrics**: Display time saved, content output multiplier, and automation rate
- **Purpose**: Streamline repetitive creator tasks through intelligent automation that adapts to individual working styles
- **Trigger**: User clicks "Launch Voice Agent" button in Dojo tab under Home
- **Progression**: Complete onboarding (upload work → describe workflow → set guardrails → choose category) → Configure automation settings → Launch voice agent → Speak or type command → Dojo navigates/generates/edits → Review results → Approve or refine → Dojo learns from interaction
- **Success criteria**: Seamless onboarding flow with persistent configuration, reliable voice input with visual feedback, intelligent command understanding, smooth platform navigation, personalized content generation matching user style, clear confirmation flows when enabled, measurable time savings

### Script Tool
- **Functionality**: Comprehensive AI-powered script creation platform with three sub-tabs:
  1. **Chat & Create**: Interactive chat interface with voice mode and model selection for conversational script creation
  2. **Research Dashboard**: Multi-platform content research (TikTok, YouTube, Instagram, Reddit, Amazon) to discover trends, products, and viral content for script inspiration
  3. **Script Library**: Complete script management with CRUD operations, status tracking, and AI generation
- **Purpose**: Streamline the entire script creation workflow from research to final draft using AI assistance and real-world content insights
- **Trigger**: User navigates to Script tool from sidebar
- **Progression**: Research content across platforms → Save inspiring references → Chat with AI or generate scripts → Edit and manage in library → Mark ready for production
- **Success criteria**: Users can seamlessly research trends, ideate through AI chat (text or voice), and manage production-ready scripts in one unified tool

### Storyboarding Tool
- **Functionality**: Visual storyboard creator with scene planning, shot lists, and visual references
- **Purpose**: Plan video structure shot-by-shot before production
- **Trigger**: User selects Storyboarding from sidebar
- **Progression**: Create new storyboard → Add scenes → Define shots and transitions → Add notes and references → Export shot list
- **Success criteria**: Complete visual planning tool that bridges script to production

### Editing Workflow
- **Functionality**: Project management for editing phase with asset organization, version tracking, and revision notes
- **Purpose**: Track editing progress and manage post-production workflow
- **Trigger**: User navigates to Editing section
- **Progression**: Create project → Upload/link assets → Track editing status → Add revision notes → Mark complete
- **Success criteria**: Streamlined editing project management with clear status tracking

### Generate (URL-to-Ad Pipeline)
- **Functionality**: Revolutionary URL-to-Ad pipeline with one-click marketing automation:
  1. **Product URL → Ads**: Drop any product URL (Amazon, Shopify, etc.) → auto-generate 15 ad creatives across platforms
  2. **Competitor Analysis → Ads**: Analyze competitor URLs → generate positioning/comparison ads
  3. **Reviews → Testimonials**: Scrape reviews from Amazon/Trustpilot/G2 → convert to testimonial videos
  4. **Landing Page → Multi-Angle Ads**: Deep scrape landing page → generate ads for every angle (hero, value props, testimonials, FAQs)
  5. **AI Avatar Selection & Customization**: Browse library of 50+ AI avatars with diverse demographics, styles, and personas
  6. **Smart Avatar Recommendations**: AI-powered avatar matching based on product type, target audience, ad format, and platform
  - Integrated workflow: URL scraping → AI analysis (USPs, hooks, angles) → Script generation → Avatar matching (Higgsfield) → Music addition (Thematic) → Platform-ready deployment
  - Generates 15 ad creatives in multiple formats: UGC, testimonial, demo, comparison, review
  - Platform optimization for TikTok, Meta, YouTube Shorts, Instagram Reels
  - Job tracking system with real-time status updates (scraping → analyzing → generating → complete)
  - One-click batch processing for entire product catalogs
  - **Avatar Library**: Browse 50+ AI avatars with filters (gender, age, ethnicity, style, tone)
  - **Smart Avatar Matching**: AI recommends top 5 best avatars for each ad creative based on:
    * Product type and category analysis
    * Target audience demographics and psychographics
    * Ad format suitability (UGC, testimonial, demo, etc.)
    * Platform-specific best practices (TikTok, Meta, YouTube, Instagram)
    * Match score breakdown showing product type fit, audience alignment, format suitability, and platform optimization
  - **Recommendation Insights**: Visual breakdown of why each avatar matches with individual scoring for:
    * Product Type Match (0-25 points)
    * Target Audience Alignment (0-25 points)
    * Ad Format Suitability (0-25 points)
    * Platform Optimization (0-25 points)
  - **Per-Creative Recommendations**: Tailored avatar suggestions for each individual ad creative
  - **Batch Avatar Assignment**: Assign top recommended avatar to all ads at once or customize per creative
  - **Avatar Customization**: Fine-tune voice tone, speaking pace, emotion, outfit style, and background setting
  - **Avatar Preview**: Real-time preview of selected avatars with sample script reads
- **Purpose**: Eliminate weeks of manual ad creation work - from product URL to ready-to-deploy ads with optimal avatar matches in ~10 minutes
- **Trigger**: User enters product URL in Generate tool Quick Start tab
- **Progression**: Paste URL → Select workflow type → Click Generate → Monitor job progress → View generated creatives → **Expand job → See smart avatar recommendations → Review match scores and reasons → Assign avatars to individual creatives or all at once** → Customize avatar settings → Preview avatar performances → Deploy to platforms
- **Success criteria**: Complete URL-to-Ad pipeline with intelligent avatar selection that generates platform-ready video ads with optimal avatar-product matches based on AI analysis, clear progress tracking, detailed match scoring with visual breakdowns, and high-quality AI-generated scripts

### Cloning Studio
- **Functionality**: Complete avatar training and cloning pipeline enabling creators to train AI avatars using their own likeness and voice:
  1. **Identity Verification**: Government ID upload, liveness check, consent agreement, and age verification (18+)
  2. **Training Data Collection**: Video samples (5-20 videos, 2+ mins each) and voice samples (10-30 mins clear speech)
  3. **Model Training**: Visual model training (~2-4 hours), voice model training (~1-2 hours), quality validation
  4. **Review & Approval**: Auto-generated demo video for creator review and approval before activation
  5. **Clone Management**: Manage multiple clone versions with different styles and personas
  6. **Video Generation Modes**:
     * Script-to-Video: Paste script → generate video with your clone
     * Prompt-to-Video: Describe content → AI writes script + generates with clone
     * Template-to-Video: Use pre-built templates for recurring content
     * Batch Generation: Generate multiple videos from spreadsheet for scale
  7. **Clone Licensing Portal**: License your avatar for brand partnerships with usage tracking
  8. **Quality Controls**: Set quality thresholds and approval workflows for clone-generated content
  9. **Advanced Analytics Dashboard**: Comprehensive usage analytics with platform-specific insights:
     * Overview tab: Total videos, views, engagement rate, revenue with clone-specific filtering
     * Platform insights: Detailed metrics for TikTok, Instagram, YouTube, Meta, Twitter
     * Platform comparison: Side-by-side performance analysis across all platforms
     * Content type breakdown: Track which content formats perform best per platform
     * Best performing videos: Identify top content per platform with engagement metrics
     * Usage trends: Daily video generation timeline with platform distribution
     * Performance metrics: Quality scores, engagement rates, total views/engagement
     * Time range filtering: 7-day, 30-day, 90-day, and all-time analytics views
     * Top performers leaderboard: Rank clones by views and engagement
     * Weekly growth tracking: Monitor usage velocity and identify peak days
- **Purpose**: Enable creators to scale content production 10-50x by training AI clones of themselves for automated video generation with comprehensive performance tracking
- **Trigger**: User navigates to Cloning Studio from sidebar or creates "My Clone" from Generate tool
- **Progression**: Start training → Upload ID & complete verification → Record/upload training videos → Record voice samples → Submit for training → Monitor training progress → Review demo video → Approve clone → Clone populated with sample analytics → Generate videos using clone → View detailed analytics dashboard → Filter by platform/time → Analyze trends → Monitor usage analytics → License to brands (optional)
- **Success criteria**: Seamless clone training pipeline with clear status tracking, high-quality clone output matching creator's likeness and voice, easy video generation workflows, comprehensive multi-platform analytics with visual trend charts, platform-specific insights with performance comparisons, and licensing management

### Higgsfield Integration
- **Functionality**: AI video enhancement and generation tools integration placeholder
- **Purpose**: Access AI-powered video creation and enhancement capabilities
- **Trigger**: User selects Higgsfield tool
- **Progression**: Select enhancement type → Process video → Preview results → Apply changes
- **Success criteria**: Seamless integration point for AI video tools

### Music Library
- **Functionality**: Curated music and sound effects library with search, preview, and licensing information
- **Purpose**: Find copyright-safe music for content creation
- **Trigger**: User browses Music section
- **Progression**: Search by mood/genre → Preview tracks → Check licensing → Save favorites → Download
- **Success criteria**: Easy music discovery with clear licensing for creator use

### Brand Connect
- **Functionality**: Brand partnership opportunities, sponsorship tracking, and collaboration management
- **Purpose**: Manage brand deals and track partnership opportunities
- **Trigger**: User navigates to Brand Connect
- **Progression**: View available opportunities → Apply/pitch → Track negotiations → Manage active partnerships → Log deliverables
- **Success criteria**: Complete partnership pipeline from discovery to execution

### Community Feeds
- **Functionality**: Social feed integration showing community engagement, comments, and follower interactions
- **Purpose**: Stay connected with audience and monitor community sentiment
- **Trigger**: User opens Community section
- **Progression**: View aggregated feeds → Respond to comments → Track engagement → Identify top fans
- **Success criteria**: Unified view of community interactions across platforms

### Attribution & Revenue Dashboard
- **Functionality**: Comprehensive revenue analytics powered by HelloThematic showing YouTube AdSense, TikTok, Instagram earnings and attribution data
- **Purpose**: Track all revenue streams in one place with detailed attribution insights
- **Trigger**: User selects Attribution Tool from sidebar
- **Progression**: View total revenue → Filter by platform → Analyze trends → Export reports → Track growth
- **Success criteria**: Clear visualization of all revenue sources with accurate data from HelloThematic integration

## Edge Case Handling

- **Empty States**: Each tool shows welcoming onboarding with helpful tips and example actions for first-time users
- **API Failures**: Graceful error handling with retry options for all external integrations (HelloThematic, AI generation)
- **Large Datasets**: Virtualized lists and pagination for revenue data and community feeds to handle thousands of entries
- **Offline Mode**: Cache recent data and show appropriate messaging when connectivity is lost
- **Cross-Tool State**: Projects created in Script tool can be referenced in Storyboarding and Editing tools
- **Export Failures**: Retry mechanism with local backup when exporting scripts or reports fails

## Design Direction

The design should evoke the feeling of professional creative software - think Adobe Creative Cloud but optimized for content creators. It should feel powerful and feature-rich while remaining intuitive. A sophisticated dark interface with vibrant accent colors, clear information hierarchy, and smooth interactions that make complex workflows feel effortless.

## Color Selection

A professional creator-focused palette with deep rich tones and vibrant accents that feel modern and premium.

- **Primary Color**: Deep Indigo `oklch(0.35 0.15 265)` - Professional, trustworthy, creative software aesthetic
- **Secondary Colors**: Slate Gray `oklch(0.28 0.02 265)` for sidebar and secondary surfaces
- **Accent Color**: Electric Cyan `oklch(0.75 0.18 195)` - Bright, energetic highlights for active states and key actions
- **Foreground/Background Pairings**: 
  - Background (Dark Navy `oklch(0.18 0.04 265)`): Light Gray text `oklch(0.92 0.01 265)` - Ratio 13.2:1 ✓
  - Primary (Deep Indigo `oklch(0.35 0.15 265)`): White text `oklch(1 0 0)` - Ratio 8.9:1 ✓
  - Accent (Electric Cyan `oklch(0.75 0.18 195)`): Dark text `oklch(0.18 0.04 265)` - Ratio 12.1:1 ✓
  - Card (Elevated Dark `oklch(0.22 0.03 265)`): Light text `oklch(0.92 0.01 265)` - Ratio 11.8:1 ✓

## Font Selection

Typography should convey precision and professionalism like creative software while maintaining excellent readability across dense information displays.

- **Typographic Hierarchy**: 
  - H1 (Tool Titles): JetBrains Mono Bold / 28px / -0.03em letter spacing
  - H2 (Section Headers): JetBrains Mono Semibold / 20px / -0.02em letter spacing
  - H3 (Card Titles): Inter Semibold / 16px / -0.01em letter spacing
  - Body (Content & Descriptions): Inter Regular / 14px / normal / 1.5 line height
  - Labels & UI: Inter Medium / 13px / normal spacing
  - Metadata & Stats: Inter Regular / 12px / muted color / tabular-nums
  - Code/Data: JetBrains Mono Regular / 13px / for revenue figures and analytics

## Animations

Animations should feel precise and purposeful like professional software - snappy and responsive without sacrificing polish.

- **Sidebar Navigation**: Active tool highlights with smooth 200ms color transition and subtle left border slide
- **Tool Transitions**: Fade out current view (150ms) → Fade in new view (200ms) with slight content shift
- **Data Loading**: Skeleton screens with subtle shimmer effect for revenue analytics and feeds
- **Hover States**: Buttons and cards respond within 100ms with subtle brightness/scale changes
- **Revenue Counters**: Numbers animate up when data loads using spring physics (500ms duration)
- **Success States**: Checkmarks and confirmations animate with scale bounce (300ms)
- **Panel Sliding**: Side panels slide in from right with smooth easing (250ms cubic-bezier)

## Component Selection

- **Components**: 
  - Sidebar navigation with `ScrollArea` for tool list
  - `Card` for content items, projects, and data displays
  - `Tabs` within tools for sub-sections (e.g., YouTube/TikTok/Instagram in Revenue)
  - `Table` for revenue analytics and detailed data views
  - `Badge` for status indicators and platform labels
  - `Dialog` for full-screen editing and detailed views
  - `Input` and `Textarea` for content creation
  - `Select` and `Dropdown-Menu` for filters and options
  - `Button` with multiple variants (primary, secondary, ghost, destructive)
  - `Progress` for project completion tracking
  - `Chart` components for revenue visualization
  - `Avatar` for community feed user profiles

- **Customizations**: 
  - Dark sidebar with icon-based navigation and active state highlighting
  - Custom revenue chart cards with gradient backgrounds
  - Platform-specific badges (YouTube red, TikTok black, Instagram gradient)
  - Storyboard scene cards with visual thumbnails
  - Music player preview component with waveform visualization

- **States**: 
  - Sidebar items: Inactive (muted), Hover (brightened), Active (accent left border + bright text)
  - Primary buttons: Gradient background, glow on hover, pressed state darkens
  - Cards: Subtle elevation on hover, selected shows accent border
  - Inputs: Focus shows accent glow ring, error shows red ring

- **Icon Selection**: 
  - FileText (Script), Images (Storyboarding), VideoCamera (Editing)
  - Waveform (Higgsfield), MusicNotes (Music), Handshake (Brand Connect)
  - Users (Community), ChartBar (Attribution/Revenue)
  - Plus, Pencil, Trash for CRUD actions
  - Play/Pause for music previews
  - TrendUp for revenue growth indicators

- **Spacing**: 
  - Sidebar: w-64 with p-4 internal padding
  - Main content: p-6 on mobile, p-8 on desktop with max-w-7xl container
  - Card grids: gap-4 standard, gap-6 for loose layouts
  - Form elements: space-y-4 for inputs, space-y-6 for sections

- **Mobile**: 
  - Collapsible sidebar that overlays on mobile (drawer pattern)
  - Bottom navigation bar for primary tools on small screens
  - Single column layouts with full-width cards
  - Sticky headers for tool titles
  - Revenue charts stack vertically instead of side-by-side
