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
    // TODO: Replace these Unsplash URLs with Pinterest image URLs
    // of Lepakshi Temple / Anantapur landscapes.
    heroImageUrl: "https://images.unsplash.com/photo-1590136299033-83e0b2a7a168?w=1920&q=80",
    cardImageUrl: "https://images.unsplash.com/photo-1590136299033-83e0b2a7a168?w=600&q=80",
    attractions: [
      {
        name: "Lepakshi Temple",
        nameTelugu: "లేపాక్షి దేవాలయం",
        description: "16th century Vijayanagara temple famous for its hanging pillar and Veerabhadra murals",
        longDescription:
          "Lepakshi Temple, dedicated to Veerabhadra Swamy, is a masterpiece of 16th century Vijayanagara architecture. The temple is renowned for its mysterious hanging pillar, exquisite mural paintings on the ceilings, and intricate stone carvings that depict scenes from the Ramayana and Mahabharata. The massive Nandi statue, carved from a single stone, is one of the largest in India and faces the main temple from a short distance away.",
        location: "Lepakshi village, Anantapur district, Andhra Pradesh",
        visitingHours: "6:00 AM – 1:00 PM, 3:00 PM – 7:00 PM (approx.)",
        bestTimeToVisit: "October to February, early mornings or late afternoons",
        tips: "Dress modestly, carry water in summer, and plan extra time to observe the murals on the mandapam ceilings.",
        category: "temples",
      },
      {
        name: "Gooty Fort",
        nameTelugu: "గూటి కోట",
        description: "Historic hilltop fort offering panoramic views of the surrounding landscape",
        longDescription:
          "Gooty Fort is a hilltop fortress with layers of history from the Chalukyas, Vijayanagara kings, and later rulers. The climb to the top passes through several gateways, ruined structures, and water reservoirs carved into the rock. From the summit, visitors are rewarded with sweeping views of the rocky Rayalaseema landscape.",
        location: "Gooty town, Anantapur district",
        visitingHours: "Daylight hours (no formal ticket counter in most seasons)",
        bestTimeToVisit: "November to February, mornings and evenings to avoid heat",
        tips: "Wear comfortable footwear for the climb, carry drinking water, and avoid trekking alone after dark.",
        category: "heritage",
      },
      {
        name: "Penukonda Fort",
        nameTelugu: "పెనుకొండ కోట",
        description: "Ancient capital of Vijayanagara Empire with impressive fortifications",
        longDescription:
          "Penukonda once served as a secondary capital of the Vijayanagara Empire. The fort complex spreads across rocky hills and contains ancient temples, gateways, and defensive walls. Though many structures are in ruins, the site gives a powerful sense of the region’s historic importance.",
        location: "Penukonda, Anantapur district",
        visitingHours: "Daylight hours",
        bestTimeToVisit: "October to February",
        tips: "Combine your visit with nearby temples and plan for basic facilities only, as this is largely an undeveloped heritage site.",
        category: "heritage",
      },
      {
        name: "Thimmamma Marrimanu",
        nameTelugu: "తిమ్మమ్మ మర్రిమాను",
        description: "World's largest banyan tree spread over 5 acres, a natural wonder",
        longDescription:
          "Thimmamma Marrimanu is considered one of the largest banyan trees in the world, spreading over several acres with thousands of aerial roots forming natural pillars. Local legends associate the tree with Thimmamma, a devoted wife, and the site has become both a natural wonder and a place of quiet devotion.",
        location: "Near Kadiri, Anantapur district",
        visitingHours: "Generally open during daylight hours",
        bestTimeToVisit: "Post-monsoon months when the tree is lush and green",
        tips: "Walk carefully among the roots, respect local customs, and avoid littering in this fragile ecosystem.",
        category: "nature",
      },
      {
        name: "Puttaparthi",
        nameTelugu: "పుట్టపర్తి",
        description: "Spiritual center and birthplace of Sri Sathya Sai Baba",
        longDescription:
          "Puttaparthi is an important spiritual town known as the birthplace of Sri Sathya Sai Baba. The Prasanthi Nilayam ashram complex attracts devotees from across the world. The town offers meditation spaces, bhajan halls, a museum on Sai Baba’s life, and quiet walks along the Chitravathi riverbank.",
        location: "Puttaparthi, Sri Sathya Sai district (historic Anantapur region)",
        visitingHours: "Ashram timings vary; typically early morning and evening programs",
        bestTimeToVisit: "November to February, and during major ashram festivals",
        tips: "Follow ashram guidelines strictly, maintain silence in prayer halls, and book accommodation in advance during peak seasons.",
        category: "temples",
      },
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
    heroImageUrl: "/kurnool-hero.png",
    cardImageUrl: "/kurnool-card.png",
    attractions: [
      {
        name: "Srisailam Temple",
        nameTelugu: "శ్రీశైలం దేవాలయం",
        description: "One of the twelve Jyotirlingas, nestled in the Nallamala forest",
        longDescription:
          "Sri Bhramaramba Mallikarjuna Swamy Temple at Srisailam is one of the twelve Jyotirlingas and also a Shakti Peetham. Situated on the banks of the Krishna river amid the Nallamala forest, it is an important pilgrimage center for Shaivites. The temple complex has towering gopurams, ancient mandapams, and a powerful spiritual atmosphere, especially during Mahashivaratri.",
        location: "Srisailam, Kurnool district / Nandyal region",
        visitingHours: "Typically from early morning (around 4:00–5:00 AM) till late night with breaks",
        bestTimeToVisit: "October to March, avoiding peak summer heat",
        tips: "Expect large crowds on weekends and festival days; pre-book accommodation and darshan tickets when possible.",
        category: "temples",
      },
      {
        name: "Belum Caves",
        nameTelugu: "బేలం గుహలు",
        description: "Second longest caves in India with stunning stalactite formations",
        longDescription:
          "Belum Caves are among the longest cave systems open to the public in India, featuring stunning stalactite and stalagmite formations. Well-lit pathways take visitors through chambers with unique rock shapes and underground water passages. The caves played a role in Buddhist history, and relics have been found in the surrounding area.",
        location: "Near Belum village, between Tadipatri and Banaganapalli",
        visitingHours: "Generally 10:00 AM – 5:00 PM (check latest timings locally)",
        bestTimeToVisit: "Pleasant throughout the year, but winter months are most comfortable",
        tips: "Carry water, wear comfortable shoes, and be mindful of slightly humid conditions inside the caves.",
        category: "adventure",
      },
      {
        name: "Yaganti Temple",
        nameTelugu: "యాగంటి దేవాలయం",
        description: "Ancient cave temple with a naturally growing Nandi idol",
        longDescription:
          "Yaganti Uma Maheswara Temple is an ancient cave temple complex known for its naturally formed Shiva lingam and the famous Nandi idol that devotees believe is slowly growing in size. The temple is surrounded by rocky hills with small caves where sages are said to have meditated.",
        location: "Near Banaganapalli, Kurnool district / Nandyal region",
        visitingHours: "Early morning till evening with afternoon breaks",
        bestTimeToVisit: "October to February",
        tips: "The temple has steps and uneven paths; elderly visitors should plan accordingly and avoid the hottest part of the day.",
        category: "temples",
      },
      {
        name: "Mantralayam",
        nameTelugu: "మంత్రాలయం",
        description: "Sacred pilgrimage site of Sri Raghavendra Swamy",
        longDescription:
          "Mantralayam is a revered Vaishnavite pilgrimage town centered around the brindavan (samadhi) of Sri Raghavendra Swamy. Devotees visit the matha to seek blessings, participate in daily sevas, and take darshan along the banks of the Tungabhadra river.",
        location: "On the banks of the Tungabhadra river, Kurnool district",
        visitingHours: "Matha and temple activities run from early morning to night with specific seva timings",
        bestTimeToVisit: "October to March and during important matha festivals",
        tips: "Follow matha dress codes, respect queue systems, and plan for significant crowds on auspicious days.",
        category: "temples",
      },
      {
        name: "Orvakal Rock Garden",
        nameTelugu: "ఓర్వకల్ రాక్ గార్డెన్",
        description: "Unique rock formations creating a natural sculpture garden",
        longDescription:
          "Orvakal Rock Garden features dramatic quartz and igneous rock formations spread across a wide area, giving the impression of a natural open-air sculpture park. Walkways and viewpoints allow visitors to explore the formations and enjoy sunset views.",
        location: "Near Kurnool city, along NH-44",
        visitingHours: "Daylight hours; evenings are popular for sunset",
        bestTimeToVisit: "November to February",
        tips: "Carry sun protection, especially in summer, and wear sturdy footwear for walking over rocky surfaces.",
        category: "nature",
      },
      {
        name: "Ahobilam",
        nameTelugu: "అహోబిలం",
        description: "Sacred Narasimha temples in the scenic Nallamala hills",
        longDescription:
          "Ahobilam is a cluster of nine Narasimha temples spread across the Nallamala hills, associated with the legend of Lord Narasimha’s manifestation. Pilgrims trek through forests, streams, and rocky paths to reach the upper shrines, making it both a spiritual journey and a nature experience.",
        location: "Ahobilam, in the Nallamala hill ranges of Kurnool / Nandyal region",
        visitingHours: "Early morning to evening; trekking to upper shrines is best done in daylight",
        bestTimeToVisit: "November to February, when the weather is cooler for trekking",
        tips: "Wear trekking-friendly clothes and shoes, carry sufficient water, and avoid visiting upper shrines during heavy rains.",
        category: "temples",
      },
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
    heroImageUrl: "/kadapa-hero.png",
    cardImageUrl: "/kadapa-card.png",
    attractions: [
      {
        name: "Gandikota Fort",
        nameTelugu: "గండికోట కోట",
        description: "The Grand Canyon of India with stunning gorge views of Pennar River",
        longDescription:
          "Gandikota Fort overlooks a spectacular gorge carved by the Pennar river, earning it the nickname ‘Grand Canyon of India’. The fort complex includes old temples, a mosque, granaries, and crumbling ramparts, all set against dramatic cliff views.",
        location: "Gandikota village, Kadapa district",
        visitingHours: "Daylight hours; sunrise and sunset are particularly scenic",
        bestTimeToVisit: "October to February",
        tips: "Stay cautious near cliff edges, carry water, and consider an overnight stay in nearby camping facilities for stargazing.",
        category: "heritage",
      },
      {
        name: "Vontimitta Temple",
        nameTelugu: "వొంటిమిట్ట దేవాలయం",
        description: "Ancient Rama temple with intricate Vijayanagara architecture",
        longDescription:
          "The Kodanda Rama Swamy Temple at Vontimitta is known for its massive gopuram, intricate stone carvings, and spacious courtyards. It is associated with saint-poet Bammera Pothana, who is believed to have composed parts of the Telugu Bhagavatam here.",
        location: "Vontimitta, Kadapa district",
        visitingHours: "Early morning till night with midday breaks",
        bestTimeToVisit: "Rama Navami festival season and winter months",
        tips: "Photography may be restricted inside the sanctum; follow temple rules and respect local devotees.",
        category: "temples",
      },
      {
        name: "Ameen Peer Dargah",
        nameTelugu: "అమీన్ పీర్ దర్గా",
        description: "Historic Sufi shrine visited by people of all faiths",
        longDescription:
          "Ameen Peer Dargah in Kadapa town is a Sufi shrine known for its message of peace and harmony. People from different religions visit to offer prayers and tie threads as symbols of their wishes.",
        location: "Kadapa town, Kadapa district",
        visitingHours: "Throughout the day and evening",
        bestTimeToVisit: "Year-round; evenings are especially atmospheric",
        tips: "Dress modestly, cover your head if required, and maintain silence in prayer areas.",
        category: "heritage",
      },
      {
        name: "Mylavaram Dam",
        nameTelugu: "మైలవరం డ్యామ్",
        description: "Scenic reservoir perfect for peaceful nature retreats",
        longDescription:
          "Mylavaram Dam on the Pennar river forms a broad reservoir that reflects the surrounding hills, making it a peaceful spot for picnics and photography. The calm waters and open skies create a relaxed atmosphere away from city noise.",
        location: "Near Mylavaram village, Kadapa district",
        visitingHours: "Daylight hours",
        bestTimeToVisit: "Post-monsoon months when the reservoir is full",
        tips: "There are limited facilities, so carry snacks and drinking water, and keep the area clean.",
        category: "nature",
      },
      {
        name: "Brahmamgari Matham",
        nameTelugu: "బ్రహ్మంగారి మఠం",
        description: "Sacred site associated with the saint poet Vemana",
        longDescription:
          "Brahmamgari Matham is associated with the mystic Sri Potuluri Veerabrahmendra Swamy, revered for his prophetic writings. The matham complex houses his samadhi and related shrines, drawing devotees who come to read or listen to his ‘Kalagnanam’ (future predictions).",
        location: "Near Kandimallayapalle, Kadapa district",
        visitingHours: "Generally open throughout the day",
        bestTimeToVisit: "October to February and during local festival days",
        tips: "Respect local religious practices and consider reading about Veerabrahmendra Swamy beforehand for deeper context.",
        category: "temples",
      },
      {
        name: "Sidhout Fort",
        nameTelugu: "సిద్దౌట్ కోట",
        description: "Historic fort with panoramic views of the surrounding hills",
        longDescription:
          "Sidhout Fort sits on the banks of the Pennar river and features gateways, old structures, and nearby temples. The area is scenic, with a mix of rocky hills and river landscapes that make it ideal for quiet exploration and photography.",
        location: "Sidhout village, Kadapa district",
        visitingHours: "Daylight hours",
        bestTimeToVisit: "October to February",
        tips: "Paths can be uneven; wear suitable footwear and plan for basic facilities only.",
        category: "heritage",
      },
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
    // TODO: Replace with Pinterest images for Tirumala / Chittoor hills.
    heroImageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=80",
    cardImageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80",
    attractions: [
      {
        name: "Tirumala Temple",
        nameTelugu: "తిరుమల దేవాలయం",
        description: "World's richest and most visited Hindu temple, abode of Lord Venkateswara",
        longDescription:
          "Sri Venkateswara Swamy Temple at Tirumala is one of the most visited pilgrimage centers in the world. Devotees undertake the journey up the seven sacred hills to have darshan of Lord Venkateswara. The temple town operates round the clock with various sevas, annadanam (free meals), and a highly organized queue system.",
        location: "Tirumala hills, near Tirupati, Chittoor district",
        visitingHours: "Temple operates nearly 24 hours with scheduled darshans and sevas",
        bestTimeToVisit: "July to March; avoid peak holiday rush if you prefer smaller crowds",
        tips: "Book darshan tickets and accommodation through official channels in advance; follow dress code and luggage rules strictly.",
        category: "temples",
      },
      {
        name: "Chandragiri Fort",
        nameTelugu: "చంద్రగిరి కోట",
        description: "Historic Vijayanagara fort where the British East India Company was granted land",
        longDescription:
          "Chandragiri Fort was once a stronghold of the Vijayanagara rulers, and its palace complex is now a museum showcasing artifacts from that era. The fort also has historical significance as the place where land grants were given to the British East India Company.",
        location: "Chandragiri, near Tirupati, Chittoor district",
        visitingHours: "Typically 10:00 AM – 8:30 PM (with light-and-sound show in evenings)",
        bestTimeToVisit: "Evenings are pleasant and suitable for exploring the fort and museum",
        tips: "Check local timings for the light-and-sound show and carry a bottle of water while walking around the fort.",
        category: "heritage",
      },
      {
        name: "Horsley Hills",
        nameTelugu: "హార్స్లీ హిల్స్",
        description: "Serene hill station with pleasant climate and eucalyptus forests",
        longDescription:
          "Horsley Hills is a small hill station known for its cool breeze, eucalyptus groves, and viewpoints overlooking rolling hills. It offers a relaxed climate compared to the plains and is popular for short getaways.",
        location: "Near Madanapalle, Chittoor district",
        visitingHours: "Accessible throughout the day; popular for sunrise and sunset views",
        bestTimeToVisit: "Year-round, with especially pleasant weather from October to March",
        tips: "Book stays in advance on weekends, carry light woolens in winter, and enjoy early morning walks.",
        category: "nature",
      },
      {
        name: "Talakona Waterfalls",
        nameTelugu: "తాలకోన జలపాతం",
        description: "Highest waterfall in Andhra Pradesh, located in a lush forest reserve",
        longDescription:
          "Talakona Waterfalls drop from a height of nearly 270 feet inside the Sri Venkateswara National Park. The trek to the falls passes through forested paths, and the area is rich in medicinal plants and biodiversity.",
        location: "Inside Sri Venkateswara National Park, near Tirupati, Chittoor district",
        visitingHours: "Generally 8:00 AM – 5:00 PM",
        bestTimeToVisit: "Post-monsoon months when the waterfall is at its fullest",
        tips: "Wear trekking shoes, be cautious on slippery rocks, and avoid littering in the forest area.",
        category: "adventure",
      },
      {
        name: "Sri Kalahasti Temple",
        nameTelugu: "శ్రీ కాళహస్తి దేవాలయం",
        description: "Ancient Shiva temple, one of the Pancha Bhoota Sthalams",
        longDescription:
          "Sri Kalahasteeswara Temple is dedicated to Lord Shiva and represents the Vayu (air) element among the Pancha Bhoota Sthalams. The temple is famous for Rahu-Ketu pooja and has a rich architectural style with towering gopurams and mandapams.",
        location: "Srikalahasti town, near Tirupati, Chittoor district",
        visitingHours: "Early morning till late evening with short breaks",
        bestTimeToVisit: "October to March and during important Shaivite festivals",
        tips: "Plan extra time for special sevas, and follow temple practice for Rahu-Ketu pooja if you intend to perform it.",
        category: "temples",
      },
      {
        name: "Kaundinya Wildlife Sanctuary",
        nameTelugu: "కౌండిన్య వన్యప్రాణి అభయారణ్యం",
        description: "Home to Asian elephants and rich biodiversity",
        longDescription:
          "Kaundinya Wildlife Sanctuary protects a corridor used by Asian elephants and includes hilly terrain, streams, and thick vegetation. With prior permission, visitors may spot wildlife and enjoy nature drives in and around the sanctuary.",
        location: "Near Palamaner, Chittoor district",
        visitingHours: "Entry is regulated; timings and access may vary by season",
        bestTimeToVisit: "Post-monsoon and winter months",
        tips: "Check permissions in advance, respect forest rules, and avoid loud noises that disturb wildlife.",
        category: "nature",
      },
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
