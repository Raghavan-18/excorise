export const MOCK_LESSONS = [
  {
    id: '1',
    _id: '1',
    title: 'Ecosystems & Biodiversity',
    category: 'Ecosystems',
    content: 'Ecosystems are complex networks of living organisms and their physical environment. Biodiversity is the variety of life in the world or in a particular habitat or ecosystem. High biodiversity is a sign of a healthy ecosystem.',
    rewardPoints: 20,
    quiz: {
      rewardXP: 50,
      questions: [
        {
          question: 'What is an ecosystem?',
          options: ['A single animal', 'A community of living and non-living things', 'Just plants'],
          correctAnswer: 1
        }
      ]
    }
  },
  {
    id: '2',
    _id: '2',
    title: 'Climate Change Basics',
    category: 'Climate Change',
    content: 'Climate change refers to long-term shifts in temperatures and weather patterns. These shifts may be natural, but since the 1800s, human activities have been the main driver of climate change, primarily due to the burning of fossil fuels like coal, oil and gas.',
    rewardPoints: 20,
    quiz: {
      rewardXP: 50,
      questions: [
        {
          question: 'What is the main cause of current global warming?',
          options: ['Volcanoes', 'Human activities', 'The Moon'],
          correctAnswer: 1
        }
      ]
    }
  },
  {
    id: '3',
    _id: '3',
    title: 'Water Conservation',
    category: 'Sustainability',
    content: 'Water conservation includes all the policies, strategies and activities to sustainably manage the natural resource of fresh water, to protect the hydrosphere, and to meet the current and future human demand.',
    rewardPoints: 20,
    quiz: {
      rewardXP: 50,
      questions: [
        {
          question: 'Which of these saves the most water?',
          options: ['Taking shorter showers', 'Leaving the tap running', 'Washing cars daily'],
          correctAnswer: 0
        }
      ]
    }
  }
];

export const MOCK_CHALLENGES = [
  {
    id: 'c1',
    _id: 'c1',
    title: 'Plant a Tree',
    description: 'Plant a sapling in your neighborhood and upload a photo.',
    rewardXP: 100,
    category: 'Nature'
  },
  {
    id: 'c2',
    _id: 'c2',
    title: 'Plastic-Free Day',
    description: 'Go a whole day without using single-use plastics.',
    rewardXP: 50,
    category: 'Waste'
  },
  {
    id: 'c3',
    _id: 'c3',
    title: 'Waste Segregation',
    description: 'Separate your household waste into organic and inorganic bins.',
    rewardXP: 75,
    category: 'Waste'
  }
];

export const MOCK_LEADERBOARD = [
  { _id: 'u1', name: 'Alice Green', ecoPoints: 1250, level: 'Earth Guardian', school: 'Greenwood High', badges: ['Tree Planter', 'Water Saver'] },
  { _id: 'u2', name: 'Bob Rivers', ecoPoints: 980, level: 'Sustainability Champion', school: 'Eco Academy', badges: ['Plastic Warrior'] },
  { _id: 'u3', name: 'Charlie Earth', ecoPoints: 750, level: 'Sustainability Champion', school: 'Greenwood High', badges: [] },
  { _id: 'u4', name: 'Daisy Bloom', ecoPoints: 450, level: 'Climate Warrior', school: 'Nature School', badges: [] },
  { _id: 'u5', name: 'Ethan Leaf', ecoPoints: 150, level: 'Eco Beginner', school: 'Greenwood High', badges: [] }
];
