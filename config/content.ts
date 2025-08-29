export const contentConfig = {
  hero: {
    slides: [
      {
        type: "image" as const,
        src: "/parali.jpg",
        headline: "Revolutionizing Periods, Protecting Our Planet",
        subtext:
          "100% organic, biodegradable sanitary pads made from rice straw (Parali) and bio-waste. Safe for you, safe for Earth.",
      },
      {
        type: "image" as const,
        src: "/women-working.jpg",
        headline: "From Waste to Wellness",
        subtext:
          "Transforming agricultural waste into life-changing products while reducing CO₂ emissions by 15 tonnes.",
      },
      {
        type: "image" as const,
        src: "/happy-women.jpg",
        headline: "Empowering Women, Supporting Farmers",
        subtext:
          "Made in India by rural women. Every pad sold supports sustainable livelihoods and environmental protection.",
      },
    ],
  },

  changingWorld: {
    title: "How We're Changing the World",
    subtitle: "Our mission goes beyond periods - we're creating a sustainable future for all",
    values: [
      {
        title: "Environmental Impact",
        description:
          "Converting 15 tonnes of Parali waste into biodegradable pads, reducing stubble burning and CO₂ emissions.",
        icon: "Leaf",
      },
      {
        title: "Women's Health",
        description:
          "Chemical-free, skin-friendly pads that decompose in under 6 months. Safe periods for every woman.",
        icon: "Heart",
      },
      {
        title: "Economic Empowerment",
        description:
          "Supporting rural women with sustainable employment and farmers with additional income from waste.",
        icon: "Users",
      },
    ],
  },

  visualStory: {
    title: "The Problem We're Solving",
    content:
      "Every year, farmers burn millions of tonnes of rice straw (Parali), creating severe air pollution and health hazards. Meanwhile, millions of women lack access to safe, affordable menstrual hygiene products. We saw an opportunity to solve both problems with one innovative solution.",
    image: "/split-image-showing-stubble-burning-pollution-and-.png",
    stats: [
      { value: "Tonnes", label: "Parali waste recycled" },
      { value: "100+", label: "Womens empowered" },
      { value: "<3M", label: "Decomposition time" },
    ],
  },

  solutions: {
    title: "Our Solution Process",
    subtitle: "From agricultural waste to life-changing products",
    steps: [
      {
        step: 1,
        title: "Parali Collection",
        description: "We collect rice straw waste from farmers, providing them additional income instead of burning.",
      },
      {
        step: 2,
        title: "Bio-Processing",
        description: "Advanced processing converts Parali and bio-waste into absorbent, skin-friendly material.",
      },
      {
        step: 3,
        title: "Manufacturing",
        description: "Rural women manufacture pads using our eco-friendly process, ensuring quality and empowerment.",
      },
      {
        step: 4,
        title: "Distribution",
        description: "Affordable pads reach women across India through NGO partnerships and direct sales.",
      },
      {
        step: 5,
        title: "Composting",
        description: "Used pads decompose naturally in under 6 months, completing the sustainable cycle.",
      },
    ],
    impact: {
      co2Reduced: "21,000 kg",
      wasteReused: "tonnes",
      livesImpacted: "10,000+",
      Women: "16",
    },
  },

  testimonials: [
    {
      name: "Priya Sharma",
      role: "Teacher, Delhi",
      quote:
        "Nariksha pads are incredibly comfortable and I love knowing they're helping the environment too. No more plastic waste!",
      videoUrl: "test1.mp4",
    },
    {
      name: "Sunita Devi",
      role: "Farmer's Wife, Punjab",
      quote: "These pads changed my life. They're affordable, safe, and I'm proud to be part of making them.",
      videoUrl: "/test2.mp4",
    },
    {
      name: "Dr. Meera Patel",
      role: "Gynecologist, Mumbai",
      quote:
        "I recommend Nariksha pads to my patients. They're chemical-free and much safer than conventional options.",
      videoUrl: "/test3.mp4",
    },
    {
      name: "Dr. Meera Patel",
      role: "Gynecologist, Mumbai",
      quote:
        "I recommend Nariksha pads to my patients. They're chemical-free and much safer than conventional options.",
      videoUrl: "/test4.mp4",
    },
  ],

  impact: {
    title: "Our Growing Impact",
    subtitle: "Real numbers, real change",
    metrics: [
      { value: 50000, label: "Women Impacted", suffix: "+" },
      { value: 25, label: "NGO Partners", suffix: "" },
      { value: 15000, label: "kg CO₂ Offset", suffix: "" },
      { value: 500, label: "Farmers Engaged", suffix: "+" },
    ],
    chartData: [
      { date: "2023-01", value: 1000 },
      { date: "2023-04", value: 5000 },
      { date: "2023-07", value: 15000 },
      { date: "2023-10", value: 30000 },
      { date: "2024-01", value: 50000 },
    ],
  },

  achievements: [
    {
      title: "Women entrepreneur award, Central University Rajasthan ",
      caption: "Recognized for innovative approach to environmental and social challenges",
      image: "/newspaper-article-about-nariksha-pads-innovation.png",
      link: "#",
    },
    {
      title: "Young innovator for sustainability by Red Bull Formula 1, UK",
      caption: "Awarded for outstanding contribution to sustainable menstrual hygiene",
      image: "/award-ceremony-for-green-innovation.png",
      link: "#",
    },
    {
      title: "Finalist for global entrepreneur innovation program, Oxford University, UK",
      caption: "Expanding reach to underserved communities across India",
      image: "/meghna-rathore.jpeg",
      link: "/meghna-rathore.jpeg",
    },
    {
      title: "Selected for Fin loop Startup Program powered by Aspire Labs, IKEA foundation",
      caption: "Milestone achievement in providing safe, affordable menstrual hygiene",
      image: "/celebration-of-women-using-organic-sanitary-pads.png",
      link: "#",
    },
  ],

  team: [
    {
      name: "Meghna Rathore",
      role: "Founder",
      bio: "",
      image: "/1.png",
    },
    {
      name: "Kavita Shekhawat",
      role: "Co-Founder",
      bio: "",
      image: "/2.png",
    },
    {
      name: "Yash Garg",
      role: "Co-Founder",
      bio: "",
      image: "/3.png",
    },
    {
      name: "Harsh vardhan Swami",
      role: "Team-Member",
      bio: "",
      image: "/4.png",
    },
  ],



  foundersNote: {
    title: "Founder's Note",
    founderName: "Meghna Rathore",
    role: "Founder & CEO",
    message:
      "At Nariksha Pads, we started with a simple belief: sustainable choices should be accessible to every woman. By transforming agricultural waste into safe, affordable pads, we are solving two problems at once — reducing stubble burning and improving menstrual health. This journey is powered by the resilience of rural women, the support of farmers, and the collective will to protect our planet.",
    image: "meghna-rathore.jpeg",
  },

  aboutSection: {
    title: "What is Nariksha Pads?",
    description:
      "Nariksha Pads is a social enterprise converting rice straw (Parali) and bio-waste into 100% organic, biodegradable sanitary pads. We operate with a circular, community-first model — creating dignified employment for women, additional income for farmers, and a healthier environment for everyone.",
    goalsTitle: "Our Goals",
    goals: [
      {
        title: "Environmental Restoration",
        description:
          "Divert agricultural waste from burning and reduce CO₂ emissions through circular manufacturing.",
      },
      {
        title: "Women's Health & Dignity",
        description:
          "Provide safe, chemical-free, biodegradable pads that are affordable and widely accessible.",
      },
      {
        title: "Economic Empowerment",
        description:
          "Create sustainable livelihoods for rural women and fair income opportunities for farmers.",
      },
    ],
  },
}
