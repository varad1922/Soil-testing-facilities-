// Soil Testing Facilities Data
const punjabFacilities = [
  {
    name: "Soil Testing Lab - Ludhiana (Machhiwara)",
    location: "Machhiwara, Ludhiana District",
    districts: ["Ludhiana"],
    phone: "94175-20998",
    email: "baomachhiwara@gmail.com",
    type: "Block Agriculture Office",
  },
  {
    name: "Soil Testing Lab - Ludhiana (Samrala)",
    location: "Samrala, Ludhiana District",
    districts: ["Ludhiana"],
    phone: "75080-18705",
    email: "baosamrala@gmail.com",
    type: "Block Agriculture Office",
  },
  {
    name: "Soil Testing Lab - Ludhiana (Khanna)",
    location: "Khanna, Ludhiana District",
    districts: ["Ludhiana"],
    phone: "84370-00614",
    email: "baokhanna@gmail.com",
    type: "Block Agriculture Office",
  },
  {
    name: "Soil Testing Lab - Ludhiana (Jagraon)",
    location: "Jagraon, Ludhiana District",
    districts: ["Ludhiana"],
    phone: "98789-03224",
    email: "baojagraon@gmail.com",
    type: "Block Agriculture Office",
  },
  {
    name: "Chief Agriculture Office - Ludhiana",
    location: "Ludhiana District Headquarters",
    districts: ["Ludhiana"],
    phone: "0161-2552757",
    email: "caoludhiana2016@gmail.com",
    type: "District Headquarters",
  },
]

const maharashtraFacilities = [
  {
    name: "Soil Testing Laboratory - Pune",
    location: "Krishibhavan, Shivajinagar, Pune-411 005",
    districts: ["Pune"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Ahmednagar",
    location: "Market Yard, Ahmednagar",
    districts: ["Ahmednagar"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Solapur",
    location: "Near Dayanand College, Solapur-413 002",
    districts: ["Solapur"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Sangli",
    location: "34, Tamboli Building, Ambedkar Marg, Sangli-416 416",
    districts: ["Sangli", "Kolhapur"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "Regional Laboratory",
    specialServices: "Micronutrients testing available",
  },
  {
    name: "Soil Testing Laboratory - Satara",
    location: "Jeevan Hospital, Shaniwar Peth, Satara-415 002",
    districts: ["Satara"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Dhule",
    location: "Panat Bungalow, Badgujar Plot, Parola Road, Dhule-424 001",
    districts: ["Dhule", "Nashik"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "Regional Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Jalgaon",
    location: "Varsha Colony, Telephonenagar, Collector Bungalow Road, Jalgaon-425 001",
    districts: ["Jalgaon"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Latur",
    location: "Krishi Utpann Bazar Samiti, Latur-413 512",
    districts: ["Latur", "Osmanabad"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "Regional Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Parbhani",
    location: "Nava Mondha, Parbhani-431 401",
    districts: ["Parbhani"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Akola",
    location: "Pakhare Building, Chedia Plot, Akola-444 005",
    districts: ["Akola"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Amravati",
    location: "Mangilal Plot, Patki Banglow, Amravati-444 602",
    districts: ["Amravati"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Nagpur",
    location: "Agriculture College Area, Nagpur-444 001",
    districts: ["Nagpur"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Aurangabad",
    location: "Usmanpura, Aurangabad",
    districts: ["Aurangabad", "Jalna", "Beed"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "Regional Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Raigad",
    location: "Roha, Dist: Raigad",
    districts: ["Raigad"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Dapoli",
    location: "A.G. Highschool Hostel, Dapoli-415 712",
    districts: ["Ratnagiri", "Sindhudurg"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "Regional Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Gadchiroli",
    location: "Faridabai Alibhai Pirani Building, Gadchiroli",
    districts: ["Gadchiroli", "Bhandara", "Chandrapur"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "Regional Laboratory",
  },
  {
    name: "Soil Testing Laboratory - Thane",
    location: "Thane District",
    districts: ["Thane"],
    phone: "Contact local agriculture office",
    email: "Contact local agriculture office",
    type: "District Laboratory",
  },
]

// Function to create facility card HTML
function createFacilityCard(facility) {
  const districtsText = facility.districts.join(", ")
  const specialServices = facility.specialServices
    ? `<div class="detail-item"><i class="fas fa-star"></i><span>${facility.specialServices}</span></div>`
    : ""

  return `
        <div class="facility-card">
            <div class="facility-header">
                <div class="facility-icon">
                    <i class="fas fa-flask"></i>
                </div>
                <div class="facility-title">
                    <h3>${facility.name}</h3>
                    <div class="facility-districts">Serves: ${districtsText}</div>
                </div>
            </div>
            <div class="facility-details">
                <div class="detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${facility.location}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-building"></i>
                    <span>${facility.type}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-phone"></i>
                    <span>${facility.phone}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-envelope"></i>
                    <span>${facility.email}</span>
                </div>
                ${specialServices}
            </div>
            <div class="contact-links">
                <a href="tel:${facility.phone.replace(/[^0-9+]/g, "")}" class="contact-btn phone-btn">
                    <i class="fas fa-phone"></i> Call
                </a>
                <a href="mailto:${facility.email}" class="contact-btn email-btn">
                    <i class="fas fa-envelope"></i> Email
                </a>
            </div>
        </div>
    `
}

// Function to render facilities
function renderFacilities(facilities, containerId) {
  const container = document.getElementById(containerId)
  container.innerHTML = facilities.map((facility) => createFacilityCard(facility)).join("")
}

// Function to filter facilities based on search
function filterFacilities(facilities, searchTerm, containerId) {
  const filtered = facilities.filter(
    (facility) =>
      facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.districts.some((district) => district.toLowerCase().includes(searchTerm.toLowerCase())) ||
      facility.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )
  renderFacilities(filtered, containerId)
}

// Function to animate counter
function animateCounter(element, target) {
  let current = 0
  const increment = target / 50
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      current = target
      clearInterval(timer)
    }
    element.textContent = Math.floor(current)
  }, 30)
}

// Function to initialize the page
function initializePage() {
  // Render all facilities
  renderFacilities(punjabFacilities, "punjab-facilities")
  renderFacilities(maharashtraFacilities, "maharashtra-facilities")

  // Update counters
  animateCounter(document.getElementById("punjab-count"), punjabFacilities.length)
  animateCounter(document.getElementById("maharashtra-count"), maharashtraFacilities.length)

  // Add search functionality
  document.getElementById("punjab-search").addEventListener("input", (e) => {
    filterFacilities(punjabFacilities, e.target.value, "punjab-facilities")
  })

  document.getElementById("maharashtra-search").addEventListener("input", (e) => {
    filterFacilities(maharashtraFacilities, e.target.value, "maharashtra-facilities")
  })

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
}

// Initialize page when DOM is loaded
document.addEventListener("DOMContentLoaded", initializePage)

// Add scroll effect to header
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.background = "linear-gradient(135deg, #2d5016 0%, #3d6b1f 100%)"
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)"
  } else {
    header.style.background = "linear-gradient(135deg, #2d5016 0%, #3d6b1f 100%)"
    header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)"
  }
})

// Add intersection observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe facility cards for animation
setTimeout(() => {
  document.querySelectorAll(".facility-card").forEach((card) => {
    card.style.opacity = "0"
    card.style.transform = "translateY(20px)"
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(card)
  })
}, 100)
