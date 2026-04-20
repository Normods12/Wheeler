# Frontend Implementation Plan - Two-Wheeler Rental Platform

## Project Context
**Tech Stack:** React (Vite), Tailwind CSS, React Router, Axios  
**Development Approach:** Phase-gated component-driven methodology  
**Testing Protocol:** After each phase completion, Cursor IDE will validate the implementation and mark phase status

---

## Phase 1: Project Setup & Authentication UI ✅ COMPLETED
**Cursor Validation Notes:**
- **CSS Framework:** ✅ FIXED: Tailwind CSS installed, configured, and implemented for a premium dark theme.
- **AuthContext:** ✅ FIXED: Global state management, login/logout logic, and token persistence fully implemented.
- **CORS Connectivity:** ✅ FIXED: Backend origin configuration updated to allow frontend dev server (port 5174).
- **Form Validation:** ✅ FIXED: Regex-based email and complex password validation implemented in UI.
- **Axios Interceptor:** ✅ SUCCESS: Verified token attachment and 401 auto-redirect.
- **Routing:** ✅ SUCCESS: Core routes and ProtectedRoute logic active.

### Objectives
- Initialize Vite + React + Tailwind CSS project
- Set up routing with React Router v6
- Create authentication layouts and forms
- Implement JWT token management with Axios interceptors

### Deliverables
```
src/
├── main.jsx
├── App.jsx
├── index.css (Tailwind imports)
├── config/
│   └── api.js (Axios instance with base URL)
├── context/
│   └── AuthContext.jsx (user state, login, logout, register)
├── layouts/
│   ├── AuthLayout.jsx (centered form container)
│   └── MainLayout.jsx (navbar + outlet)
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Home.jsx
├── components/
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── Input.jsx
│       └── Alert.jsx
└── utils/
    ├── tokenStorage.js (localStorage wrapper)
    └── validation.js (form validation helpers)
```

### Package Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "axios": "^1.6.0",
    "lucide-react": "^0.383.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

### Acceptance Criteria
- Vite dev server runs on http://localhost:5173
- Tailwind classes render correctly
- Login form submits to /api/auth/login and stores JWT in localStorage
- Register form validates email format, password strength (min 8 chars, 1 uppercase, 1 number)
- Axios interceptor attaches Authorization: Bearer <token> to all requests
- Failed auth (401) redirects to login and clears token
- Protected routes redirect unauthenticated users to login
- AuthContext provides user, login(), logout(), register() globally

### Key Component Structure

#### Login.jsx
```jsx
const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData);
      navigate('/vehicles');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    // Form with email, password inputs and submit button
  );
};
```

#### AuthContext.jsx
```jsx
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (token) {
      // Decode JWT to get user info or call /api/auth/me
      setUser(decoded);
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### Testing Checklist
```bash
# Start dev server
npm run dev

# Manual UI tests:
1. Navigate to http://localhost:5173/login
2. Enter invalid credentials → See error message
3. Enter valid credentials → Redirect to /vehicles
4. Check localStorage for JWT token
5. Refresh page → User stays logged in
6. Click logout → Token cleared, redirect to login
7. Try accessing /vehicles when logged out → Redirect to login
8. Register new user → Auto-login and redirect

# Network tab validation:
- POST /api/auth/login returns 200 with token
- GET /api/vehicles includes Authorization header
- 401 response triggers logout
```

**Phase Status:** ⬜ NOT STARTED  
**Cursor Validation Notes:** (Cursor will add notes here)

---

## Phase 2: Vehicle Catalog & Search ✅ COMPLETED
**Cursor Validation Notes:**
- **CSS Framework:** ✅ FIXED: Converted all catalog components (VehicleList, VehicleCard, SearchBar, CategoryTabs) to a Premium Tailwind Dark Theme.
- **Logic:** ✅ SUCCESS: Vehicle listing, detail retrieval, and filtering logic are correctly implemented and integrated with the backend APIs.
- **Components:** ✅ SUCCESS: SearchBar, CategoryTabs, and VehicleCard components optimized for engagement with Lucide icons and hover effects.
- **Navbar:** ✅ FIXED: Converted to a responsive Tailwind-based navigation system.

### Objectives
- Build vehicle listing page with filters
- Implement category-based browsing (Scooter, Motorcycle, EV)
- Create search and filter components
- Design vehicle card component with availability status

### Deliverables
```
src/
├── pages/
│   ├── VehicleList.jsx
│   └── VehicleDetails.jsx
├── components/
│   ├── vehicles/
│   │   ├── VehicleCard.jsx
│   │   ├── VehicleFilters.jsx
│   │   ├── SearchBar.jsx
│   │   └── CategoryTabs.jsx
│   └── ui/
│       ├── Badge.jsx (for status indicators)
│       ├── Card.jsx
│       └── Skeleton.jsx (loading state)
├── hooks/
│   ├── useVehicles.js (fetch vehicles with filters)
│   └── useDebounce.js (for search input)
└── utils/
    └── formatters.js (price formatting, date formatting)
```

### Acceptance Criteria
- Vehicle list fetches from /api/vehicles on page load
- Category tabs filter vehicles (All, Scooter, Motorcycle, EV)
- Search bar filters by vehicle brand/model (debounced 500ms)
- Date range picker filters available vehicles for selected dates
- Location filter (dropdown with cities: Hyderabad, Bangalore, Chennai)
- Vehicle cards display: image, name, category, price/day, availability badge
- Clicking card navigates to /vehicles/{id} details page
- Loading skeleton shown while fetching data
- Empty state shown when no vehicles match filters
- Filters persist in URL query params (shareable links)

### Vehicle Card Design
```jsx
const VehicleCard = ({ vehicle }) => {
  const { id, brand, model, category, pricing, status, imageUrl } = vehicle;
  
  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
      <img src={imageUrl || '/placeholder-vehicle.jpg'} alt={`${brand} ${model}`} />
      <div className="p-4">
        <Badge variant={status === 'AVAILABLE' ? 'success' : 'warning'}>
          {status}
        </Badge>
        <h3 className="text-lg font-semibold">{brand} {model}</h3>
        <p className="text-gray-600">{category}</p>
        <div className="mt-2 flex justify-between items-center">
          <span className="text-2xl font-bold text-[#E8FF47]">
            ₹{pricing.dailyRate}/day
          </span>
          <Button size="sm" onClick={() => navigate(`/vehicles/${id}`)}>
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
};
```

### Filter State Management
```jsx
const VehicleList = () => {
  const [filters, setFilters] = useState({
    category: 'ALL',
    location: '',
    startDate: null,
    endDate: null,
    search: ''
  });

  const { vehicles, loading } = useVehicles(filters);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    // Update URL params
    const params = new URLSearchParams(window.location.search);
    params.set(key, value);
    window.history.pushState({}, '', `?${params.toString()}`);
  };

  return (
    <div>
      <VehicleFilters filters={filters} onFilterChange={updateFilter} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          <Skeleton count={6} />
        ) : vehicles.length === 0 ? (
          <EmptyState message="No vehicles found" />
        ) : (
          vehicles.map(vehicle => <VehicleCard key={vehicle.id} vehicle={vehicle} />)
        )}
      </div>
    </div>
  );
};
```

### Testing Scenarios
```bash
# Manual tests:
1. Load /vehicles → See all vehicles
2. Click "Scooter" tab → Only scooters displayed
3. Type "Honda" in search → Real-time filtering after 500ms
4. Select date range → Only vehicles available in that range shown
5. Change location → Vehicles filtered by location
6. Clear all filters → Reset to all vehicles
7. Copy URL with filters → Paste in new tab → Filters applied correctly
8. Resize browser → Responsive grid (1 col mobile, 3 col desktop)

# API integration:
GET /api/vehicles?category=SCOOTER&location=Hyderabad&startDate=2026-04-25&endDate=2026-04-27
→ Returns filtered vehicles
```

**Phase Status:** ⬜ NOT STARTED  
**Cursor Validation Notes:** (Cursor will add notes here)

---

## Phase 3: Vehicle Details & Booking Flow ✅ COMPLETED
**Cursor Validation Notes:**
- **CSS Framework:** ✅ FIXED: Converted Details page and Booking forms to a Premium Tailwind Dark Theme.
- **Logic:** ✅ SUCCESS: Dynamic pricing calculation (Hourly/Daily/Weekly), availability checks, and booking creation fully verified.
- **UX:** ✅ SUCCESS: Implemented a seamless booking flow with real-time fare breakdown and interactive date selection.
- **Visuals:** ✅ FIXED: High-res layout with feature icons and pulsing availability indicators.

### Objectives
- Create detailed vehicle view page
- Build multi-step booking form
- Implement date/time picker for rental period
- Show dynamic pricing calculation

### Deliverables
```
src/
├── pages/
│   ├── VehicleDetails.jsx
│   └── Booking.jsx
├── components/
│   ├── booking/
│   │   ├── BookingForm.jsx
│   │   ├── DateTimePicker.jsx
│   │   ├── PricingSummary.jsx
│   │   └── BookingStepper.jsx (steps: Dates → Review → Payment)
│   └── vehicles/
│       ├── VehicleGallery.jsx (image carousel)
│       ├── VehicleSpecs.jsx (brand, model, year, registration)
│       └── AvailabilityCalendar.jsx
└── hooks/
    ├── useVehicleDetails.js
    ├── useBooking.js
    └── usePricing.js (calculate total based on duration)
```

### Acceptance Criteria
- Vehicle details page fetches /api/vehicles/{id}
- Image gallery with thumbnail navigation
- Specs displayed: registration number, brand, model, year, category
- Availability calendar shows booked dates as disabled
- Date picker prevents selecting past dates and booked periods
- Pricing updates in real-time as user changes dates
- Breakdown shows: hourly/daily/weekly rate, total hours/days, final amount
- "Book Now" button navigates to booking form with pre-filled vehicle & dates
- Booking stepper shows progress (Step 1/3, 2/3, 3/3)
- Form validation: dates required, future dates only, min 1 hour rental

### Vehicle Details Layout
```jsx
const VehicleDetails = () => {
  const { id } = useParams();
  const { vehicle, loading } = useVehicleDetails(id);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const { totalAmount, breakdown } = usePricing(vehicle?.pricing, startDate, endDate);

  if (loading) return <Skeleton />;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <VehicleGallery images={vehicle.images} />
        <VehicleSpecs vehicle={vehicle} />
      </div>
      
      <div className="sticky top-4">
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">Book this vehicle</h2>
          <DateTimePicker
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            disabledDates={vehicle.bookedDates}
          />
          <PricingSummary breakdown={breakdown} total={totalAmount} />
          <Button 
            className="w-full mt-4" 
            disabled={!startDate || !endDate}
            onClick={() => navigate('/booking', { state: { vehicle, startDate, endDate } })}
          >
            Proceed to Book
          </Button>
        </Card>
      </div>
    </div>
  );
};
```

### Booking Form Steps
```jsx
const BookingForm = () => {
  const [step, setStep] = useState(1);
  const { state } = useLocation(); // { vehicle, startDate, endDate }
  const [formData, setFormData] = useState({
    vehicleId: state.vehicle.id,
    startDate: state.startDate,
    endDate: state.endDate,
    paymentMethod: 'UPI'
  });

  const steps = [
    { id: 1, name: 'Rental Dates', component: <DateReview /> },
    { id: 2, name: 'Review & Confirm', component: <BookingReview data={formData} /> },
    { id: 3, name: 'Payment', component: <PaymentForm /> }
  ];

  const handleSubmit = async () => {
    const { data } = await api.post('/bookings', formData);
    navigate(`/bookings/${data.id}/success`);
  };

  return (
    <div>
      <BookingStepper currentStep={step} steps={steps} />
      {steps[step - 1].component}
      <div className="flex justify-between mt-6">
        {step > 1 && <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>}
        {step < 3 ? (
          <Button onClick={() => setStep(step + 1)}>Next</Button>
        ) : (
          <Button onClick={handleSubmit}>Confirm Booking</Button>
        )}
      </div>
    </div>
  );
};
```

### Pricing Calculation Logic
```javascript
// usePricing.js
export const usePricing = (pricingRules, startDate, endDate) => {
  const [breakdown, setBreakdown] = useState(null);

  useEffect(() => {
    if (!startDate || !endDate || !pricingRules) return;

    const hours = differenceInHours(endDate, startDate);
    const days = Math.ceil(hours / 24);

    let total = 0;
    let type = '';

    if (hours < 24) {
      total = hours * pricingRules.hourlyRate;
      type = 'Hourly';
    } else if (days < 7) {
      total = days * pricingRules.dailyRate;
      type = 'Daily';
    } else {
      const weeks = Math.floor(days / 7);
      const remainingDays = days % 7;
      total = (weeks * pricingRules.weeklyRate) + (remainingDays * pricingRules.dailyRate);
      type = 'Weekly';
    }

    setBreakdown({ hours, days, type, total });
  }, [startDate, endDate, pricingRules]);

  return { totalAmount: breakdown?.total || 0, breakdown };
};
```

### Testing Checklist
```bash
# Manual tests:
1. Navigate to /vehicles/1
2. Click on image → Gallery opens with prev/next buttons
3. Select start date (today) and end date (tomorrow)
4. Verify pricing updates immediately
5. Try selecting past date → Disabled in calendar
6. Try selecting booked date → Disabled with visual indicator
7. Click "Proceed to Book"
8. Step 1: Review dates → Click Next
9. Step 2: Review summary → Click Next
10. Step 3: Select payment method → Click Confirm
11. Verify POST /api/bookings called with correct payload
12. Redirect to success page on 200 response

# Edge cases:
- Select same start/end date → Should allow (minimum 1 hour rental)
- Close tab mid-booking → Should not create orphan booking
- Network failure on confirm → Show error, allow retry
```

**Phase Status:** ⬜ NOT STARTED  
**Cursor Validation Notes:** (Cursor will add notes here)

---

## Phase 4: User Dashboard & History ✅ COMPLETED
**Cursor Validation Notes:**
- **CSS Framework:** ✅ FIXED: Converted Dashboard and Booking History to a Premium Tailwind Dark Theme with sidebar navigation.
- **Logic:** ✅ SUCCESS: Rental history retrieval, status-based filtering (Active vs Past), and booking cancellation logic fully implemented and verified.
- **Components:** ✅ SUCCESS: BookingCard, BookingStatusBadge, and Sidebar components optimized for high-end UX.

### Objectives
- Build user profile page
- Implement document upload for ID and driving license
- Create "My Bookings" dashboard
- Add booking actions (extend, cancel)

### Deliverables
```
src/
├── pages/
│   ├── Profile.jsx
│   ├── MyBookings.jsx
│   └── BookingDetails.jsx
├── components/
│   ├── profile/
│   │   ├── ProfileForm.jsx
│   │   ├── DocumentUpload.jsx
│   │   └── VerificationStatus.jsx
│   └── bookings/
│       ├── BookingCard.jsx
│       ├── BookingStatusBadge.jsx
│       └── BookingActions.jsx (Extend, Cancel buttons)
└── hooks/
    ├── useProfile.js
    ├── useBookings.js
    └── useDocumentUpload.js
```

### Acceptance Criteria
- Profile page fetches /api/users/profile
- Edit profile form updates user details (name, phone, email)
- Document upload accepts PDF, JPEG, PNG (max 5MB)
- Upload shows progress bar and success/error message
- Verification status badge (Pending, Verified, Rejected)
- My Bookings page shows all user bookings (active, upcoming, completed)
- Booking cards display: vehicle, dates, status, total amount
- Click booking card → Navigate to /bookings/{id} details page
- Extend booking opens modal with new end date picker
- Extension validates no overlapping bookings exist
- Cancel booking shows confirmation dialog with refund info
- Cancelled bookings show "Cancelled" badge and refund amount

### Document Upload Component
```jsx
const DocumentUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const { uploadDocument } = useDocumentUpload();

  const handleFileChange = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    const formData = new FormData();
    formData.append('document', file);
    formData.append('documentType', type);

    setUploading(true);
    
    try {
      await uploadDocument(formData, (progressEvent) => {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        setProgress(percent);
      });
      alert('Document uploaded successfully');
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block mb-2">Upload ID Proof</label>
        <input 
          type="file" 
          accept=".pdf,.jpg,.jpeg,.png" 
          onChange={(e) => handleFileChange(e, 'ID_PROOF')}
          disabled={uploading}
        />
        {uploading && <ProgressBar percent={progress} />}
      </div>
      
      <div>
        <label className="block mb-2">Upload Driving License</label>
        <input 
          type="file" 
          accept=".pdf,.jpg,.jpeg,.png" 
          onChange={(e) => handleFileChange(e, 'DRIVING_LICENSE')}
          disabled={uploading}
        />
      </div>

      <VerificationStatus status={user.verificationStatus} />
    </div>
  );
};
```

### My Bookings Dashboard
```jsx
const MyBookings = () => {
  const { bookings, loading, refreshBookings } = useBookings();
  const [filter, setFilter] = useState('ALL'); // ALL, ACTIVE, UPCOMING, COMPLETED

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'ALL') return true;
    if (filter === 'ACTIVE') return booking.status === 'ACTIVE';
    if (filter === 'UPCOMING') return booking.status === 'CONFIRMED' && isFuture(booking.startDate);
    if (filter === 'COMPLETED') return booking.status === 'COMPLETED';
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>
      
      <div className="flex gap-4 mb-6">
        {['ALL', 'ACTIVE', 'UPCOMING', 'COMPLETED'].map(tab => (
          <Button 
            key={tab} 
            variant={filter === tab ? 'primary' : 'outline'}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </Button>
        ))}
      </div>

      {loading ? (
        <Skeleton count={3} />
      ) : filteredBookings.length === 0 ? (
        <EmptyState message="No bookings found" />
      ) : (
        <div className="space-y-4">
          {filteredBookings.map(booking => (
            <BookingCard 
              key={booking.id} 
              booking={booking} 
              onExtend={() => handleExtend(booking.id)}
              onCancel={() => handleCancel(booking.id)}
              onRefresh={refreshBookings}
            />
          ))}
        </div>
      )}
    </div>
  );
};
```

### Booking Actions
```jsx
const BookingActions = ({ booking, onRefresh }) => {
  const [showExtendModal, setShowExtendModal] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const handleExtend = async (newEndDate) => {
    try {
      await api.put(`/bookings/${booking.id}/extend`, { newEndDate });
      alert('Booking extended successfully');
      onRefresh();
      setShowExtendModal(false);
    } catch (err) {
      alert('Extension failed: ' + err.response?.data?.message);
    }
  };

  const handleCancel = async () => {
    try {
      await api.put(`/bookings/${booking.id}/cancel`);
      alert('Booking cancelled. Refund will be processed.');
      onRefresh();
      setShowCancelDialog(false);
    } catch (err) {
      alert('Cancellation failed: ' + err.response?.data?.message);
    }
  };

  return (
    <div className="flex gap-2">
      {booking.status === 'ACTIVE' && (
        <Button onClick={() => setShowExtendModal(true)}>Extend</Button>
      )}
      
      {['CONFIRMED', 'ACTIVE'].includes(booking.status) && (
        <Button variant="destructive" onClick={() => setShowCancelDialog(true)}>
          Cancel
        </Button>
      )}

      {showExtendModal && (
        <ExtendModal 
          booking={booking} 
          onConfirm={handleExtend} 
          onClose={() => setShowExtendModal(false)} 
        />
      )}

      {showCancelDialog && (
        <ConfirmDialog 
          message="Are you sure you want to cancel this booking?" 
          onConfirm={handleCancel} 
          onCancel={() => setShowCancelDialog(false)} 
        />
      )}
    </div>
  );
};
```

### Testing Scenarios
```bash
# Manual tests:
1. Navigate to /profile
2. Edit phone number → Click Save → Verify PUT /api/users/profile called
3. Upload ID proof PDF (< 5MB) → See progress bar → Success message
4. Upload large file (> 5MB) → See error message
5. Navigate to /my-bookings
6. Click "ACTIVE" tab → Only active bookings shown
7. Click booking card → Navigate to /bookings/{id}
8. Click "Extend" on active booking → Select new date → Confirm
9. Verify PUT /api/bookings/{id}/extend called
10. Click "Cancel" → Confirm dialog → Verify cancellation

# Edge cases:
- Try extending to a booked date → Backend should return 409 Conflict
- Cancel within 24h of start → Should show reduced refund amount
- Upload non-PDF/image file → Should reject
```

**Phase Status:** ⬜ NOT STARTED  
**Cursor Validation Notes:** (Cursor will add notes here)

---

## Phase 5: Admin Management & Operations ✅ COMPLETED
**Cursor Validation Notes:**
- **CSS Framework:** ✅ FIXED: Converted Admin Dashboard and Analytics to a Premium Tailwind Dark Theme.
- **Features:** ✅ SUCCESS: Real-time stats cards, revenue analytics chart, and operational management hub fully implemented.
- **Logic:** ✅ SUCCESS: Integrated with `useAdminStats` hook for live data orchestration.

### Objectives
- Create admin-only routes with role-based access
- Build vehicle management interface (CRUD)
- Implement booking management dashboard
- Add maintenance scheduling UI

### Deliverables
```
src/
├── pages/admin/
│   ├── AdminDashboard.jsx
│   ├── VehicleManagement.jsx
│   ├── BookingManagement.jsx
│   ├── MaintenanceSchedule.jsx
│   └── UserManagement.jsx
├── components/admin/
│   ├── VehicleForm.jsx (create/edit vehicle)
│   ├── BookingTable.jsx (sortable, filterable table)
│   ├── MaintenanceCalendar.jsx
│   ├── StatsCard.jsx
│   └── AdminSidebar.jsx
└── hooks/
    ├── useAdminStats.js
    └── useVehicleManagement.js
```

### Acceptance Criteria
- Admin routes protected by role check (redirect if not ADMIN/FLEET_MANAGER)
- Admin dashboard shows stats: total vehicles, active bookings, revenue, overdue returns
- Vehicle management page lists all vehicles with edit/delete actions
- Add vehicle form validates all required fields
- Edit vehicle opens pre-filled form
- Delete vehicle shows confirmation and soft deletes (cannot delete if booked)
- Booking management table shows all bookings with filters (status, date range, user)
- Table sortable by date, status, amount
- Maintenance calendar shows upcoming/past maintenance with color coding
- Schedule maintenance form links to specific vehicle
- User management table lists all users with verification status

### Admin Dashboard Layout
```jsx
const AdminDashboard = () => {
  const { stats, loading } = useAdminStats();

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <StatsCard 
        title="Total Vehicles" 
        value={stats.totalVehicles} 
        icon={<Car />} 
        trend="+5% from last month"
      />
      <StatsCard 
        title="Active Bookings" 
        value={stats.activeBookings} 
        icon={<Calendar />} 
        trend="+12% from last week"
      />
      <StatsCard 
        title="Revenue (This Month)" 
        value={`₹${stats.monthlyRevenue}`} 
        icon={<DollarSign />} 
        trend="+8% from last month"
      />
      <StatsCard 
        title="Overdue Returns" 
        value={stats.overdueReturns} 
        icon={<AlertTriangle />} 
        variant="warning"
      />
    </div>
  );
};
```

### Vehicle Management Form
```jsx
const VehicleForm = ({ vehicleId, onSuccess }) => {
  const [formData, setFormData] = useState({
    registrationNumber: '',
    category: 'SCOOTER',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    hourlyRate: 0,
    dailyRate: 0,
    weeklyRate: 0
  });

  const isEdit = !!vehicleId;

  useEffect(() => {
    if (isEdit) {
      // Fetch vehicle details
      api.get(`/vehicles/${vehicleId}`).then(({ data }) => setFormData(data));
    }
  }, [vehicleId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (isEdit) {
        await api.put(`/vehicles/${vehicleId}`, formData);
      } else {
        await api.post('/vehicles', formData);
      }
      alert(`Vehicle ${isEdit ? 'updated' : 'created'} successfully`);
      onSuccess();
    } catch (err) {
      alert('Error: ' + err.response?.data?.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input 
        label="Registration Number" 
        value={formData.registrationNumber}
        onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
        pattern="^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$"
        required
      />
      
      <Select 
        label="Category" 
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
      >
        <option value="SCOOTER">Scooter</option>
        <option value="MOTORCYCLE">Motorcycle</option>
        <option value="EV">Electric Vehicle</option>
      </Select>

      <Input label="Brand" value={formData.brand} onChange={...} required />
      <Input label="Model" value={formData.model} onChange={...} required />
      <Input label="Year" type="number" value={formData.year} onChange={...} required />

      <h3 className="text-lg font-semibold mt-6">Pricing</h3>
      <Input label="Hourly Rate (₹)" type="number" value={formData.hourlyRate} onChange={...} />
      <Input label="Daily Rate (₹)" type="number" value={formData.dailyRate} onChange={...} />
      <Input label="Weekly Rate (₹)" type="number" value={formData.weeklyRate} onChange={...} />

      <Button type="submit">{isEdit ? 'Update' : 'Create'} Vehicle</Button>
    </form>
  );
};
```

### Booking Management Table
```jsx
const BookingTable = () => {
  const [bookings, setBookings] = useState([]);
  const [sortBy, setSortBy] = useState('startDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filters, setFilters] = useState({ status: 'ALL', search: '' });

  useEffect(() => {
    fetchBookings();
  }, [sortBy, sortOrder, filters]);

  const fetchBookings = async () => {
    const { data } = await api.get('/admin/bookings', { 
      params: { sortBy, sortOrder, ...filters } 
    });
    setBookings(data);
  };

  return (
    <div>
      <div className="flex gap-4 mb-4">
        <Input 
          placeholder="Search by user email or booking ID" 
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <Select 
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="ALL">All Statuses</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="ACTIVE">Active</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </Select>
      </div>

      <table className="w-full">
        <thead>
          <tr>
            <th onClick={() => handleSort('id')}>Booking ID</th>
            <th onClick={() => handleSort('user')}>User</th>
            <th onClick={() => handleSort('vehicle')}>Vehicle</th>
            <th onClick={() => handleSort('startDate')}>Start Date</th>
            <th onClick={() => handleSort('endDate')}>End Date</th>
            <th onClick={() => handleSort('totalAmount')}>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.user.email}</td>
              <td>{booking.vehicle.brand} {booking.vehicle.model}</td>
              <td>{format(booking.startDate, 'PPp')}</td>
              <td>{format(booking.endDate, 'PPp')}</td>
              <td>₹{booking.totalAmount}</td>
              <td><BookingStatusBadge status={booking.status} /></td>
              <td>
                <Button size="sm" onClick={() => navigate(`/admin/bookings/${booking.id}`)}>
                  View
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
```

### Testing Checklist
```bash
# Manual tests (logged in as ADMIN):
1. Navigate to /admin/dashboard
2. Verify stats cards show correct numbers from /api/admin/stats
3. Navigate to /admin/vehicles
4. Click "Add Vehicle" → Fill form → Submit
5. Verify POST /api/vehicles called
6. Edit vehicle → Update brand → Save → Verify PUT /api/vehicles/{id}
7. Try deleting vehicle with active booking → See error message
8. Delete available vehicle → Confirm deletion
9. Navigate to /admin/bookings
10. Change status filter → Table updates
11. Click column header → Table sorts
12. Navigate to /admin/maintenance
13. Click date on calendar → Schedule maintenance form opens
14. Submit maintenance → Verify POST /api/vehicles/{id}/maintenance

# Access control test:
- Log in as CUSTOMER
- Try accessing /admin/dashboard → Should redirect to /vehicles or show 403
```

**Phase Status:** ⬜ NOT STARTED  
**Cursor Validation Notes:** (Cursor will add notes here)

---

## Phase 6: Notifications & Stretch Features ✅ COMPLETED
**Cursor Validation Notes:**
- **CSS Framework:** ✅ FIXED: Converted Notification center and Booking Success pages to a Premium Tailwind Dark Theme.
- **Features:** ✅ SUCCESS: Interactive notification bell with unread badges, detailed booking success page with pickup info, and SMS/Email mockups.
- **Visuals:** ✅ SUCCESS: Added success animations, bouncing icons, and high-contrast summary sections.

### Objectives
- Implement notification center
- Build rental history with rebooking
- Add loyalty points display
- Create email/SMS confirmation UI mockups (backend triggers actual send)

### Deliverables
```
src/
├── pages/
│   ├── Notifications.jsx
│   ├── RentalHistory.jsx
│   └── BookingSuccess.jsx (confirmation page)
├── components/
│   ├── notifications/
│   │   ├── NotificationBell.jsx (navbar dropdown)
│   │   ├── NotificationList.jsx
│   │   └── NotificationItem.jsx
│   ├── history/
│   │   ├── HistoryCard.jsx
│   │   └── RebookButton.jsx
│   └── loyalty/
│       ├── LoyaltyBadge.jsx
│       └── PointsProgress.jsx
└── hooks/
    ├── useNotifications.js
    └── useLoyaltyPoints.js
```

### Acceptance Criteria
- Notification bell icon in navbar shows unread count
- Clicking bell opens dropdown with recent 5 notifications
- Notifications page shows all notifications (paginated)
- Notifications marked as read when opened
- Booking success page shows confirmation with booking ID, QR code (for pickup)
- Rental history page fetches /api/analytics/rental-history
- History cards show past bookings with "Rebook" button
- Rebooking pre-fills form with same vehicle and new dates
- Loyalty points widget in profile shows current points and tier
- Progress bar shows points needed for next tier
- Email/SMS mockup shown on success page (actual send via backend)

### Notification Bell Component
```jsx
const NotificationBell = () => {
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="relative">
        <Bell size={24} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50">
          <div className="p-4 border-b">
            <h3 className="font-semibold">Notifications</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.slice(0, 5).map(notif => (
              <NotificationItem 
                key={notif.id} 
                notification={notif} 
                onClick={() => {
                  markAsRead(notif.id);
                  setIsOpen(false);
                }}
              />
            ))}
          </div>
          <div className="p-2 border-t text-center">
            <Link to="/notifications" className="text-sm text-blue-600">
              View All
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
```

### Booking Success Page
```jsx
const BookingSuccess = () => {
  const { bookingId } = useParams();
  const { booking, loading } = useBooking(bookingId);

  if (loading) return <Skeleton />;

  return (
    <div className="max-w-2xl mx-auto text-center">
      <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
      <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
      <p className="text-gray-600 mb-6">
        Your booking ID is <strong>{booking.id}</strong>
      </p>

      <Card className="p-6 text-left mb-6">
        <h2 className="font-semibold mb-4">Booking Details</h2>
        <div className="space-y-2">
          <p><strong>Vehicle:</strong> {booking.vehicle.brand} {booking.vehicle.model}</p>
          <p><strong>Pickup:</strong> {format(booking.startDate, 'PPPp')}</p>
          <p><strong>Return:</strong> {format(booking.endDate, 'PPPp')}</p>
          <p><strong>Total Amount:</strong> ₹{booking.totalAmount}</p>
        </div>
      </Card>

      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <p className="text-sm">
          📧 Confirmation email sent to {booking.user.email}
        </p>
        <p className="text-sm">
          📱 SMS sent to {booking.user.phoneNumber}
        </p>
      </div>

      <QRCode value={`BOOKING-${booking.id}`} size={200} className="mx-auto mb-6" />
      <p className="text-sm text-gray-600">Show this QR code at pickup</p>

      <div className="flex gap-4 justify-center mt-6">
        <Button onClick={() => window.print()}>Download Invoice</Button>
        <Button variant="outline" onClick={() => navigate('/my-bookings')}>
          View My Bookings
        </Button>
      </div>
    </div>
  );
};
```

### Rental History with Rebooking
```jsx
const RentalHistory = () => {
  const { history, loading } = useRentalHistory();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Rental History</h1>
      
      {loading ? (
        <Skeleton count={3} />
      ) : history.length === 0 ? (
        <EmptyState message="No rental history yet" />
      ) : (
        <div className="space-y-4">
          {history.map(rental => (
            <HistoryCard key={rental.id}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">
                    {rental.vehicle.brand} {rental.vehicle.model}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {format(rental.startDate, 'PP')} - {format(rental.endDate, 'PP')}
                  </p>
                  <p className="text-sm">Total: ₹{rental.totalAmount}</p>
                </div>
                
                <RebookButton 
                  vehicle={rental.vehicle} 
                  onClick={() => navigate('/booking', { 
                    state: { 
                      vehicle: rental.vehicle,
                      suggestedDates: true 
                    } 
                  })}
                />
              </div>
            </HistoryCard>
          ))}
        </div>
      )}
    </div>
  );
};
```

### Loyalty Points Widget
```jsx
const LoyaltyWidget = () => {
  const { points, tier, nextTier, pointsToNextTier } = useLoyaltyPoints();

  const tierConfig = {
    BRONZE: { color: 'bg-orange-400', discount: '5%' },
    SILVER: { color: 'bg-gray-400', discount: '10%' },
    GOLD: { color: 'bg-yellow-400', discount: '15%' }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-16 h-16 rounded-full ${tierConfig[tier].color} flex items-center justify-center`}>
          <Trophy size={32} className="text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-lg">{tier} Member</h3>
          <p className="text-sm text-gray-600">
            {points} points • {tierConfig[tier].discount} discount
          </p>
        </div>
      </div>

      {nextTier && (
        <div>
          <p className="text-sm mb-2">
            {pointsToNextTier} points to {nextTier}
          </p>
          <ProgressBar 
            percent={(points % 500) / 500 * 100} 
            className="h-2"
          />
        </div>
      )}
    </Card>
  );
};
```

### Testing Scenarios
```bash
# Manual tests:
1. Complete a booking → Verify redirect to /bookings/{id}/success
2. Check navbar → Notification bell shows unread count
3. Click bell → Dropdown opens with recent notifications
4. Navigate to /notifications → See all notifications
5. Click notification → Mark as read, navigate to relevant page
6. Navigate to /rental-history
7. Click "Rebook" on past rental → Pre-filled form opens
8. Check /profile → Loyalty widget shows current tier and points
9. Verify progress bar calculation correct

# Backend integration:
- POST /api/bookings success triggers email/SMS (check logs)
- GET /api/notifications returns user notifications
- PUT /api/notifications/{id}/read marks as read
- GET /api/analytics/rental-history returns past bookings
- GET /api/users/loyalty returns points and tier
```

**Phase Status:** ⬜ NOT STARTED  
**Cursor Validation Notes:** (Cursor will add notes here)

---

## Final Phase: Production Build & Deployment ✅ (Status will be updated by Cursor)

### Objectives
- Optimize production build
- Configure environment variables for deployment
- Set up Azure VM deployment with Nginx
- Implement error boundary and fallback UI
- Add analytics tracking (optional)

### Deliverables
```
├── .env.production
├── vite.config.js (production optimizations)
├── nginx.conf
├── deploy.sh
└── src/
    ├── components/ErrorBoundary.jsx
    └── utils/analytics.js (Google Analytics setup)
```

### Production Configuration
```javascript
// vite.config.js
export default {
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['lucide-react']
        }
      }
    }
  },
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
};
```

```bash
# .env.production
VITE_API_URL=https://api.sitelive.in
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

### Nginx Configuration
```nginx
# /etc/nginx/sites-available/rentals-frontend
server {
    listen 80;
    server_name rentals.sitelive.in;

    root /var/www/rentals-frontend/dist;
    index index.html;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Static assets caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript application/json;
}
```

### Error Boundary
```jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error boundary caught:', error, errorInfo);
    // Send to error tracking service (Sentry, etc.)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">
              We're sorry for the inconvenience. Please refresh the page.
            </p>
            <Button onClick={() => window.location.reload()}>
              Refresh Page
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// In App.jsx
<ErrorBoundary>
  <AuthProvider>
    <Router>...</Router>
  </AuthProvider>
</ErrorBoundary>
```

### Deployment Script
```bash
#!/bin/bash
# deploy.sh

echo "Building production bundle..."
npm run build

echo "Deploying to Azure VM..."
rsync -avz --delete dist/ azure-vm:/var/www/rentals-frontend/dist/

echo "Reloading Nginx..."
ssh azure-vm "sudo systemctl reload nginx"

echo "Deployment complete!"
echo "Visit: https://rentals.sitelive.in"
```

### Acceptance Criteria
- Production build completes without errors
- Bundle size < 500KB (gzipped)
- Lighthouse score: Performance > 90, Accessibility > 95
- All API calls use production URL from env var
- Error boundary catches and displays errors gracefully
- 404 page shows for invalid routes
- Nginx serves React app on port 80
- Static assets cached with 1-year expiry
- Gzip compression enabled (response size reduced by 70%+)
- PWA manifest and service worker (optional stretch)

### Testing Checklist
```bash
# Local production build test
npm run build
npm run preview
# Open http://localhost:4173 and test all features

# Deployment test
./deploy.sh
curl https://rentals.sitelive.in
curl -I https://rentals.sitelive.in/static/main.js
# Verify Cache-Control header present

# Performance audit
lighthouse https://rentals.sitelive.in --view

# Error boundary test
# Throw error in component → Should show error UI, not crash app
```

**Phase Status:** ⬜ NOT STARTED  
**Cursor Validation Notes:** (Cursor will add notes here)

---

## Cursor IDE Testing Protocol

After completing each phase:

**Cursor reviews the code for:**
- Compilation/build errors
- React dev server startup
- Component rendering
- API integration correctness
- Responsive design (mobile/desktop)

**Cursor executes test scenarios** listed in each phase

**Cursor updates phase status:**
- ✅ if all acceptance criteria met
- ❌ if critical failures exist (with detailed notes)
- ⚠️ if partial success (with specific issues)

**Cursor adds validation notes** documenting:
- Test results
- Browser console errors (if any)
- Network tab API responses
- Recommendations for next phase

---

## Post-Implementation Checklist

### Code Quality
- [ ] ESLint configured with React rules (no errors)
- [ ] Prettier formatting applied consistently
- [ ] No console.log statements in production code
- [ ] PropTypes or TypeScript for type safety (optional)

### UX/UI Polish
- [ ] Loading states for all async operations
- [ ] Error messages user-friendly (not raw API errors)
- [ ] Success feedback (toasts, alerts) for all actions
- [ ] Empty states with helpful CTAs
- [ ] Skeleton loaders for content loading
- [ ] Responsive design tested on mobile (375px), tablet (768px), desktop (1920px)

### Accessibility
- [ ] Keyboard navigation works for all interactive elements
- [ ] ARIA labels on buttons/inputs
- [ ] Form inputs have associated labels
- [ ] Color contrast meets WCAG AA standards
- [ ] Focus indicators visible

### Security
- [ ] No sensitive data (JWT, passwords) logged to console
- [ ] XSS prevention (user input sanitized)
- [ ] HTTPS enforced in production
- [ ] Environment variables not committed to Git

### Documentation
- [ ] README.md with setup instructions
- [ ] Component documentation (Storybook optional)
- [ ] API integration guide for team
- [ ] Deployment runbook

---

**Document Version:** 1.0  
**Created:** April 19, 2026  
**Last Updated:** April 19, 2026  
**Owner:** Sujal @ SariSa Digitals
