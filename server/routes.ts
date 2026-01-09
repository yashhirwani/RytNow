import type { Express } from "express";
import { createServer, type Server } from "http";

const groups = new Map();
const messages = new Map();

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  groups.set("1", {
    _id: "1",
    name: "Badminton Squad",
    description: "Regular badminton players at XYZ court",
    category: "sports",
    createdBy: "user1",
    members: ["user1", "user2", "user3"],
    memberCount: 3,
    location: "Powai, Mumbai",
    avatar: "🏸",
    isActive: true,
    lastActivity: new Date(Date.now() - 2 * 60 * 1000),
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 1000)
  });

  groups.set("2", {
    _id: "2",
    name: "Ghatkopar Commuters",
    description: "Share rides and travel tips for daily commute",
    category: "travel",
    createdBy: "user2",
    members: ["user2", "user4", "user5", "user6"],
    memberCount: 4,
    location: "Ghatkopar, Mumbai",
    avatar: "🚗",
    isActive: true,
    lastActivity: new Date(Date.now() - 15 * 60 * 1000),
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 15 * 60 * 1000)
  });

  groups.set("3", {
    _id: "3",
    name: "Study Buddies - CA",
    description: "CA exam preparation group",
    category: "study",
    createdBy: "user3",
    members: ["user3", "user7", "user8"],
    memberCount: 3,
    location: "Andheri, Mumbai",
    avatar: "📚",
    isActive: true,
    lastActivity: new Date(Date.now() - 45 * 60 * 1000),
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 45 * 60 * 1000)
  });

  groups.set("4", {
    _id: "4",
    name: "Weekend Hikers",
    description: "Explore Mumbai's hiking trails every weekend",
    category: "travel",
    createdBy: "user4",
    members: ["user4", "user9"],
    memberCount: 2,
    location: "Various Locations",
    avatar: "🥾",
    isActive: false,
    lastActivity: new Date(Date.now() - 5 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 60 * 60 * 1000)
  });

  groups.set("5", {
    _id: "5",
    name: "Foodie Friends",
    description: "Discover new restaurants and food joints",
    category: "hangout",
    createdBy: "user5",
    members: ["user5", "user10", "user11", "user12", "user13"],
    memberCount: 5,
    location: "Bandra, Mumbai",
    avatar: "🍕",
    isActive: true,
    lastActivity: new Date(Date.now() - 20 * 60 * 1000),
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 20 * 60 * 1000)
  });

  groups.set("6", {
    _id: "6",
    name: "Cricket Squad",
    description: "Weekend cricket matches at Oval Maidan",
    category: "sports",
    createdBy: "user6",
    members: ["user6", "user14", "user15", "user16", "user17", "user18"],
    memberCount: 6,
    location: "Oval Maidan, Mumbai",
    avatar: "🏏",
    isActive: true,
    lastActivity: new Date(Date.now() - 10 * 60 * 1000),
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 10 * 60 * 1000)
  });

  groups.set("7", {
    _id: "7",
    name: "Photography Club",
    description: "Capture Mumbai's beauty together",
    category: "hangout",
    createdBy: "user7",
    members: ["user7", "user19", "user20"],
    memberCount: 3,
    location: "Marine Drive, Mumbai",
    avatar: "📸",
    isActive: true,
    lastActivity: new Date(Date.now() - 30 * 60 * 1000),
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000)
  });

  groups.set("8", {
    _id: "8",
    name: "Yoga & Meditation",
    description: "Morning yoga sessions at Juhu Beach",
    category: "other",
    createdBy: "user8",
    members: ["user8", "user21", "user22", "user23"],
    memberCount: 4,
    location: "Juhu Beach, Mumbai",
    avatar: "🧘",
    isActive: true,
    lastActivity: new Date(Date.now() - 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 60 * 60 * 1000)
  });

  // Initialize dummy messages for each group
  messages.set("1", [
    {
      _id: "msg1_1",
      groupId: "1",
      userId: "user1",
      userName: "Riya Patel",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      content: "Hey everyone! Ready for today's game?",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg1_2",
      groupId: "1",
      userId: "user2",
      userName: "Amit Singh",
      userAvatar: "https://i.pravatar.cc/150?img=2",
      content: "Yes! Court is booked for 6 PM. Don't forget your rackets!",
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg1_3",
      groupId: "1",
      userId: "user3",
      userName: "Priya Sharma",
      userAvatar: "https://i.pravatar.cc/150?img=3",
      content: "I'll bring the shuttlecocks. See you all there!",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: "text"
    }
  ]);

  messages.set("2", [
    {
      _id: "msg2_1",
      groupId: "2",
      userId: "user2",
      userName: "Amit Kumar",
      userAvatar: "https://i.pravatar.cc/150?img=4",
      content: "Anyone traveling from Ghatkopar to Andheri around 9 AM?",
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg2_2",
      groupId: "2",
      userId: "user4",
      userName: "Sneha Gupta",
      userAvatar: "https://i.pravatar.cc/150?img=5",
      content: "I can share an auto! Let's meet at the station.",
      timestamp: new Date(Date.now() - 40 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg2_3",
      groupId: "2",
      userId: "user5",
      userName: "Rahul Jain",
      userAvatar: "https://i.pravatar.cc/150?img=6",
      content: "Thanks! That works perfectly for me too.",
      timestamp: new Date(Date.now() - 35 * 60 * 1000),
      type: "text"
    }
  ]);

  messages.set("3", [
    {
      _id: "msg3_1",
      groupId: "3",
      userId: "user3",
      userName: "Kavya Reddy",
      userAvatar: "https://i.pravatar.cc/150?img=7",
      content: "Study session this Saturday at 10 AM. Who's in?",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg3_2",
      groupId: "3",
      userId: "user7",
      userName: "Ankit Verma",
      userAvatar: "https://i.pravatar.cc/150?img=8",
      content: "Count me in! I need help with Financial Reporting.",
      timestamp: new Date(Date.now() - 90 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg3_3",
      groupId: "3",
      userId: "user8",
      userName: "Pooja Singh",
      userAvatar: "https://i.pravatar.cc/150?img=9",
      content: "Perfect! I'll bring my notes on Audit & Assurance.",
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      type: "text"
    }
  ]);

  messages.set("4", [
    {
      _id: "msg4_1",
      groupId: "4",
      userId: "user4",
      userName: "Vikram Patel",
      userAvatar: "https://i.pravatar.cc/150?img=10",
      content: "Planning a trek to Lohagad this weekend. Anyone interested?",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg4_2",
      groupId: "4",
      userId: "user9",
      userName: "Meera Shah",
      userAvatar: "https://i.pravatar.cc/150?img=11",
      content: "That sounds amazing! What time should we start?",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      type: "text"
    }
  ]);

  messages.set("5", [
    {
      _id: "msg5_1",
      groupId: "5",
      userId: "user5",
      userName: "Aarav Mehta",
      userAvatar: "https://i.pravatar.cc/150?img=12",
      content: "Found this amazing new restaurant in Bandra! Who wants to try?",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg5_2",
      groupId: "5",
      userId: "user10",
      userName: "Sanya Kapoor",
      userAvatar: "https://i.pravatar.cc/150?img=13",
      content: "I'm always up for good food! What cuisine?",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg5_3",
      groupId: "5",
      userId: "user11",
      userName: "Rohan Desai",
      userAvatar: "https://i.pravatar.cc/150?img=14",
      content: "Count me in! Let's go this evening.",
      timestamp: new Date(Date.now() - 90 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg5_4",
      groupId: "5",
      userId: "user12",
      userName: "Ishita Joshi",
      userAvatar: "https://i.pravatar.cc/150?img=15",
      content: "Should we make a reservation? How many people?",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      type: "text"
    }
  ]);

  messages.set("6", [
    {
      _id: "msg6_1",
      groupId: "6",
      userId: "user6",
      userName: "Arjun Nair",
      userAvatar: "https://i.pravatar.cc/150?img=16",
      content: "Match tomorrow at 7 AM. Bring your own kit!",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg6_2",
      groupId: "6",
      userId: "user14",
      userName: "Karthik Kumar",
      userAvatar: "https://i.pravatar.cc/150?img=17",
      content: "Perfect! I'll be the wicket keeper this time.",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg6_3",
      groupId: "6",
      userId: "user15",
      userName: "Vishal Singh",
      userAvatar: "https://i.pravatar.cc/150?img=18",
      content: "I'll bring the stumps and ball. See you all tomorrow!",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      type: "text"
    }
  ]);

  messages.set("7", [
    {
      _id: "msg7_1",
      groupId: "7",
      userId: "user7",
      userName: "Nisha Agarwal",
      userAvatar: "https://i.pravatar.cc/150?img=19",
      content: "Golden hour shoot at Marine Drive this Sunday?",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg7_2",
      groupId: "7",
      userId: "user19",
      userName: "Dev Sharma",
      userAvatar: "https://i.pravatar.cc/150?img=20",
      content: "Absolutely! I'll bring my DSLR and tripod.",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg7_3",
      groupId: "7",
      userId: "user20",
      userName: "Tara Malhotra",
      userAvatar: "https://i.pravatar.cc/150?img=21",
      content: "Can't wait! The sunset views will be incredible.",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      type: "text"
    }
  ]);

  messages.set("8", [
    {
      _id: "msg8_1",
      groupId: "8",
      userId: "user8",
      userName: "Divya Iyer",
      userAvatar: "https://i.pravatar.cc/150?img=22",
      content: "Morning session at 6 AM tomorrow. Beach will be peaceful!",
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg8_2",
      groupId: "8",
      userId: "user21",
      userName: "Harsh Gupta",
      userAvatar: "https://i.pravatar.cc/150?img=23",
      content: "I'll be there! Should I bring yoga mats for everyone?",
      timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg8_3",
      groupId: "8",
      userId: "user22",
      userName: "Ritu Das",
      userAvatar: "https://i.pravatar.cc/150?img=24",
      content: "That would be great! I'll handle the meditation music.",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      type: "text"
    },
    {
      _id: "msg8_4",
      groupId: "8",
      userId: "user23",
      userName: "Aditya Rao",
      userAvatar: "https://i.pravatar.cc/150?img=25",
      content: "Looking forward to it! This will be so refreshing.",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      type: "text"
    }
  ]);

  app.get("/api/test", (req, res) => {
    res.json({ message: "RytNow MERN API is running!" });
  });

  app.post("/api/auth/signup", async (req, res) => {
    const { name, email, password } = req.body;
    res.status(201).json({ 
      message: "Signup successful",
      token: "demo-token-" + Date.now(),
      user: { _id: "demo-id", name, email, interests: [] }
    });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    res.json({ 
      message: "Login successful",
      token: "demo-token-" + Date.now(),
      user: { _id: "demo-id", name: "Demo User", email, interests: [] }
    });
  });

  app.get("/api/groups", async (req, res) => {
    const allGroups = Array.from(groups.values());
    res.json(allGroups);
  });

  app.get("/api/groups/:groupId", async (req, res) => {
    const { groupId } = req.params;
    const group = groups.get(groupId);
    
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    
    res.json(group);
  });

  app.get("/api/groups/:groupId/messages", async (req, res) => {
    const { groupId } = req.params;
    const groupMessages = messages.get(groupId) || [];
    res.json(groupMessages);
  });

  return httpServer;
}
