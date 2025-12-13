import type { District, LearningResource, Service } from "@shared/schema";

export const districts: District[] = [
  {
    id: "anantapur",
    name: "Anantapur",
    nameTelugu: "అనంతపురం",
    tagline: "Land of Lepakshi & Heritage",
    taglineTelugu: "లేపాక్షి మరియు వారసత్వ భూమి",
    description: "Anantapur is known for its rich heritage, ancient temples, and historical forts. The district is home to the magnificent Lepakshi Temple with its iconic hanging pillar and stunning murals. The arid landscape is dotted with archaeological wonders and tales of the Vijayanagara Empire.",
    descriptionTelugu: "అనంతపురం దాని గొప్ప వారసత్వం, పురాతన దేవాలయాలు మరియు చారిత్రక కోటలకు ప్రసిద్ధి చెందింది.",
    attractions: [
      { name: "Lepakshi Temple", nameTelugu: "లేపాక్షి దేవాలయం", description: "16th century Vijayanagara temple famous for its hanging pillar and Veerabhadra murals", category: "temples" },
      { name: "Gooty Fort", nameTelugu: "గూటి కోట", description: "Historic hilltop fort offering panoramic views of the surrounding landscape", category: "heritage" },
      { name: "Penukonda Fort", nameTelugu: "పెనుకొండ కోట", description: "Ancient capital of Vijayanagara Empire with impressive fortifications", category: "heritage" },
      { name: "Thimmamma Marrimanu", nameTelugu: "తిమ్మమ్మ మర్రిమాను", description: "World's largest banyan tree spread over 5 acres, a natural wonder", category: "nature" },
      { name: "Puttaparthi", nameTelugu: "పుట్టపర్తి", description: "Spiritual center and birthplace of Sri Sathya Sai Baba", category: "temples" }
    ]
  },
  {
    id: "kurnool",
    name: "Kurnool",
    nameTelugu: "కర్నూలు",
    tagline: "Gateway to Sacred Shrines",
    taglineTelugu: "పవిత్ర క్షేత్రాలకు ద్వారం",
    description: "Kurnool, the former capital of Andhra Pradesh, is blessed with sacred pilgrimage sites and natural wonders. From the ancient Srisailam temple to the mysterious Belum Caves, the district offers a perfect blend of spirituality and adventure.",
    descriptionTelugu: "కర్నూలు, ఆంధ్రప్రదేశ్ మాజీ రాజధాని, పవిత్ర తీర్థయాత్ర స్థలాలు మరియు ప్రకృతి అద్భుతాలతో అనుగ్రహించబడింది.",
    attractions: [
      { name: "Srisailam Temple", nameTelugu: "శ్రీశైలం దేవాలయం", description: "One of the twelve Jyotirlingas, nestled in the Nallamala forest", category: "temples" },
      { name: "Belum Caves", nameTelugu: "బేలం గుహలు", description: "Second longest caves in India with stunning stalactite formations", category: "adventure" },
      { name: "Yaganti Temple", nameTelugu: "యాగంటి దేవాలయం", description: "Ancient cave temple with a naturally growing Nandi idol", category: "temples" },
      { name: "Mantralayam", nameTelugu: "మంత్రాలయం", description: "Sacred pilgrimage site of Sri Raghavendra Swamy", category: "temples" },
      { name: "Orvakal Rock Garden", nameTelugu: "ఓర్వకల్ రాక్ గార్డెన్", description: "Unique rock formations creating a natural sculpture garden", category: "nature" },
      { name: "Ahobilam", nameTelugu: "అహోబిలం", description: "Sacred Narasimha temples in the scenic Nallamala hills", category: "temples" }
    ]
  },
  {
    id: "kadapa",
    name: "Kadapa",
    nameTelugu: "కడప",
    tagline: "Canyon Country & Cultural Heart",
    taglineTelugu: "లోయల దేశం & సాంస్కృతిక హృదయం",
    description: "Kadapa is home to the spectacular Gandikota, often called the Grand Canyon of India. The district beautifully blends Hindu and Islamic heritage, with ancient temples sitting alongside historic dargahs, reflecting centuries of cultural harmony.",
    descriptionTelugu: "కడప అద్భుతమైన గండికోటకు నిలయం, తరచుగా భారతదేశపు గ్రాండ్ కాన్యన్ అని పిలుస్తారు.",
    attractions: [
      { name: "Gandikota Fort", nameTelugu: "గండికోట కోట", description: "The Grand Canyon of India with stunning gorge views of Pennar River", category: "heritage" },
      { name: "Vontimitta Temple", nameTelugu: "వొంటిమిట్ట దేవాలయం", description: "Ancient Rama temple with intricate Vijayanagara architecture", category: "temples" },
      { name: "Ameen Peer Dargah", nameTelugu: "అమీన్ పీర్ దర్గా", description: "Historic Sufi shrine visited by people of all faiths", category: "heritage" },
      { name: "Mylavaram Dam", nameTelugu: "మైలవరం డ్యామ్", description: "Scenic reservoir perfect for peaceful nature retreats", category: "nature" },
      { name: "Brahmamgari Matham", nameTelugu: "బ్రహ్మంగారి మఠం", description: "Sacred site associated with the saint poet Vemana", category: "temples" },
      { name: "Sidhout Fort", nameTelugu: "సిద్దౌట్ కోట", description: "Historic fort with panoramic views of the surrounding hills", category: "heritage" }
    ]
  },
  {
    id: "chittoor",
    name: "Chittoor",
    nameTelugu: "చిత్తూరు",
    tagline: "Abode of Lord Venkateswara",
    taglineTelugu: "వేంకటేశ్వర స్వామి నివాసం",
    description: "Chittoor district is blessed with the world-famous Tirumala Tirupati temple, attracting millions of devotees annually. Beyond spirituality, the district offers hill stations, wildlife sanctuaries, and the architectural splendor of Chandragiri Fort.",
    descriptionTelugu: "చిత్తూరు జిల్లా ప్రపంచ ప్రసిద్ధ తిరుమల తిరుపతి దేవాలయంతో ఆశీర్వదించబడింది.",
    attractions: [
      { name: "Tirumala Temple", nameTelugu: "తిరుమల దేవాలయం", description: "World's richest and most visited Hindu temple, abode of Lord Venkateswara", category: "temples" },
      { name: "Chandragiri Fort", nameTelugu: "చంద్రగిరి కోట", description: "Historic Vijayanagara fort where the British East India Company was granted land", category: "heritage" },
      { name: "Horsley Hills", nameTelugu: "హార్స్లీ హిల్స్", description: "Serene hill station with pleasant climate and eucalyptus forests", category: "nature" },
      { name: "Talakona Waterfalls", nameTelugu: "తాలకోన జలపాతం", description: "Highest waterfall in Andhra Pradesh, located in a lush forest reserve", category: "adventure" },
      { name: "Sri Kalahasti Temple", nameTelugu: "శ్రీ కాళహస్తి దేవాలయం", description: "Ancient Shiva temple, one of the Pancha Bhoota Sthalams", category: "temples" },
      { name: "Kaundinya Wildlife Sanctuary", nameTelugu: "కౌండిన్య వన్యప్రాణి అభయారణ్యం", description: "Home to Asian elephants and rich biodiversity", category: "nature" }
    ]
  }
];

export const learningResources: LearningResource[] = [
  {
    id: "web-basics",
    title: "Web Development Basics",
    titleTelugu: "వెబ్ డెవలప్‌మెంట్ ప్రాథమిక అంశాలు",
    description: "Learn HTML, CSS, and JavaScript fundamentals. Start your journey into web development with free resources from trusted platforms.",
    descriptionTelugu: "HTML, CSS మరియు JavaScript ప్రాథమిక అంశాలను నేర్చుకోండి.",
    category: "coding",
    externalUrl: "https://www.freecodecamp.org"
  },
  {
    id: "python-programming",
    title: "Python Programming",
    titleTelugu: "పైథాన్ ప్రోగ్రామింగ్",
    description: "Master Python programming from scratch. Perfect for beginners interested in data science, automation, or software development.",
    descriptionTelugu: "మొదటి నుండి పైథాన్ ప్రోగ్రామింగ్‌ను నేర్చుకోండి.",
    category: "coding",
    externalUrl: "https://www.python.org/about/gettingstarted/"
  },
  {
    id: "resume-building",
    title: "Resume & Interview Skills",
    titleTelugu: "రెజ్యూమే & ఇంటర్వ్యూ నైపుణ్యాలు",
    description: "Create compelling resumes and ace your interviews. Learn professional communication and presentation skills.",
    descriptionTelugu: "ఆకర్షణీయమైన రెజ్యూమేలు సృష్టించండి మరియు మీ ఇంటర్వ్యూలలో విజయం సాధించండి.",
    category: "career"
  },
  {
    id: "govt-jobs",
    title: "Government Job Preparation",
    titleTelugu: "ప్రభుత్వ ఉద్యోగ తయారీ",
    description: "Comprehensive guides for competitive exams like APPSC, SSC, and Banking. Study materials and strategies for success.",
    descriptionTelugu: "APPSC, SSC మరియు బ్యాంకింగ్ వంటి పోటీ పరీక్షలకు సమగ్ర మార్గదర్శకాలు.",
    category: "career"
  },
  {
    id: "digital-literacy",
    title: "Digital Literacy",
    titleTelugu: "డిజిటల్ అక్షరాస్యత",
    description: "Essential computer skills for everyone. Learn to use email, office applications, and stay safe online.",
    descriptionTelugu: "ప్రతి ఒక్కరికీ అవసరమైన కంప్యూటర్ నైపుణ్యాలు.",
    category: "digital"
  },
  {
    id: "online-safety",
    title: "Online Safety & Privacy",
    titleTelugu: "ఆన్‌లైన్ భద్రత & గోప్యత",
    description: "Protect yourself online. Learn about cybersecurity basics, recognizing scams, and protecting your personal information.",
    descriptionTelugu: "ఆన్‌లైన్‌లో మిమ్మల్ని మీరు రక్షించుకోండి.",
    category: "digital"
  },
  {
    id: "engineering-basics",
    title: "Engineering Fundamentals",
    titleTelugu: "ఇంజనీరింగ్ ప్రాథమిక అంశాలు",
    description: "Foundation concepts in physics, mathematics, and engineering principles. Prepare for entrance exams and college courses.",
    descriptionTelugu: "భౌతికశాస్త్రం, గణితం మరియు ఇంజనీరింగ్ సూత్రాలలో పునాది భావనలు.",
    category: "science"
  },
  {
    id: "science-experiments",
    title: "Science & Experiments",
    titleTelugu: "సైన్స్ & ప్రయోగాలు",
    description: "Explore the wonders of science through simple experiments and explanations. Perfect for school students and curious minds.",
    descriptionTelugu: "సాధారణ ప్రయోగాలు మరియు వివరణల ద్వారా సైన్స్ అద్భుతాలను అన్వేషించండి.",
    category: "science"
  }
];

export const services: Service[] = [
  {
    id: "custom-websites",
    title: "Custom Websites",
    description: "Professional, responsive websites tailored to your needs. From simple landing pages to full-featured business sites.",
    features: [
      "Mobile-responsive design",
      "SEO optimization",
      "Fast loading performance",
      "Content management system",
      "Ongoing support available"
    ]
  },
  {
    id: "mobile-apps",
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps for Android and iOS. Perfect for businesses looking to reach customers on their phones.",
    features: [
      "Cross-platform development",
      "User-friendly interfaces",
      "Offline functionality",
      "Push notifications",
      "App store submission support"
    ]
  },
  {
    id: "digital-solutions",
    title: "Digital Solutions for NGOs",
    description: "Affordable digital presence for non-profits and community organizations. We understand the unique needs of social initiatives.",
    features: [
      "Donation management systems",
      "Volunteer coordination tools",
      "Impact reporting dashboards",
      "Social media integration",
      "Accessible design standards"
    ]
  }
];

export const tourismThemes = [
  {
    title: "Spiritual Journeys",
    titleTelugu: "ఆధ్యాత్మిక యాత్రలు",
    description: "Visit world-renowned temples like Tirumala and Srisailam. Experience the deep spiritual heritage of Rayalaseema.",
    highlights: ["Tirumala Tirupati", "Srisailam", "Sri Kalahasti", "Mantralayam"]
  },
  {
    title: "Heritage & History",
    titleTelugu: "వారసత్వం & చరిత్ర",
    description: "Explore ancient forts and monuments that tell tales of the Vijayanagara Empire and beyond.",
    highlights: ["Lepakshi Temple", "Gandikota Fort", "Chandragiri Fort", "Penukonda"]
  },
  {
    title: "Nature & Adventure",
    titleTelugu: "ప్రకృతి & సాహసం",
    description: "Discover hidden caves, serene hills, and pristine waterfalls across the region.",
    highlights: ["Belum Caves", "Horsley Hills", "Talakona Falls", "Nallamala Forest"]
  },
  {
    title: "Cultural Experiences",
    titleTelugu: "సాంస్కృతిక అనుభవాలు",
    description: "Immerse yourself in local traditions, festivals, and the warm hospitality of Rayalaseema people.",
    highlights: ["Brahmotsavams", "Local handicrafts", "Traditional cuisine", "Folk arts"]
  }
];

export const travelTips = [
  {
    title: "Best Time to Visit",
    content: "October to March offers pleasant weather. Avoid summer months (April-June) when temperatures can exceed 40°C. Monsoon (July-September) brings lush greenery but may affect travel plans."
  },
  {
    title: "Temple Etiquette",
    content: "Dress modestly, covering shoulders and knees. Remove footwear before entering temple premises. Photography may be restricted in some areas. Maintain silence and respect ongoing prayers."
  },
  {
    title: "Getting Around",
    content: "APSRTC buses connect major towns. Private taxis and auto-rickshaws are available. For Tirumala, special bus services run from Tirupati. Carry cash as digital payments may not work everywhere."
  },
  {
    title: "Local Cuisine",
    content: "Try the famous Rayalaseema cuisine including Gongura pachadi, Ulavacharu, and Ragi sangati. Many temples offer free prasadam meals. Stay hydrated with fresh coconut water."
  }
];
