import { Category, Difficulty, WordPack } from './types';

export const CATEGORIES: Category[] = [
  { id: 'custom', name: 'Custom Pot', icon: '✨', isCustom: true }, // New Custom Category
  { id: 'animals', name: 'Animals', icon: '🐾' },
  { id: 'food', name: 'Food & Cuisine', icon: '🍔' },
  { id: 'objects', name: 'Objects & Things', icon: '💡' },
  { id: 'school', name: 'School & Learning', icon: '📚' },
  { id: 'geo', name: 'Geography', icon: '🌍' },
  { id: 'movies', name: 'Movies & TV', icon: '🎬' },
  { id: 'music', name: 'Music', icon: '🎵' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'tech', name: 'Technology', icon: '💻' },
  { id: 'jobs', name: 'Jobs', icon: '💼' },
  { id: 'places', name: 'Places', icon: '🏛️' },
  // New Categories
  { id: 'history', name: 'History', icon: '📜' },
  { id: 'science', name: 'Science', icon: '🧪' },
  { id: 'gaming', name: 'Video Games', icon: '🎮' },
  { id: '90s', name: '90s Nostalgia', icon: '💾' },
  { id: 'fantasy', name: 'Fantasy', icon: '🐉' },
  { id: 'nature', name: 'Nature', icon: '🌲' },
  { id: 'colors', name: 'Colors', icon: '🎨' },
];

export const WORD_DATA: WordPack = {
  animals: {
    [Difficulty.EASY]: [
      'Dog', 'Cat', 'Lion', 'Elephant', 'Monkey', 'Fish', 'Bird', 'Cow', 'Pig', 'Duck',
      'Horse', 'Sheep', 'Goat', 'Chicken', 'Rabbit', 'Bear', 'Tiger', 'Zebra', 'Snake', 'Frog',
      'Turtle', 'Bee', 'Butterfly', 'Spider', 'Ant', 'Crocodile', 'Whale', 'Camel', 'Donkey', 'Fox',
      'Parrot', 'Dinosaur', 'Worm', 'Panda'
    ],
    [Difficulty.MEDIUM]: [
      'Giraffe', 'Kangaroo', 'Penguin', 'Dolphin', 'Shark', 'Octopus', 'Eagle', 'Owl', 'Wolf',
      'Hedgehog', 'Squirrel', 'Flamingo', 'Cheetah', 'Rhino', 'Hippo', 'Gorilla', 'Koala', 'Peacock', 'Ostrich',
      'Swan', 'Jellyfish', 'Lobster', 'Crab', 'Scorpion', 'Bat', 'Beaver', 'Raccoon', 'Seal', 'Polar Bear',
      'Seahorse', 'Hamster', 'Ladybug', 'Mosquito', 'Deer'
    ],
    [Difficulty.HARD]: [
      'Platypus', 'Narwhal', 'Axolotl', 'Pangolin', 'Lemur', 'Capybara', 'Komodo Dragon',
      'Chameleon', 'Porcupine', 'Armadillo', 'Meerkat', 'Sloth', 'Anteater', 'Toucan', 'Orangutan', 'Hyena', 'Wolverine',
      'Praying Mantis', 'Firefly', 'Stingray', 'Manatee', 'Walrus', 'Tarantula', 'Vulture', 'Pelican', 'Alpaca', 'Mongoose',
      'Salamander'
    ]
  },
  food: {
    [Difficulty.EASY]: [
      'Pizza', 'Burger', 'Apple', 'Banana', 'Ice Cream', 'Bread', 'Egg', 'Cheese', 'Cake',
      'Rice', 'Pasta', 'Chocolate', 'Milk', 'Strawberry', 'Carrot', 'Potato', 'Tomato', 'Cookie', 'Fries',
      'Hot Dog', 'Sandwich', 'Butter', 'Honey', 'Sugar', 'Salt', 'Grapes', 'Watermelon', 'Lemon', 'Coffee',
      'Tea', 'Water', 'Juice', 'Corn', 'Onion', 'Chips', 'Candy', 'Donut'
    ],
    [Difficulty.MEDIUM]: [
      'Sushi', 'Tacos', 'Spaghetti', 'Salad', 'Steak', 'Pancakes', 'Waffles', 'Soup',
      'Lasagna', 'Avocado', 'Pineapple', 'Coconut', 'Mushroom', 'Garlic', 'Omelette', 'Yogurt', 'Peanut Butter', 'Kebab',
      'Curry', 'Noodles', 'Shrimp', 'Bacon', 'Sausage', 'Muffin', 'Cheesecake', 'Ketchup', 'Mayonnaise', 'Mustard',
      'Olive Oil', 'Cucumber', 'Broccoli', 'Mango', 'Cinnamon', 'Meatballs'
    ],
    [Difficulty.HARD]: [
      'Escargot', 'Caviar', 'Tiramisu', 'Croissant', 'Paella', 'Haggis', 'Kimchi',
      'Hummus', 'Falafel', 'Baklava', 'Ramen', 'Risotto', 'Guacamole', 'Ceviche', 'Gnocchi', 'Carpaccio', 'Truffle',
      'Oyster', 'Artichoke', 'Asparagus', 'Pomegranate', 'Saffron', 'Wasabi', 'Tofu', 'Fondue', 'Macaron', 'Dim Sum',
      'Prosciutto', 'Mozzarella', 'Pesto'
    ]
  },
  objects: {
    [Difficulty.EASY]: [
      'Table', 'Chair', 'Bed', 'Phone', 'Cup', 'Spoon', 'Car', 'Ball', 'Book',
      'Door', 'Window', 'Lamp', 'Clock', 'Pen', 'Bag', 'Shoe', 'Hat', 'Fork', 'Knife',
      'Plate', 'Bottle', 'Pillow', 'Blanket', 'Towel', 'Soap', 'Toothbrush', 'Scissors', 'Box', 'Bike',
      'Sock', 'Broom', 'Candle', 'Television', 'Fridge', 'Toy', 'Ladder', 'Basket'
    ],
    [Difficulty.MEDIUM]: [
      'Umbrella', 'Laptop', 'Camera', 'Watch', 'Glasses', 'Mirror', 'Wallet', 'Keys',
      'Backpack', 'Suitcase', 'Hammer', 'Screwdriver', 'Remote Control', 'Vacuum Cleaner', 'Toaster', 'Microwave', 'Washing Machine', 'Hair Dryer',
      'Toilet Paper', 'Flashlight', 'Perfume', 'Lipstick', 'Razor', 'Necklace', 'Ring', 'Sunglasses', 'Carpet', 'Curtain',
      'Balloon', 'Envelope', 'Lighter', 'Teapot', 'Frying Pan', 'Headphones', 'Credit Card'
    ],
    [Difficulty.HARD]: [
      'Microscope', 'Telescope', 'Compass', 'Thermometer', 'Stapler', 'Calculator',
      'Corkscrew', 'Binoculars', 'Magnifying Glass', 'Typewriter', 'Hourglass', 'Chandelier', 'Fire Extinguisher', 'Extension Cord', 'Tweezers', 'Metronome',
      'Padlock', 'Wheelbarrow', 'Sewing Machine', 'Tripod', 'Hammock', 'Paperclip', 'Tape Measure', 'Doorbell', 'Coat Hanger', 'Smoke Detector',
      'Swiss Army Knife', 'Cutting Board'
    ]
  },
  school: {
    [Difficulty.EASY]: [
      'Pencil', 'Teacher', 'Desk', 'Bus', 'Lunch', 'Recess', 'Math', 'Art',
      'Student', 'Classroom', 'Eraser', 'Ruler', 'Notebook', 'Crayon', 'Glue', 'Blackboard', 'Chalk', 'Reading',
      'Alphabet', 'Playground', 'Grade', 'Holiday', 'Uniform', 'Locker'
    ],
    [Difficulty.MEDIUM]: [
      'Science', 'History', 'Principal', 'Library', 'Homework', 'Project', 'Test',
      'Exam', 'Biology', 'Physics', 'Geometry', 'Essay', 'Dictionary', 'Textbook', 'Field Trip', 'Detention', 'Presentation',
      'Report Card', 'Cafeteria', 'Gym Class', 'Substitute Teacher', 'Spelling', 'Highlighter', 'Whiteboard', 'School Play', 'Cheat Sheet'
    ],
    [Difficulty.HARD]: [
      'Calculus', 'Chemistry', 'Thesis', 'Semester', 'Graduation', 'Diploma',
      'Scholarship', 'Philosophy', 'Professor', 'Kindergarten', 'Plagiarism', 'Bibliography', 'Internship', 'Algebra', 'Literature', 'Psychology',
      'Economics', 'Exchange Student', 'Lecture Hall', 'Syllabus', 'Tuition', 'Debate Club', 'Periodic Table', 'Linguistics', 'Hypothesis'
    ]
  },
  geo: {
    [Difficulty.EASY]: [
      'USA', 'China', 'France', 'Italy', 'Japan', 'Ocean', 'Mountain', 'River',
      'Spain', 'Germany', 'India', 'Mexico', 'Russia', 'Africa', 'Europe', 'Island', 'Map', 'Sea',
      'England', 'Turkey', 'Greece', 'Country', 'Flag', 'North Pole', 'Globe'
    ],
    [Difficulty.MEDIUM]: [
      'Brazil', 'Egypt', 'Australia', 'Canada', 'London', 'Paris', 'Tokyo', 'Desert',
      'New York', 'Rome', 'Amsterdam', 'Istanbul', 'Dubai', 'Barcelona', 'Berlin', 'Argentina', 'Thailand', 'Morocco',
      'Portugal', 'Netherlands', 'Sweden', 'Switzerland', 'South Africa', 'Hawaii', 'Alps', 'Mediterranean', 'Equator', 'Capital City'
    ],
    [Difficulty.HARD]: [
      'Antarctica', 'Himalayas', 'Amazon Rainforest', 'Sahara', 'Madagascar', 'Iceland',
      'Greenland', 'Mongolia', 'Patagonia', 'Galapagos', 'Siberia', 'Venice', 'Gibraltar', 'Mount Everest', 'Grand Canyon', 'Niagara Falls',
      'Great Barrier Reef', 'Bermuda Triangle', 'Panama Canal', 'Nile', 'Kilimanjaro', 'Singapore', 'Machu Picchu', 'Transylvania', 'Dead Sea', 'Silk Road',
      'Latitude'
    ]
  },
  movies: {
    [Difficulty.EASY]: [
      'Cartoon', 'Hero', 'Villain', 'Action', 'Comedy', 'Popcorn', 'Cinema',
      'Superhero', 'Batman', 'Harry Potter', 'Shrek', 'Frozen', 'Star Wars', 'Toy Story', 'Spider-Man', 'Zombie', 'Ticket',
      'Disney', 'King Kong', 'The Simpsons', 'James Bond', 'Finding Nemo', 'The Lion King', 'Netflix'
    ],
    [Difficulty.MEDIUM]: [
      'Director', 'Actor', 'Script', 'Horror', 'Sci-Fi', 'Oscar', 'Hollywood',
      'Jurassic Park', 'Avatar', 'The Matrix', 'Joker', 'Godzilla', 'Game of Thrones', 'Breaking Bad', 'Stunt', 'Trailer', 'Sequel',
      'Subtitles', 'Red Carpet', 'Romance', 'Western', 'Soundtrack', 'Special Effects', 'Costume', 'Sitcom', 'Reality Show', 'Detective',
      'Indiana Jones', 'Rocky'
    ],
    [Difficulty.HARD]: [
      'Cinematography', 'Protagonist', 'Antagonist', 'Documentary', 'CGI', 'Cameo',
      'Plot Twist', 'Cliffhanger', 'Flashback', 'Film Noir', 'Screenplay', 'Voice Actor', 'Green Screen', 'Casting', 'Blooper', 'Spoiler',
      'Franchise', 'Box Office', 'Slow Motion', 'Improvisation', 'Post-Credits Scene', 'Silent Film', 'Stop Motion', 'Montage', 'Parody', 'Prequel'
    ]
  },
  music: {
    [Difficulty.EASY]: [
      'Song', 'Dance', 'Drum', 'Guitar', 'Piano', 'Singer', 'Radio',
      'Microphone', 'Trumpet', 'Flute', 'Party', 'Whistle', 'Lullaby', 'Karaoke', 'Speaker', 'Clap', 'Music Video',
      'Lyrics', 'Happy Birthday', 'DJ', 'Voice'
    ],
    [Difficulty.MEDIUM]: [
      'Concert', 'Album', 'Band', 'Jazz', 'Rock', 'Pop', 'Violin',
      'Saxophone', 'Harmonica', 'Festival', 'Chorus', 'Melody', 'Vinyl Record', 'Playlist', 'Hip-Hop', 'Reggae', 'Opera',
      'Disco', 'Techno', 'The Beatles', 'Elvis Presley', 'Michael Jackson', 'Madonna', 'Beatbox', 'Encore', 'Cello', 'Ukulele',
      'Tambourine', 'Accordion', 'Bass Guitar', 'Choir', 'National Anthem', 'Spotify'
    ],
    [Difficulty.HARD]: [
      'Symphony', 'Orchestra', 'Conductor', 'Synthesizer', 'Acoustic', 'Harmony',
      'Bagpipes', 'Xylophone', 'Crescendo', 'Falsetto', 'A Cappella', 'Soprano', 'Tempo', 'Autotune', 'Remix', 'Flamenco',
      'Bossa Nova', 'Tango', 'Samba', 'Harp', 'Banjo', 'Perfect Pitch', 'One-Hit Wonder', 'Soundcheck', 'Duet', 'Mozart',
      'Beethoven', 'Eurovision'
    ]
  },
  sports: {
    [Difficulty.EASY]: [
      'Soccer', 'Basketball', 'Tennis', 'Run', 'Jump', 'Swim', 'Ball',
      'Goal', 'Team', 'Race', 'Cycling', 'Ski', 'Skateboard', 'Boxing', 'Medal', 'Trophy', 'Bowling',
      'Karate', 'Yoga', 'Gym', 'Fishing', 'Surfing', 'Ice Skating', 'Darts', 'Frisbee'
    ],
    [Difficulty.MEDIUM]: [
      'Baseball', 'Golf', 'Volleyball', 'Hockey', 'Coach', 'Referee', 'Stadium',
      'Table Tennis', 'Badminton', 'Wrestling', 'Snowboarding', 'Olympics', 'World Cup', 'Penalty', 'Goalkeeper', 'Judo', 'Rowing',
      'Climbing', 'Horse Riding', 'Formula 1', 'Sailing', 'Billiards', 'Treadmill', 'Dumbbell', 'Halftime', 'Red Card', 'Diving',
      'Relay Race', 'Cheerleader'
    ],
    [Difficulty.HARD]: [
      'Triathlon', 'Gymnastics', 'Fencing', 'Cricket', 'Rugby', 'Marathon',
      'Archery', 'Water Polo', 'Curling', 'Bobsleigh', 'Javelin', 'Pole Vault', 'Decathlon', 'Sumo', 'Synchronized Swimming', 'Handball',
      'Squash', 'Kitesurfing', 'Parkour', 'Bungee Jumping', 'Paragliding', 'CrossFit', 'Photo Finish', 'Offside', 'Hat-Trick', 'Tour de France',
      'Doping', 'Personal Trainer'
    ]
  },
  tech: {
    [Difficulty.EASY]: [
      'Phone', 'Computer', 'Robot', 'Game', 'App', 'Internet', 'Wifi',
      'Tablet', 'Printer', 'Selfie', 'Password', 'Website', 'Google', 'YouTube', 'Drone', 'Photo', 'Emoji',
      'Message', 'Electric Car', 'Smartwatch', 'Download', 'Alarm', 'Button'
    ],
    [Difficulty.MEDIUM]: [
      'Keyboard', 'Mouse', 'Screen', 'Battery', 'Charger', 'Email', 'Text',
      'Bluetooth', 'GPS', 'USB Stick', 'Instagram', 'WhatsApp', 'Virus', 'Hacker', 'Webcam', 'Projector', 'Spam',
      'Podcast', 'Screenshot', 'Cloud Storage', 'Touchscreen', 'QR Code', 'Router', 'Hashtag', 'Influencer', 'Airplane Mode', 'Online Shopping',
      'Dating App', 'Wikipedia'
    ],
    [Difficulty.HARD]: [
      'Algorithm', 'Server', 'Database', 'Encryption', 'Blockchain', 'Artificial Intelligence',
      'Virtual Reality', 'Bitcoin', 'Firewall', 'Open Source', 'Processor', 'Microchip', 'Programming', '3D Printer', 'Fingerprint Scanner', 'Facial Recognition',
      'Self-Driving Car', 'Chatbot', 'Captcha', 'Phishing', 'Deepfake', 'Satellite', 'Solar Panel', 'Software Bug', 'Autocorrect', 'Dark Mode'
    ]
  },
  jobs: {
    [Difficulty.EASY]: [
      'Doctor', 'Police', 'Firefighter', 'Chef', 'Farmer', 'Pilot', 'Artist',
      'Baker', 'Waiter', 'Hairdresser', 'Taxi Driver', 'Cleaner', 'Gardener', 'Painter', 'Builder', 'Photographer', 'Mechanic',
      'Babysitter', 'Clown', 'Dancer', 'Mailman', 'Model', 'Cashier', 'Sailor', 'Soldier'
    ],
    [Difficulty.MEDIUM]: [
      'Engineer', 'Lawyer', 'Scientist', 'Writer', 'Actor', 'Nurse', 'Dentist',
      'Plumber', 'Electrician', 'Carpenter', 'Butcher', 'Accountant', 'Bartender', 'Judge', 'Secretary', 'Flight Attendant', 'Security Guard',
      'Lifeguard', 'Tour Guide', 'Real Estate Agent', 'Programmer', 'Receptionist', 'Tailor', 'Veterinarian', 'Pharmacist', 'Magician', 'Comedian',
      'Truck Driver', 'Translator', 'Librarian'
    ],
    [Difficulty.HARD]: [
      'Astronaut', 'Architect', 'Psychologist', 'Politician', 'Journalist', 'Archaeologist',
      'Surgeon', 'Diplomat', 'Undertaker', 'Sommelier', 'Auctioneer', 'Beekeeper', 'Stockbroker', 'Air Traffic Controller', 'Private Investigator', 'Bodyguard',
      'Interior Designer', 'Tattoo Artist', 'Paramedic', 'Blacksmith', 'Zookeeper', 'Ghostwriter', 'Wedding Planner', 'Fortune Teller', 'Taxidermist', 'Matchmaker',
      'Locksmith', 'Movie Critic'
    ]
  },
  places: {
    [Difficulty.EASY]: [
      'Home', 'Park', 'School', 'Store', 'Zoo', 'Beach', 'Farm',
      'Kitchen', 'Bathroom', 'Garden', 'Supermarket', 'Street', 'Bridge', 'Church', 'Swimming Pool', 'Bakery', 'Pharmacy',
      'Bus Stop', 'Train Station', 'Garage', 'Bedroom', 'Office', 'Balcony', 'Market'
    ],
    [Difficulty.MEDIUM]: [
      'Airport', 'Hospital', 'Library', 'Museum', 'Cinema', 'Restaurant', 'Hotel',
      'Bank', 'Casino', 'Nightclub', 'Prison', 'Gas Station', 'Post Office', 'Theater', 'Amusement Park', 'Aquarium', 'Police Station',
      'Campsite', 'Parking Lot', 'Elevator', 'Basement', 'Harbor', 'Hair Salon', 'Coffee Shop', 'Shopping Mall', 'Cemetery', 'Circus',
      'Spa'
    ],
    [Difficulty.HARD]: [
      'University', 'Cathedral', 'Stadium', 'Skyscraper', 'Observatory', 'Laboratory',
      'Embassy', 'Lighthouse', 'Courtroom', 'Monastery', 'Mosque', 'Vineyard', 'Shipyard', 'Power Plant', 'Space Station', 'Submarine',
      'Cruise Ship', 'Oil Rig', 'Opera House', 'Art Gallery', 'Greenhouse', 'Waiting Room', 'Escape Room', 'Flea Market', 'Ski Resort', 'Haunted House',
      'Junkyard', 'Duty-Free Shop'
    ]
  },
  fantasy: {
    [Difficulty.EASY]: [
      'Dragon', 'Magic', 'King', 'Queen', 'Ghost', 'Witch', 'Giant',
      'Prince', 'Princess', 'Fairy Tale', 'Magic Wand', 'Santa Claus', 'Tooth Fairy', 'Cinderella', 'Peter Pan', 'Snow White', 'Superpower',
      'Broomstick', 'Flying Carpet', 'Treasure Chest', 'Troll', 'Angel', 'Pinocchio'
    ],
    [Difficulty.MEDIUM]: [
      'Wizard', 'Elf', 'Fairy', 'Castle', 'Potion', 'Monster', 'Unicorn',
      'Dwarf', 'Goblin', 'Ogre', 'Curse', 'Spell', 'Crystal Ball', 'Magic Lamp', 'Gandalf', 'Hobbit', 'Pegasus',
      'Cyclops', 'Medusa', 'Minotaur', 'Gnome', 'Enchanted Forest', 'Time Travel', 'Shapeshifter', 'Zeus', 'Thor', 'Dracula',
      'Frankenstein', 'Hogwarts', 'Invisibility Cloak', 'Bigfoot'
    ],
    [Difficulty.HARD]: [
      'Phoenix', 'Werewolf', 'Vampire', 'Sorcerer', 'Dungeon', 'Mermaid', 'Centaur',
      'Kraken', 'Griffin', 'Basilisk', 'Banshee', 'Necromancer', 'Gargoyle', 'Alchemist', 'Prophecy', 'Excalibur', 'Holy Grail',
      'Atlantis', 'Loch Ness Monster', 'Yeti', 'Hydra', 'Cerberus', 'Narnia', 'Middle-earth', 'Poltergeist', 'Parallel Universe', 'Leprechaun',
      'Golem', 'Oracle', 'Elixir'
    ]
  },
  nature: {
    [Difficulty.EASY]: [
      'Sun', 'Moon', 'Star', 'Tree', 'Flower', 'Rain', 'Snow',
      'Grass', 'Leaf', 'Stone', 'Sand', 'Sky', 'Wave', 'Rose', 'Hill', 'Storm', 'Mud',
      'Seed', 'Winter', 'Summer', 'Autumn', 'Lightning', 'Sunset', 'Root', 'Shell', 'Puddle'
    ],
    [Difficulty.MEDIUM]: [
      'Forest', 'Jungle', 'River', 'Lake', 'Volcano', 'Cloud', 'Wind',
      'Cactus', 'Sunflower', 'Bamboo', 'Palm Tree', 'Fog', 'Earthquake', 'Cliff', 'Valley', 'Swamp', 'Coral Reef',
      'Iceberg', 'Avalanche', 'Thunder', 'Pine Cone', 'Tulip', 'Oak', 'Moss', 'Pond', 'Sunrise', 'Full Moon',
      'Heatwave', 'Shooting Star', 'Bird Nest', 'Quicksand', 'Meadow', 'Hail'
    ],
    [Difficulty.HARD]: [
      'Tornado', 'Hurricane', 'Waterfall', 'Canyon', 'Glacier', 'Ecosystem',
      'Northern Lights', 'Geyser', 'Lagoon', 'Fjord', 'Savanna', 'Tundra', 'Delta', 'Oasis', 'Stalactite', 'Monsoon',
      'Tsunami', 'Mangrove', 'Sand Dune', 'Permafrost', 'Hibernation', 'Migration', 'Pollination', 'Bonsai', 'Venus Flytrap', 'Orchid',
      'Eucalyptus', 'Erosion', 'Hot Spring', 'Archipelago', 'Drought'
    ]
  },
  colors: {
    [Difficulty.EASY]: [
      'Red', 'Blue', 'Green', 'Yellow', 'Orange', 'Purple', 'Pink',
      'Navy Blue', 'Sky Blue', 'Baby Blue', 'Lime Green', 'Hot Pink'
    ],
    [Difficulty.MEDIUM]: [
      'Black', 'White', 'Gray', 'Brown', 'Gold', 'Silver', 'Rainbow',
      'Cream', 'Peach', 'Mint', 'Olive', 'Coral', 'Bronze', 'Copper', 'Lavender', 'Neon', 'Blonde',
      'Lilac', 'Salmon', 'Khaki', 'Emerald', 'Transparent', 'Camouflage', 'Ruby'
    ],
    [Difficulty.HARD]: [
      'Turquoise', 'Magenta', 'Cyan', 'Indigo', 'Violet', 'Beige', 'Maroon',
      'Burgundy', 'Teal', 'Crimson', 'Scarlet', 'Fuchsia', 'Mauve', 'Ochre', 'Charcoal', 'Ivory', 'Amber',
      'Sapphire', 'Jade', 'Aquamarine', 'Terracotta', 'Sepia', 'Champagne', 'Ultraviolet', 'Monochrome'
    ]
  },
  history: {
    [Difficulty.EASY]: [
      'War', 'King', 'Queen', 'Pyramid', 'Castle', 'Viking', 'Knight',
      'Pirate', 'Caveman', 'Sword', 'Crown', 'Cowboy', 'Mummy', 'Treasure', 'Cannon', 'Shield', 'Statue',
      'Cave', 'Carriage', 'Bow and Arrow', 'Ancient Egypt'
    ],
    [Difficulty.MEDIUM]: [
      'Revolution', 'Empire', 'Pharaoh', 'Samurai', 'Gladiator', 'Discovery',
      'Colosseum', 'Cleopatra', 'Napoleon', 'Julius Caesar', 'Christopher Columbus', 'Berlin Wall', 'Cold War', 'Moon Landing', 'Stone Age', 'Middle Ages',
      'Armor', 'Eiffel Tower', 'Great Wall of China', 'Sphinx', 'Ninja', 'Emperor', 'Steam Engine', 'Trojan Horse', 'Leonardo da Vinci', 'Plague'
    ],
    [Difficulty.HARD]: [
      'Renaissance', 'Industrial', 'Colonialism', 'Dynasty', 'Inquisition',
      'Ottoman Empire', 'Crusades', 'French Revolution', 'Stonehenge', 'Pompeii', 'Hieroglyphs', 'Rosetta Stone', 'Genghis Khan', 'Alexander the Great', 'Joan of Arc',
      'Marco Polo', 'Magna Carta', 'Aqueduct', 'Catapult', 'Feudalism', 'Prohibition', 'Gold Rush', 'Terracotta Army', 'Enigma Machine', 'Great Depression'
    ]
  },
  science: {
    [Difficulty.EASY]: [
      'Space', 'Atom', 'Cell', 'Planet', 'Magnet', 'Gravity',
      'Rocket', 'Brain', 'Blood', 'Heart', 'Skeleton', 'Oxygen', 'Light', 'Electricity', 'Experiment', 'Ice',
      'Fire', 'Earth', 'Mars', 'Weather', 'Temperature', 'Test Tube', 'Sound', 'Teeth'
    ],
    [Difficulty.MEDIUM]: [
      'DNA', 'Bacteria', 'Galaxy', 'Fossil', 'Energy', 'Chemical',
      'Evolution', 'Vaccine', 'Eclipse', 'Comet', 'Solar System', 'X-Ray', 'Laser', 'Radiation', 'Molecule', 'Carbon',
      'Hydrogen', 'Helium', 'Albert Einstein', 'Isaac Newton', 'Lungs', 'Immune System', 'Friction', 'Greenhouse Effect', 'Milky Way', 'Nuclear Power',
      'Mutation', 'Clone', 'Acid', 'Antibiotics'
    ],
    [Difficulty.HARD]: [
      'Quantum', 'Relativity', 'Photosynthesis', 'Neutron', 'Black Hole',
      'Big Bang', 'Supernova', 'Entropy', 'Antimatter', 'Plasma', 'Superconductor', 'Chromosome', 'Enzyme', 'Catalyst', 'Isotope',
      'Placebo', 'Symbiosis', 'Semiconductor', 'Viscosity', 'Turbulence', 'Osmosis', 'Light Year', 'String Theory', 'Dark Matter', 'Absolute Zero',
      'Wavelength', 'Metabolism', 'Particle Accelerator', 'Hologram'
    ]
  },
  gaming: {
    [Difficulty.EASY]: [
      'Mario', 'Controller', 'Level', 'Boss', 'Jump', 'Win',
      'Game Over', 'Pac-Man', 'Tetris', 'Sonic', 'Joystick', 'Coins', 'Extra Life', 'Player', 'Pause', 'Luigi',
      'Pikachu', 'High Score', 'PlayStation', 'Nintendo', 'Xbox', 'Angry Birds', 'Candy Crush', 'Racing Game'
    ],
    [Difficulty.MEDIUM]: [
      'Minecraft', 'Fortnite', 'Zelda', 'Console', 'Multiplayer', 'Quest',
      'The Sims', 'FIFA', 'Call of Duty', 'Grand Theft Auto', 'Roblox', 'Among Us', 'Pong', 'Space Invaders', 'Donkey Kong', 'Arcade',
      'Power-Up', 'Health Bar', 'Cheat Code', 'Checkpoint', 'Inventory', 'Wii', 'Guitar Hero', 'Street Fighter', 'Twitch', 'Battle Royale',
      'Crash Bandicoot'
    ],
    [Difficulty.HARD]: [
      'RPG', 'Speedrun', 'Hitbox', 'Glitch', 'Esports', 'NPC',
      'Easter Egg', 'Open World', 'Respawn', 'Lag', 'Side Quest', 'Loot Box', 'Final Boss', 'Tomb Raider', 'Elden Ring', 'World of Warcraft',
      'League of Legends', 'Counter-Strike', 'Mortal Kombat', 'Skill Tree', 'Character Creation', 'First-Person Shooter', 'Rage Quit', 'Leaderboard', 'Game Engine', 'Cutscene'
    ]
  },
  '90s': {
    [Difficulty.EASY]: [
      'VCR', 'Cassette', 'Discman', 'Tamagotchi', 'Titanic', 'Pokemon',
      'Spice Girls', 'Yo-Yo', 'CD', 'Furby', 'Barbie', 'Lego', 'Power Rangers', 'Home Alone', 'Roller Skates', 'Stickers',
      'MTV', 'Baywatch', 'Backstreet Boys', 'Britney Spears', 'Mr. Bean', 'Bubble Gum'
    ],
    [Difficulty.MEDIUM]: [
      'Dial-up', 'Beanie Baby', 'Gameboy', 'Friends', 'Nirvana',
      'Pager', 'Fax Machine', 'Phone Booth', 'Windows 95', 'Nokia', 'Answering Machine', 'Lava Lamp', 'Pulp Fiction', 'Forrest Gump', 'The Fresh Prince',
      'The X-Files', 'Seinfeld', 'Space Jam', 'Chat Room', 'Overhead Projector', 'Walkie-Talkie', 'Polaroid', 'Super Soaker', 'Nintendo 64', 'Teletubbies',
      'Sailor Moon'
    ],
    [Difficulty.HARD]: [
      'Y2K', 'Grunge', 'Macarena', 'Walkman', 'Floppy Disk',
      'Napster', 'Dolly the Sheep', 'Hubble Telescope', 'ICQ', 'AltaVista', 'Minesweeper', 'Screensaver', 'Clippy', 'GeoCities', 'Butterfly Clips',
      'Frosted Tips', 'Slap Bracelet', 'Mixtape', 'Bucket Hat', 'Platform Shoes', 'Dream Team', 'Twin Peaks', 'Trainspotting', 'Concorde', 'Boy Band'
    ]
  }
};
