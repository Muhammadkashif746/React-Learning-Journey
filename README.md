# ⚛️ React Journey: From JSX to Custom Hooks

A beginner-friendly React learning app with 12 interactive lessons and a portfolio page. Built with AI assistance as part of my React learning.

🌐 **Live Demo:** [react-first-week-six.vercel.app]
💻 **Repository:** [https://github.com/Muhammadkashif746/React-Learning-Journey.git]

## ✨ Features

- 📘 Short theory in simple English
- ⚡ A live demo in every lesson
- 🔍 The source code behind each demo
- 💻 Commented code examples with a copy button
- ⚠️ A common mistake and a better approach
- 📝 A practice task in every lesson
- 📱 Layout designed for desktop and mobile
- 👤 A portfolio page

## 📚 Lessons

| # | Topic | Demo |
|---|-------|------|
| 1 | JSX | Values inside markup |
| 2 | Components & Props | Reusable skill cards |
| 3 | Events | Click and input handlers |
| 4 | useState | Counter |
| 5 | Lists & Conditions | Task list |
| 6 | Forms | Email validation |
| 7 | useEffect | Timer with cleanup |
| 8 | useRef | Input focus and click tracking |
| 9 | useContext | Theme toggle |
| 10 | useReducer | Simple cart |
| 11 | useMemo & useCallback | Product search |
| 12 | Custom Hooks | `useFetch` and `useLocalStorage` |

## 🎯 How to Learn

1. Read the concept.
2. Try the live demo.
3. Study the demo source and code examples.
4. Review the common mistake.
5. Complete the practice task in your own copy of the code.

## 🛠️ Tech Stack

React 19, Vite, JavaScript, CSS, Oxlint

## 🚀 Run Locally

You need Node.js 20.19+ or 22.12+.

Clone this repository, open the folder containing `package.json`, then run:

```bash
npm install
npm run dev
```

Open the local link shown in the terminal. The user data demo in Lesson 12 needs an internet connection (it uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/)).

## 📦 Build for Production

```bash
npm run build
npm run preview
```

The production files are created in the `dist` folder.

## 📁 Project Structure

```text
src/
├── lessons/          # 12 lesson demos
├── hooks/            # useFetch, useLocalStorage
├── App.jsx           # navigation
├── Lesson.jsx        # lesson page layout
├── CodeBlock.jsx     # code block with copy button
├── lessonContent.js  # theory, examples and practice tasks
├── Portfolio.jsx     # portfolio page
├── main.jsx          # app entry point
└── style.css         # app styles
```

## 🔮 Next Steps

- [ ] Add more practice exercises
- [ ] Save lesson progress
- [ ] Add React Router
- [ ] Build more React projects

## 🤝 Feedback

Suggestions are welcome. Open an issue in this repository to share your feedback.