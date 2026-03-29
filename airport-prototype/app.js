// Mock flight database for prototype
const mockFlights = [
  {
    id: 1,
    airline: 'SkyAir Express',
    from: 'JFK',
    to: 'LHR',
    departure: '08:30',
    arrival: '21:00',
    duration: '7h 30m',
    price: 850,
    stops: 0,
  },
  {
    id: 2,
    airline: 'Atlantic Wings',
    from: 'JFK',
    to: 'LHR',
    departure: '10:15',
    arrival: '23:15',
    duration: '8h 0m',
    price: 720,
    stops: 1,
  },
  {
    id: 3,
    airline: 'Premium Jet',
    from: 'JFK',
    to: 'LHR',
    departure: '14:45',
    arrival: '04:30 +1',
    duration: '8h 45m',
    price: 950,
    stops: 0,
  },
  {
    id: 4,
    airline: 'Budget Carriers',
    from: 'PAR',
    to: 'CDG',
    departure: '07:00',
    arrival: '08:45',
    duration: '1h 45m',
    price: 120,
    stops: 0,
  },
  {
    id: 5,
    airline: 'SkyAir Express',
    from: 'PAR',
    to: 'CDG',
    departure: '18:30',
    arrival: '20:15',
    duration: '1h 45m',
    price: 180,
    stops: 0,
  },
  {
    id: 6,
    airline: 'Orient Express',
    from: 'NRT',
    to: 'HND',
    departure: '09:00',
    arrival: '11:30',
    duration: '2h 30m',
    price: 200,
    stops: 0,
  },
];

/**
 * Initialize event listeners and form handlers.
 */
function init() {
  const flightSearchForm = document.getElementById('flight-search-form');
  const contactForm = document.getElementById('contact-form');

  if (flightSearchForm) {
    flightSearchForm.addEventListener('submit', handleFlightSearch);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  createBookingButtons();
}

/**
 * Handle flight search form submission.
 */
function handleFlightSearch(event) {
  event.preventDefault();

  const from = document.getElementById('from').value.toUpperCase().trim();
  const to = document.getElementById('to').value.toUpperCase().trim();
  const departDate = document.getElementById('depart').value;
  const passengers = document.getElementById('passengers').value;

  // Validation
  if (!from || !to || !departDate) {
    showFlightStatus('⚠️ Please fill in all required fields.', 'error');
    return;
  }

  if (from === to) {
    showFlightStatus('⚠️ Origin and destination cannot be the same.', 'error');
    return;
  }

  // Simulate search delay
  showFlightStatus('🔍 Searching flights...', 'loading');

  setTimeout(() => {
    const results = searchFlights(from, to);
    displayFlights(results, passengers);
  }, 800);
}

/**
 * Search flights in mock database.
 */
function searchFlights(from, to) {
  return mockFlights.filter((f) => f.from === from && f.to === to);
}

/**
 * Display flight search results.
 */
function displayFlights(flights, passengers) {
  const container = document.getElementById('search-results');

  if (flights.length === 0) {
    showFlightStatus('No flights found for your route. Try another destination.', 'info');
    container.innerHTML = '';
    return;
  }

  let html = `
    <div class="flights-info">
      <strong>✈️ Found ${flights.length} flight(s) for ${passengers} passenger(s)</strong>
    </div>
    <div class="flights-list">
  `;

  flights.forEach((flight) => {
    const totalPrice = flight.price * passengers;
    html += `
      <div class="flight-card">
        <div class="flight-header">
          <span class="airline"><strong>${flight.airline}</strong></span>
          <span class="price"><strong>$${totalPrice}</strong></span>
        </div>
        <div class="flight-details">
          <div class="flight-route">
            <span>${flight.from}</span>
            <span class="arrow">→</span>
            <span>${flight.to}</span>
          </div>
          <div class="flight-times">
            <span>${flight.departure}</span>
            <span class="duration">${flight.duration}</span>
            <span>${flight.arrival}</span>
          </div>
          <div class="flight-meta">
            <span class="stops">${flight.stops === 0 ? 'Direct' : flight.stops + ' stop(s)'}</span>
          </div>
        </div>
        <button class="btn-book" data-flight-id="${flight.id}" data-price="${totalPrice}">
          Book Now
        </button>
      </div>
    `;
  });

  html += '</div>';
  container.innerHTML = html;
  createBookingButtons();
}

/**
 * Attach event listeners to booking buttons.
 */
function createBookingButtons() {
  const bookButtons = document.querySelectorAll('.btn-book');
  bookButtons.forEach((button) => {
    button.addEventListener('click', handleBooking);
  });
}

/**
 * Handle booking button click (prototype action).
 */
function handleBooking(event) {
  const button = event.target;
  const flightId = button.dataset.flightId;
  const price = button.dataset.price;

  // Simulate booking
  const originalText = button.textContent;
  button.textContent = '✓ Booked!';
  button.disabled = true;

  setTimeout(() => {
    alert(`Booking confirmed! Flight ID: ${flightId}, Total: $${price}.\n\nThis is a prototype. In production, this would redirect to payment.`);
  }, 200);
}

/**
 * Show status message for flights.
 */
function showFlightStatus(message, type) {
  const container = document.getElementById('search-results');
  container.innerHTML = `<div class="status-${type}">${message}</div>`;
}

/**
 * Handle contact form submission.
 */
function handleContactSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();

  // Simple validation
  if (!name || !email || !message) {
    showContactStatus('Please fill in all fields.', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    showContactStatus('Please enter a valid email.', 'error');
    return;
  }

  // Simulate submission
  showContactStatus('📧 Sending message...', 'loading');

  setTimeout(() => {
    console.log('Contact form data:', { name, email, message });
    showContactStatus('✓ Message sent! We will contact you soon.', 'success');

    // Reset form
    document.getElementById('contact-form').reset();
  }, 600);
}

/**
 * Validate email format.
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Show status message for contact form.
 */
function showContactStatus(message, type) {
  const statusDiv = document.getElementById('contact-status');
  statusDiv.textContent = message;
  statusDiv.className = `status status-${type}`;
}

// Add CSS for flight results dynamically
const flightStyles = `
  .flights-info {
    padding: 0.8rem;
    background: #dbeafe;
    border-left: 4px solid var(--primary);
    margin-bottom: 1rem;
    border-radius: 4px;
  }

  .flights-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .flight-card {
    background: #f8fafc;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .flight-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-bottom: 0.8rem;
  }

  .airline { font-size: 0.95rem; }
  .price { color: var(--success); font-size: 1.2rem; }

  .flight-details {
    flex: 1;
  }

  .flight-route {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.4rem;
    font-weight: 600;
  }

  .arrow {
    color: var(--primary);
    margin: 0 0.5rem;
  }

  .flight-times {
    display: flex;
    justify-content: space-between;
    font-size: 0.9rem;
    color: var(--muted);
    margin-bottom: 0.4rem;
  }

  .duration {
    font-weight: 600;
    color: var(--text);
  }

  .flight-meta {
    font-size: 0.85rem;
    color: var(--muted);
  }

  .stops {
    background: #f1f5f9;
    padding: 0.25rem 0.6rem;
    border-radius: 4px;
  }

  .btn-book {
    background: var(--primary);
    color: white;
    border: none;
    border-radius: 6px;
    padding: 0.6rem 1rem;
    cursor: pointer;
    font-weight: 600;
    white-space: nowrap;
    margin-left: 1rem;
  }

  .btn-book:hover {
    background: var(--secondary);
  }

  .btn-book:disabled {
    background: var(--success);
    cursor: not-allowed;
  }

  .status-error {
    color: #dc2626;
    background: #fee2e2;
    border-left: 4px solid #dc2626;
    padding: 0.8rem;
    border-radius: 4px;
  }

  .status-info {
    color: var(--primary);
    background: #dbeafe;
    border-left: 4px solid var(--primary);
    padding: 0.8rem;
    border-radius: 4px;
  }

  .status-loading {
    color: var(--muted);
    background: #f1f5f9;
    border-left: 4px solid #64748b;
    padding: 0.8rem;
    border-radius: 4px;
    animation: pulse 1.5s infinite;
  }

  .status-success {
    color: var(--success);
    background: #dcfce7;
    border-left: 4px solid var(--success);
    padding: 0.8rem;
    border-radius: 4px;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }

  @media (max-width: 768px) {
    .flight-card {
      flex-direction: column;
      align-items: flex-start;
    }

    .btn-book {
      margin-left: 0;
      margin-top: 0.8rem;
      width: 100%;
    }
  }
`;

// Inject flight styles
const styleSheet = document.createElement('style');
styleSheet.textContent = flightStyles;
document.head.appendChild(styleSheet);

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', init);
