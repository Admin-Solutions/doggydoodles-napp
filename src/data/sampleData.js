// Tier definitions
export const tiers = {
  sketch: {
    name: 'Sketch',
    price: 49,
    color: '#94a3b8',
    icon: '✏️',
    features: [
      'Digital portrait scan',
      'Basic pet profile',
      'Certificate of authenticity',
      '5 photos max',
      '3 memories max'
    ]
  },
  portrait: {
    name: 'Portrait',
    price: 149,
    color: '#60a5fa',
    icon: '🎨',
    popular: true,
    features: [
      'Everything in Sketch',
      'Timelapse video',
      'Full profile & favorites',
      '25 photos',
      '10 memories',
      'Personality traits'
    ]
  },
  masterpiece: {
    name: 'Masterpiece',
    price: 299,
    color: '#f59e0b',
    icon: '👑',
    features: [
      'Everything in Portrait',
      'Medical records vault',
      'Unlimited photos & memories',
      'Family sharing (3 people)',
      'Physical QR card',
      'Priority artist booking',
      'Rainbow Bridge mode'
    ]
  }
}

export const tierOrder = ['sketch', 'portrait', 'masterpiece']

// Sample pet data - replace with real data
export const samplePetData = {
  name: "Biscuit",
  breed: "Goldendoodle",
  birthday: "March 15, 2021",
  age: "3 yrs",
  weight: "45 lbs",
  color: "Apricot",
  sex: "Male",
  personality: ["Playful", "Cuddly", "Mischievous"],
  bio: "I love belly rubs, stealing socks, and convincing everyone I haven't been fed yet. My favorite spot is the sunny patch by the window.",
  family: ["Sarah", "Mike", "Emma"],
  favorites: {
    toy: "Mr. Squeaky",
    treat: "Peanut butter",
    activity: "9pm zoomies",
    spot: "The forbidden couch"
  },
  tokenId: "#DD-2024-0842",
  mintDate: "Dec 2024",
  artist: "DoggyDoodles"
}

export const sampleMedicalRecords = [
  { date: "Nov 15, 2024", type: "Checkup", notes: "Annual exam - healthy!", vet: "Dr. Wilson", icon: "🩺" },
  { date: "Aug 20, 2024", type: "Vaccine", notes: "Bordetella booster", vet: "Dr. Wilson", icon: "💉" },
  { date: "Mar 10, 2024", type: "Dental", notes: "Teeth cleaning", vet: "Dr. Patel", icon: "🦷" },
  { date: "Nov 12, 2023", type: "Checkup", notes: "Annual exam - perfect", vet: "Dr. Wilson", icon: "🩺" },
]

export const sampleVaccinations = [
  { name: "Rabies", date: "2024-03-15", expires: "2027-03-15", status: "current" },
  { name: "DHPP", date: "2024-03-15", expires: "2025-03-15", status: "current" },
  { name: "Bordetella", date: "2024-08-20", expires: "2025-08-20", status: "current" },
  { name: "Lyme", date: "2024-03-15", expires: "2025-03-15", status: "current" },
]

export const samplePhotos = [
  { id: 1, caption: "First day home", date: "May 2021", src: null },
  { id: 2, caption: "Beach day", date: "Jul 2022", src: null },
  { id: 3, caption: "Snow pup", date: "Dec 2023", src: null },
  { id: 4, caption: "Birthday boy", date: "Mar 2024", src: null },
  { id: 5, caption: "Couch thief", date: "Aug 2024", src: null },
  { id: 6, caption: "Best friends", date: "Oct 2024", src: null },
]

export const sampleMemories = [
  { date: "May 10, 2021", title: "Adoption Day", description: "Brought our fluffy potato home. He slept the whole car ride.", emoji: "🏠" },
  { date: "Jun 2021", title: "First Trick", description: "Learned to sit! Took approximately 847 treats.", emoji: "🎓" },
  { date: "Aug 2021", title: "Puppy Graduation", description: "Graduated from obedience school. Barely.", emoji: "🎉" },
  { date: "Jul 2022", title: "Beach Adventure", description: "Discovered he LOVES water. And eating sand.", emoji: "🏖️" },
  { date: "Dec 2023", title: "First Snow", description: "Full zoomies in the backyard. Pure joy.", emoji: "❄️" },
]

export const sampleEmergencyInfo = [
  { label: 'Microchip', value: '985112000567432', icon: '📍' },
  { label: 'Vet', value: 'Happy Paws Hospital', icon: '🏥' },
  { label: 'Emergency', value: '(555) 123-4567', icon: '📞' },
  { label: 'Allergies', value: 'None known', icon: '⚠️' },
]
