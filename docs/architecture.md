# My Neemuch – Full App Architecture

## 1) Product Vision
**My Neemuch** is a city super-app serving three personas:
1. **Residents**: daily services, jobs, emergency support, community.
2. **Tourists**: guided exploration, events, attractions, maps.
3. **Businesses/Service Providers**: marketplace listings, promotions, hiring.

## 2) Major Functional Modules
1. Home Dashboard
2. City Explore
3. Interactive City Map
4. Local Events & Festivals
5. Local Marketplace
6. Local Services Directory
7. Community Forum
8. Local News
9. Tourist Guide Mode
10. Emergency Services
11. Local Job Board
12. User Profile

## 3) Mobile UI Structure (Screen by Screen)

### A. Home Dashboard
- Top app bar (city branding + notification bell)
- Search bar with autocomplete (places, shops, services, events)
- Hero carousel (city highlights)
- Quick category icons (Food, Attractions, Events, Shopping, Services)
- Featured attractions horizontal cards
- Latest local news vertical cards
- Upcoming events mini-cards
- Emergency quick actions strip (Police, Ambulance, Fire)

### B. Explore
- Category chips: Attractions, Temples, Parks, Historical, Markets, Restaurants, Cafes
- Grid/list toggle
- Filter drawer (distance, rating, open now, price)
- Place cards: image, title, rating, short description, distance, CTA
- Place detail page:
  - Image gallery
  - Overview + timings + ticket info
  - Map preview + navigate
  - Nearby places
  - Reviews and ratings

### C. Interactive Map
- Full-screen map with floating search and category filter chips
- Markers by type (color-coded icons)
- Marker tap opens bottom sheet preview
- Bottom sheet CTA: details, call, directions, share, save
- Heatmap mode for popular locations

### D. Events & Festivals
- Calendar + timeline tabs
- Event cards with banner, date, venue, organizer
- Event detail page with schedule and rules
- Register / RSVP button
- Reminder settings (push 24h/1h before event)

### E. Marketplace
- Category tabs: Grocery, Electronics, Clothing, Food, Hardware, Services
- Shop list with rating and distance
- Business profile:
  - logo/photos
  - opening hours
  - offers/promotions
  - call/WhatsApp/directions
  - reviews

### F. Local Services
- Service categories (Electrician, Plumber, Doctor, Taxi, Mechanic, Delivery, Tutor)
- Search + availability filters
- Provider profile with verification badge
- Booking flow: choose slot -> confirm -> track status

### G. Community Forum
- Feed tabs: Problems, Lost & Found, Announcements, Discussions
- Post composer with media upload and location tag
- Like/comment/share/report
- Moderation status badges (Pending, Approved, Flagged)

### H. Local News
- Category filters: City, Govt, Roads, Weather
- News cards + detail page
- Source metadata and publish timestamp

### I. Tourist Guide Mode
- Curated itineraries: 1-day tour, temple route, food route, weekend trip
- Interactive step-by-step route
- Downloadable offline itinerary

### J. Emergency Services
- One-tap emergency call buttons
- Nearby hospitals with ETA
- SOS location share to saved contacts

### K. Job Board
- Job feed with filters (type, salary, distance)
- Job detail + apply form
- Employer dashboard to post/manage jobs

### L. Profile
- Login/signup/logout
- Saved places/shops
- Event registrations
- My posts/comments
- Notification preferences
- Language preference (Hindi/English)

## 4) Navigation Flow
- Root:
  - Auth stack: Splash -> Onboarding -> Login/Signup/OTP
  - Main tabs: Home, Explore, Events, Community, Profile
- Secondary stacks:
  - Home stack -> News detail, place detail, emergency
  - Explore stack -> map, category list, place detail
  - Events stack -> event detail, registration
  - Profile stack -> saved items, settings, provider dashboard

## 5) Non-Functional Architecture
- **Scalability**: micro-module backend, stateless APIs, horizontal scaling
- **Performance**: Redis caches for hot feeds and map clusters
- **Reliability**: retries + dead-letter queues for push/email jobs
- **Security**: JWT auth, RBAC, input validation, rate limiting
- **Compliance**: phone verification, GDPR-like privacy controls

## 6) Roles and Access
- **Citizen/Tourist**: browse, register events, post forum, apply jobs
- **Business Owner**: manage shop/services/jobs
- **Moderator**: review reports, moderate content
- **Admin**: city CMS, approvals, analytics, emergency banners
