# ZenFlow – Open Source Code Sharing Platform



ZenFlow is a modern, open-source platform where developers can share, discover, and collaborate on code projects. Built with Firebase for authentication, database, and hosting, ZenFlow is designed for coders, students, and professionals to learn, contribute, and grow together.


---

🌍 Live Demo

https://zen-flow-gamma.vercel.app


---

✨ Features

Open Source Collaboration – Upload and share projects publicly.

Powerful Search & Filtering – Find code by tags, language, or author.

User Profiles – Showcase skills, contributions, and projects.

Real-Time Updates – Powered by Firebase Firestore.

Authentication – Secure login via Firebase Auth (Email, Google, GitHub).

Community Driven – Star, comment, and collaborate on code snippets.



---

🛠 Tech Stack

Frontend: Next.js, Tailwind CSS, Framer Motion

Backend / Database: Firebase Firestore

Authentication: Firebase Auth (Google/GitHub/Email)

Storage: Firebase Storage (for project files & images)

Hosting: Vercel (Frontend) + Firebase (Backend)



---

📥 Installation

1. Clone the Repository

git clone https://github.com/yourusername/zenflow.git
cd zenflow

2. Install Dependencies

npm install

3. Set Up Firebase

1. Go to Firebase Console and create a project.


2. Enable Authentication (Google, GitHub, or Email/Password).


3. Enable Firestore Database (in production mode or test mode).


4. Enable Firebase Storage.


5. Get your Firebase config from Project Settings > General > SDK Setup.



Create a .env.local file and add:

NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-storage-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

4. Run Locally

npm run dev

Your app will be live at http://localhost:3000


---

📜 License

ZenFlow is released under the MIT License – free to use, modify, and distribute.


---

🤝 Contributing

We welcome contributions!

1. Fork the repository


2. Create a new branch (feature/your-feature)


3. Commit your changes


4. Submit a pull request




---

🌐 Connect with Us

Instagram: @taimiyaamjad

GitHub: https://github.com/taimiyaamjad



---

⭐ Support ZenFlow

If you like this project, star the repository and share it with the world!
