import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/user.js";
import Post from "./models/post.js";
import connectDB from "./config/db.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear old data
    await User.deleteMany();
    await Post.deleteMany();

    console.log("🗑️ Old data cleared");

    // Create sample users
    const hashedPassword = await bcrypt.hash("password123", 10);
    const users = await User.insertMany([
      {
        username: "Alice",
        email: "alice@example.com",
        password: hashedPassword,
      },
      {
        username: "Bob",
        email: "bob@example.com",
        password: hashedPassword,
      },
    ]);

    console.log("✅ Users added");

    // Create sample posts with longer content
    const posts = await Post.insertMany([
      {
        title: "My First Blog Journey",
        content: `This is my very first blog post! 
        Starting something new is always exciting and a little intimidating at the same time. 
        Blogging allows me to share my thoughts, experiences, and knowledge with the world. 
        I believe writing consistently not only helps improve communication skills but also keeps 
        track of my journey and growth. In this blog, I will be sharing lessons I learn from coding, 
        technology trends, and a bit of my personal reflections on productivity and self-improvement. 
        Stick around, because this is just the beginning!`,
        author: users[0]._id,
      },
      {
        title: "10 Node.js Tips for Beginners",
        content: `Node.js is one of the most powerful and popular JavaScript runtimes today. 
        Here are some tips I’ve learned along the way:
        1. Always handle asynchronous operations with try/catch or error-handling middleware. 
        2. Use environment variables instead of hardcoding secrets. 
        3. Structure your project well: separate routes, controllers, and models. 
        4. Use async/await for cleaner code rather than deeply nested callbacks. 
        5. Validate input data before processing to avoid unnecessary crashes.
        6. Implement logging (e.g., with Winston or Morgan) to debug production issues.
        7. Keep dependencies updated but test before deploying.
        8. Use Nodemon for development to auto-restart your server.
        9. Learn about clustering if you expect high traffic.
        10. Always write tests — even basic ones — to ensure your code works as expected.
        With these practices, your Node.js journey will be much smoother!`,
        author: users[1]._id,
      },
      {
        title: "React Tricks for Smarter Development",
        content: `React has changed the way developers build user interfaces. 
        Over time, I’ve collected a few tricks that make React development more effective:
        - Use functional components with hooks instead of class components whenever possible. 
        - Keep components small and focused on a single responsibility. 
        - Use React DevTools to debug component rendering issues. 
        - Memoize expensive operations with useMemo and prevent unnecessary re-renders with React.memo. 
        - Lift state up only when needed; avoid global state unless truly necessary.
        - Use context wisely; don’t overuse it when props would suffice.
        - Always define PropTypes or use TypeScript for better type safety.
        - Break down UI into reusable components — it saves a lot of time later.
        - Use CSS modules or styled-components to avoid style conflicts.
        React is powerful, but with great power comes responsibility — keep your apps maintainable and clean!`,
        author: users[0]._id,
      },
      {
        title: "Why Blogging Improves Your Coding Skills",
        content: `Many developers underestimate the power of writing. 
        Blogging forces you to articulate your thoughts clearly, which indirectly improves your coding skills. 
        When you explain concepts like closures, async/await, or React hooks to an audience, 
        you begin to understand them more deeply yourself. 
        Blogging also helps in creating a portfolio of your knowledge, which is useful for jobs and networking. 
        Employers love seeing candidates who not only know how to code but also can communicate effectively. 
        Additionally, sharing your journey inspires beginners and helps you give back to the community. 
        So, if you’re a developer, don’t hesitate — start blogging today!`,
        author: users[1]._id,
      },
      {
        title: "The Future of JavaScript",
        content: `JavaScript has evolved drastically over the years, 
        from being a simple scripting language to powering entire ecosystems with Node.js, React, and more. 
        Features like ES6 classes, async/await, optional chaining, and ES modules have made development 
        much cleaner and more efficient. In the future, I see JavaScript growing even stronger with 
        improvements in performance, WebAssembly integration, and AI-powered tools that make coding smarter. 
        As browsers and frameworks evolve, developers must continuously learn and adapt. 
        The best part about JavaScript? It’s everywhere — frontend, backend, mobile, desktop, IoT, and even machine learning. 
        If you’re learning JavaScript today, you’re investing in a skill that will stay relevant for decades!`,
        author: users[0]._id,
      },
    ]);

    console.log("✅ Posts added");

    console.log("🌱 Database seeding complete!");
    process.exit();
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
};

seedData();
