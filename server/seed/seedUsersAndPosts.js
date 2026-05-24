const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const User = require("../models/User");
const Post = require("../models/Post");

// Load env variables
dotenv.config({ path: path.join(__dirname, "../.env") });

const demoUsers = [
    {
        name: "Alex Morgan",
        email: "alex@connectly.com",
        password: "123456",
        bio: "Senior Software Engineer @Google | Passionate about React, Node.js, and Cloud Architecture.",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
        location: "San Francisco, CA",
        followers: [],
        following: [],
    },
    {
        name: "Jessica Chen",
        email: "jessica@connectly.com",
        password: "123456",
        bio: "UI/UX Designer | Crafting beautiful, user-centered digital experiences. Design is not just what it looks like.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
        location: "Seattle, WA",
        followers: [],
        following: [],
    },
    {
        name: "David Smith",
        email: "david@connectly.com",
        password: "123456",
        bio: "Product Manager at TechCorp | Turning complex user requirements into elegant products.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
        location: "Austin, TX",
        followers: [],
        following: [],
    },
    {
        name: "Sarah Jenkins",
        email: "sarah@connectly.com",
        password: "123456",
        bio: "Developer Advocate @AWS | Writing blogs, speaking at conferences, and building open-source projects.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
        location: "London, UK",
        followers: [],
        following: [],
    },
    {
        name: "Michael Brown",
        email: "michael@connectly.com",
        password: "123456",
        bio: "Data Scientist | Machine Learning Practitioner. Deep Learning, NLP, and Big Data enthusiast.",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
        location: "Boston, MA",
        followers: [],
        following: [],
    },
    {
        name: "Emily Davis",
        email: "emily@connectly.com",
        password: "123456",
        bio: "Content Creator & Tech Blogger | Helping developers learn coding step-by-step.",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
        location: "New York, NY",
        followers: [],
        following: [],
    },
    {
        name: "James Wilson",
        email: "james@connectly.com",
        password: "123456",
        bio: "Full Stack Developer | Building scalable web apps with MERN stack. Coffee lover and runner.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
        location: "Chicago, IL",
        followers: [],
        following: [],
    },
    {
        name: "Sophia Martinez",
        email: "sophia@connectly.com",
        password: "123456",
        bio: "Mobile App Developer (Flutter/Swift) | Transforming designs into smooth, high-performing apps.",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
        location: "Miami, FL",
        followers: [],
        following: [],
    },
];

const postTemplates = [
    {
        content: "Just launched a new open-source portfolio template built with Next.js and Tailwind CSS! Feel free to check it out and let me know your thoughts.",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Excited to share that I have passed the AWS Certified Solutions Architect exam today! Months of preparation finally paid off. 🚀",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Spent my morning designing a dark mode landing page concept. What's your preference? Dark mode 🌑 or Light mode ☀️?",
        image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Here are 5 tips to write cleaner React code:\n1. Keep components small\n2. Use custom hooks\n3. Memoize when necessary\n4. Avoid inline styles\n5. Destructure props early.",
        image: "",
    },
    {
        content: "Beautiful sunrise in Seattle this morning. Perfect way to start a day of coding. ☕🌅",
        image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Does anyone else find SQL queries relaxing? Or is it just me? Analyzing data sets is the best part of my job.",
        image: "",
    },
    {
        content: "Just published a comprehensive guide to understanding JWT Authentication. Check out the link in my bio to read it!",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Attended a developer meetup today in SF. It's so refreshing to connect with people in person and discuss the future of Web3.",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Successfully migrated a legacy database to MongoDB Atlas. The scalability gains and query speed improvements are incredible.",
        image: "",
    },
    {
        content: "Spent the weekend building a simple Chatbot with OpenAI's API. It's amazing how much you can achieve in just a couple of hours.",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "A quick reminder to stretch and take breaks while coding. Your back and eyes will thank you later! 🧘‍♂️",
        image: "",
    },
    {
        content: "Working on a new Flutter package for smooth page transitions. Can't wait to share it with the community.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Why do programmers wear glasses? Because they can't C#! 😂 Hope everyone is having a productive week.",
        image: "",
    },
    {
        content: "Just started reading 'Clean Code' by Robert C. Martin. Highly recommend it to any developer wanting to level up their craft.",
        image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Exploring the new features of Node 20. The built-in test runner and .env file support are game changers.",
        image: "",
    },
    {
        content: "What is your absolute favorite VS Code extension that you cannot live without? Mine is GitLens.",
        image: "",
    },
    {
        content: "Designing an onboarding flow for a mobile health app. Micro-interactions can make a huge difference in user engagement.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Had a great brainstorming session with my product team. Excited about the roadmap for Q3 and Q4!",
        image: "",
    },
    {
        content: "Building responsive layouts doesn't have to be hard. CSS Grid and Flexbox are incredibly powerful once you master them.",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Currently studying system design architectures. Understanding load balancers, caching strategies, and message queues is crucial.",
        image: "",
    },
    {
        content: "Deploying our production app to Vercel today. The developer experience is absolutely top tier.",
        image: "",
    },
    {
        content: "Code review tip: Be constructive, not critical. Focus on the code, not the developer. 🤝",
        image: "",
    },
    {
        content: "Refactoring a massive monolithic service into smaller, manageable microservices. It's challenging but very rewarding.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&h=400&q=80",
    },
    {
        content: "Always write unit tests for your core business logic. Saves so much time debugging edge cases in production later.",
        image: "",
    },
    {
        content: "Coffee, code, music, repeat. That's my Saturday sorted. What are you building this weekend? 💻🎧",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&h=400&q=80",
    },
];

const commentTexts = [
    "Awesome post! Thanks for sharing this.",
    "Completely agree with this perspective.",
    "This is super helpful, bookmarking it!",
    "Wow, great work! Keep it up.",
    "Could you share the repo link or a blog post on this?",
    "AWS exams are tough, congratulations!",
    "Dark mode all the way! 😎",
    "Great tips, I've been doing React for years and still find myself forgetting these.",
    "What a beautiful view!",
    "This is pure gold. Thanks!",
    "Love the Unsplash images you use.",
    "Nice! Keep up the good work.",
];

const seedDB = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected successfully. Cleaning database...");

        // Delete existing data
        await User.deleteMany({});
        await Post.deleteMany({});
        console.log("Previous data wiped.");

        // Create Users
        console.log("Creating 8 demo users...");
        const users = await User.create(demoUsers);
        console.log(`Successfully created ${users.length} users.`);

        // Setup some followers relationships among them
        console.log("Setting up network relationships...");
        for (let i = 0; i < users.length; i++) {
            const currentUser = users[i];
            
            // Each user follows 2-4 other users
            const numToFollow = Math.floor(Math.random() * 3) + 2; 
            const indicesToFollow = new Set();
            
            while (indicesToFollow.size < numToFollow) {
                const randIndex = Math.floor(Math.random() * users.length);
                if (randIndex !== i) {
                    indicesToFollow.add(randIndex);
                }
            }

            for (const targetIndex of indicesToFollow) {
                const targetUser = users[targetIndex];
                currentUser.following.push(targetUser._id);
                targetUser.followers.push(currentUser._id);
            }
        }

        // Save followers/following changes
        await Promise.all(users.map(u => u.save()));
        console.log("Followers/following networks set up.");

        // Create Posts
        console.log("Creating 25+ demo posts with likes and comments...");
        const postsData = [];

        for (let i = 0; i < postTemplates.length; i++) {
            const template = postTemplates[i];
            
            // Select a random user as the author
            const author = users[Math.floor(Math.random() * users.length)];

            // Generate some random likes
            const numLikes = Math.floor(Math.random() * 5); // 0 to 4 likes
            const likedUsers = [];
            const likedIndices = new Set();
            while (likedIndices.size < numLikes) {
                const randIndex = Math.floor(Math.random() * users.length);
                likedIndices.add(randIndex);
            }
            for (const idx of likedIndices) {
                likedUsers.push(users[idx]._id);
            }

            // Generate some random comments
            const numComments = Math.floor(Math.random() * 4); // 0 to 3 comments
            const comments = [];
            for (let c = 0; c < numComments; c++) {
                const commenter = users[Math.floor(Math.random() * users.length)];
                const text = commentTexts[Math.floor(Math.random() * commentTexts.length)];
                comments.push({
                    user: commenter._id,
                    text: text,
                });
            }

            postsData.push({
                user: author._id,
                content: template.content,
                image: template.image,
                likes: likedUsers,
                comments: comments,
            });
        }

        await Post.create(postsData);
        console.log("Database seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDB();
