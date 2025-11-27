export const GOOGLE_MAPS_API_KEY = 'AIzaSyAxMgnXoxrM55S8YvY-1FEf6FvI_rVPtRA';

export const SERVICE_CATEGORIES = [
  {
    id: 'ride',
    name: 'Ride',
    icon: 'car',
    color: '#5E35B1',
    description: 'Get a ride to anywhere',
    gradient: ['#5E35B1', '#7E57C2'],
  },
  {
    id: 'home_service',
    name: 'Home Services',
    icon: 'hammer-wrench',
    color: '#00ACC1',
    description: 'Plumber, Painter, Electrician & more',
    gradient: ['#00ACC1', '#26C6DA'],
    subcategories: ['Painter', 'Plumber', 'Electrician', 'Carpenter', 'Cleaner', 'AC Repair'],
  },
  {
    id: 'errands',
    name: 'Errands',
    icon: 'shopping',
    color: '#FB8C00',
    description: 'Get tasks done remotely',
    gradient: ['#FB8C00', '#FFA726'],
    subcategories: ['Grocery Shopping', 'Medicine Delivery', 'Document Pickup', 'Bill Payment'],
  },
  {
    id: 'food',
    name: 'Local Food',
    icon: 'food',
    color: '#E53935',
    description: 'Homemade & local food nearby',
    gradient: ['#E53935', '#EF5350'],
  },
  {
    id: 'professional',
    name: 'Professional',
    icon: 'briefcase',
    color: '#43A047',
    description: 'Find skilled professionals',
    gradient: ['#43A047', '#66BB6A'],
    subcategories: ['Tutor', 'Photographer', 'Designer', 'Writer', 'Consultant'],
  },
];

export const RADIUS_OPTIONS = [
  { label: '1 km', value: 1000 },
  { label: '2 km', value: 2000 },
  { label: '5 km', value: 5000 },
  { label: '10 km', value: 10000 },
  { label: '20 km', value: 20000 },
  { label: '50 km', value: 50000 },
];

// Helper function to generate random location within Delhi NCR bounds
const generateLocation = (baseLatitude, baseLongitude, radiusKm = 5) => {
  const radiusInDegrees = radiusKm / 111; // roughly 111 km per degree
  const u = Math.random();
  const v = Math.random();
  const w = radiusInDegrees * Math.sqrt(u);
  const t = 2 * Math.PI * v;
  const x = w * Math.cos(t);
  const y = w * Math.sin(t);
  
  return {
    latitude: baseLatitude + x,
    longitude: baseLongitude + y,
  };
};

// First names for variety
const firstNames = [
  'Rajesh', 'Amit', 'Priya', 'Sunita', 'Vikram', 'Ramesh', 'Sanjay', 'Deepak', 'Ravi', 'Anil',
  'Suresh', 'Vijay', 'Ajay', 'Rakesh', 'Manoj', 'Sandeep', 'Ashok', 'Pankaj', 'Rahul', 'Rohit',
  'Neha', 'Pooja', 'Anjali', 'Kavita', 'Sneha', 'Divya', 'Isha', 'Ritu', 'Nisha', 'Geeta',
  'Kumar', 'Shyam', 'Mohan', 'Krishna', 'Ganesh', 'Dinesh', 'Mahesh', 'Yogesh', 'Ramesh', 'Sunil',
  'Kiran', 'Sapna', 'Meena', 'Seema', 'Reema', 'Komal', 'Payal', 'Simran', 'Aditi', 'Shruti'
];

const lastNames = [
  'Kumar', 'Sharma', 'Singh', 'Patel', 'Yadav', 'Gupta', 'Verma', 'Jain', 'Agarwal', 'Mehta',
  'Shah', 'Desai', 'Reddy', 'Nair', 'Pillai', 'Chopra', 'Malhotra', 'Kapoor', 'Khanna', 'Sethi',
  'Bansal', 'Mittal', 'Joshi', 'Saxena', 'Srivastava', 'Tripathi', 'Pandey', 'Tiwari', 'Mishra', 'Dubey'
];

// Generate 100+ providers across multiple major cities
const generateMockProviders = () => {
  const providers = [];
  const categories = [
    { id: 'ride', subcategories: null },
    { id: 'home_service', subcategories: ['Painter', 'Plumber', 'Electrician', 'Carpenter', 'Cleaner', 'AC Repair'] },
    { id: 'errands', subcategories: null },
    { id: 'food', subcategories: null },
    { id: 'professional', subcategories: ['Tutor', 'Photographer', 'Designer', 'Writer', 'Consultant'] },
  ];

  // Major cities in India with their coordinates
  const cities = [
    { name: 'Delhi', lat: 28.7041, lng: 77.1025 },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
    { name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
    { name: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
    { name: 'Chennai', lat: 13.0827, lng: 80.2707 },
    { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
    { name: 'Pune', lat: 18.5204, lng: 73.8567 },
    { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714 },
  ];

  const rideSkills = [['Car', 'Sedan'], ['Bike', 'Scooter'], ['Auto Rickshaw'], ['SUV', 'Car'], ['Bike', 'Scooty']];
  const errandSkills = [['Grocery Shopping', 'Medicine Delivery'], ['Document Pickup', 'Bill Payment'], ['Package Delivery'], ['Shopping Assistance']];
  const foodSkills = [['North Indian', 'Home Style'], ['South Indian', 'Dosa'], ['Chinese', 'Fast Food'], ['Snacks', 'Sweets'], ['Bakery Items']];
  const professionalSkills = [['Math', 'Science'], ['Portrait', 'Events'], ['UI/UX', 'Graphics'], ['Content Writing'], ['Business Consulting']];

  const homeBios = [
    'years of experience in',
    'Expert in',
    'Professional',
    'Specialized in',
    'Quality work guaranteed. Expert in'
  ];

  // Generate 240 providers (30 per city)
  for (let i = 0; i < 240; i++) {
    const category = categories[i % categories.length];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    const rating = (3.5 + Math.random() * 1.5).toFixed(1);
    const completedJobs = Math.floor(Math.random() * 500) + 10;
    const imgNumber = (i % 70) + 1;
    
    let subcategory = null;
    let skills = [];
    let priceRange = '';
    let bio = '';
    let menu = null;
    let portfolio = null;

    // Distribute providers across all cities
    const city = cities[i % cities.length];
    const location = generateLocation(city.lat, city.lng, 8);

    switch (category.id) {
      case 'ride':
        skills = rideSkills[i % rideSkills.length];
        priceRange = '₹' + (30 + Math.floor(Math.random() * 170)) + '-' + (200 + Math.floor(Math.random() * 300));
        bio = `${Math.floor(Math.random() * 10) + 1} years driving experience. Safe and reliable ${skills[0].toLowerCase()} service in ${city.name}.`;
        break;
      
      case 'home_service':
        subcategory = category.subcategories[i % category.subcategories.length];
        skills = [subcategory, 'Quick Service', 'Quality Work', 'Emergency Available'];
        priceRange = '₹' + (150 + Math.floor(Math.random() * 350)) + '-' + (500 + Math.floor(Math.random() * 500)) + '/hr';
        bio = `Professional ${subcategory.toLowerCase()} with ${Math.floor(Math.random() * 15) + 2} years experience. ${homeBios[i % homeBios.length]} ${subcategory.toLowerCase()} work.`;
        if (Math.random() > 0.5) {
          portfolio = [
            `https://picsum.photos/200/200?random=${i * 3}`,
            `https://picsum.photos/200/200?random=${i * 3 + 1}`
          ];
        }
        break;
      
      case 'errands':
        skills = errandSkills[i % errandSkills.length];
        priceRange = '₹' + (50 + Math.floor(Math.random() * 250));
        bio = `Reliable errand service. Available for ${skills.join(', ').toLowerCase()}. Quick and trustworthy.`;
        break;
      
      case 'food':
        skills = foodSkills[i % foodSkills.length];
        priceRange = '₹50-' + (100 + Math.floor(Math.random() * 150));
        bio = `Fresh homemade ${skills[0]} food. Hygienic and delicious meals prepared daily.`;
        menu = [
          `${skills[0]} Thali - ₹${60 + Math.floor(Math.random() * 40)}`,
          `Special Meal - ₹${80 + Math.floor(Math.random() * 50)}`,
          `Combo Pack - ₹${100 + Math.floor(Math.random() * 60)}`
        ];
        break;
      
      case 'professional':
        subcategory = category.subcategories[i % category.subcategories.length];
        skills = professionalSkills[i % professionalSkills.length];
        priceRange = '₹' + (300 + Math.floor(Math.random() * 700)) + '-' + (1000 + Math.floor(Math.random() * 2000)) + '/hr';
        bio = `Experienced ${subcategory.toLowerCase()} with proven track record. Specialized in ${skills[0].toLowerCase()}.`;
        break;
    }

    const provider = {
      id: String(i + 1),
      name,
      category: category.id,
      subcategory,
      rating: parseFloat(rating),
      completedJobs,
      phone: `+91 ${90000 + Math.floor(Math.random() * 10000)} ${10000 + Math.floor(Math.random() * 90000)}`,
      bio,
      skills,
      availability: Math.random() > 0.2 ? 'Available' : 'Busy',
      location,
      priceRange,
      verified: Math.random() > 0.3,
      languages: Math.random() > 0.5 ? ['Hindi', 'English'] : ['Hindi'],
      image: `https://i.pravatar.cc/150?img=${imgNumber}`,
      portfolio,
      menu,
    };

    providers.push(provider);
  }

  return providers;
};

export const MOCK_PROVIDERS = generateMockProviders();

// Function to generate providers near a specific location (for dynamic use)
export const generateProvidersNearLocation = (latitude, longitude, count = 50) => {
  const providers = [];
  const categories = [
    { id: 'ride', subcategories: null },
    { id: 'home_service', subcategories: ['Painter', 'Plumber', 'Electrician', 'Carpenter', 'Cleaner', 'AC Repair'] },
    { id: 'errands', subcategories: null },
    { id: 'food', subcategories: null },
    { id: 'professional', subcategories: ['Tutor', 'Photographer', 'Designer', 'Writer', 'Consultant'] },
  ];

  const rideSkills = [['Car', 'Sedan'], ['Bike', 'Scooter'], ['Auto Rickshaw'], ['SUV', 'Car'], ['Bike', 'Scooty']];
  const errandSkills = [['Grocery Shopping', 'Medicine Delivery'], ['Document Pickup', 'Bill Payment'], ['Package Delivery'], ['Shopping Assistance']];
  const foodSkills = [['North Indian', 'Home Style'], ['South Indian', 'Dosa'], ['Chinese', 'Fast Food'], ['Snacks', 'Sweets'], ['Bakery Items']];
  const professionalSkills = [['Math', 'Science'], ['Portrait', 'Events'], ['UI/UX', 'Graphics'], ['Content Writing'], ['Business Consulting']];

  const homeBios = [
    'years of experience in',
    'Expert in',
    'Professional',
    'Specialized in',
    'Quality work guaranteed. Expert in'
  ];

  for (let i = 0; i < count; i++) {
    const category = categories[i % categories.length];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${firstName} ${lastName}`;
    const rating = (3.5 + Math.random() * 1.5).toFixed(1);
    const completedJobs = Math.floor(Math.random() * 500) + 10;
    const imgNumber = (i % 70) + 1;
    
    let subcategory = null;
    let skills = [];
    let priceRange = '';
    let bio = '';
    let menu = null;
    let portfolio = null;

    // Generate location within 10km of the provided coordinates
    const location = generateLocation(latitude, longitude, 10);

    switch (category.id) {
      case 'ride':
        skills = rideSkills[i % rideSkills.length];
        priceRange = '₹' + (30 + Math.floor(Math.random() * 170)) + '-' + (200 + Math.floor(Math.random() * 300));
        bio = `${Math.floor(Math.random() * 10) + 1} years driving experience. Safe and reliable ${skills[0].toLowerCase()} service.`;
        break;
      
      case 'home_service':
        subcategory = category.subcategories[i % category.subcategories.length];
        skills = [subcategory, 'Quick Service', 'Quality Work', 'Emergency Available'];
        priceRange = '₹' + (150 + Math.floor(Math.random() * 350)) + '-' + (500 + Math.floor(Math.random() * 500)) + '/hr';
        bio = `Professional ${subcategory.toLowerCase()} with ${Math.floor(Math.random() * 15) + 2} years experience. ${homeBios[i % homeBios.length]} ${subcategory.toLowerCase()} work.`;
        if (Math.random() > 0.5) {
          portfolio = [
            `https://picsum.photos/200/200?random=${i * 3 + 1000}`,
            `https://picsum.photos/200/200?random=${i * 3 + 1001}`
          ];
        }
        break;
      
      case 'errands':
        skills = errandSkills[i % errandSkills.length];
        priceRange = '₹' + (50 + Math.floor(Math.random() * 250));
        bio = `Reliable errand service. Available for ${skills.join(', ').toLowerCase()}. Quick and trustworthy.`;
        break;
      
      case 'food':
        skills = foodSkills[i % foodSkills.length];
        priceRange = '₹50-' + (100 + Math.floor(Math.random() * 150));
        bio = `Fresh homemade ${skills[0]} food. Hygienic and delicious meals prepared daily.`;
        menu = [
          `${skills[0]} Thali - ₹${60 + Math.floor(Math.random() * 40)}`,
          `Special Meal - ₹${80 + Math.floor(Math.random() * 50)}`,
          `Combo Pack - ₹${100 + Math.floor(Math.random() * 60)}`
        ];
        break;
      
      case 'professional':
        subcategory = category.subcategories[i % category.subcategories.length];
        skills = professionalSkills[i % professionalSkills.length];
        priceRange = '₹' + (300 + Math.floor(Math.random() * 700)) + '-' + (1000 + Math.floor(Math.random() * 2000)) + '/hr';
        bio = `Experienced ${subcategory.toLowerCase()} with proven track record. Specialized in ${skills[0].toLowerCase()}.`;
        break;
    }

    const provider = {
      id: `local-${i + 1}`,
      name,
      category: category.id,
      subcategory,
      rating: parseFloat(rating),
      completedJobs,
      phone: `+91 ${90000 + Math.floor(Math.random() * 10000)} ${10000 + Math.floor(Math.random() * 90000)}`,
      bio,
      skills,
      availability: Math.random() > 0.2 ? 'Available' : 'Busy',
      location,
      priceRange,
      verified: Math.random() > 0.3,
      languages: Math.random() > 0.5 ? ['Hindi', 'English'] : ['Hindi'],
      image: `https://i.pravatar.cc/150?img=${imgNumber}`,
      portfolio,
      menu,
    };

    providers.push(provider);
  }

  return providers;
};

