import type { Article } from './types';

export const articles: Article[] = [
  {
    slug: 'mastering-async-await-in-javascript',
    title: 'Mastering Async/Await in JavaScript',
    author: 'Jane Dev',
    publishedDate: '2023-10-26',
    tags: ['JavaScript', 'ES6', 'Async'],
    content: `
Async/await is a modern JavaScript feature that allows us to write asynchronous code that looks and behaves like synchronous code, making it easier to read and reason about.

### The Basics

At its core, async/await is built on top of Promises. An \`async\` function always returns a promise. If the function returns a value, the promise will be resolved with that value. If the function throws an exception, the promise will be rejected with that exception.

Here's a simple example:

\`\`\`javascript
async function getData() {
  // Simulate a network request
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('Some data from the server');
    }, 1000);
  });
}

async function main() {
  console.log('Fetching data...');
  const data = await getData();
  console.log(data); // 'Some data from the server'
}

main();
\`\`\`

### Error Handling

One of the great advantages of async/await is simplified error handling. You can use traditional \`try...catch\` blocks, just like with synchronous code.

\`\`\`javascript
async function fetchWithErrors() {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('Failed to fetch!'));
    }, 500);
  });
}

async function handleIt() {
  try {
    const data = await fetchWithErrors();
    console.log('This will not be logged.');
  } catch (error) {
    if (error instanceof Error) {
      console.error('Caught an error:', error.message);
    }
  }
}

handleIt();
\`\`\`
`,
  },
  {
    slug: 'getting-started-with-react-hooks',
    title: 'Getting Started with React Hooks',
    author: 'John Coder',
    publishedDate: '2023-11-15',
    tags: ['React', 'Hooks', 'State Management'],
    content: `
React Hooks, introduced in React 16.8, let you use state and other React features without writing a class. They are a fundamental part of modern React development.

### The \`useState\` Hook

The most common hook is \`useState\`. It lets you add React state to function components.

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

### The \`useEffect\` Hook

The Effect Hook, \`useEffect\`, lets you perform side effects in function components. Data fetching, setting up a subscription, and manually changing the DOM in React components are all examples of side effects.

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Cleanup function
    return () => clearInterval(intervalId);
  }, []); // Empty dependency array means this effect runs only once

  return <p>Timer: {seconds}s</p>;
}
\`\`\`

Hooks have revolutionized how we write React components, making them more concise and easier to understand.
`,
  },
  {
    slug: 'a-guide-to-tailwind-css',
    title: 'A Guide to Tailwind CSS',
    author: 'Alex Designer',
    publishedDate: '2024-01-05',
    tags: ['CSS', 'TailwindCSS', 'Styling'],
    content: `
Tailwind CSS is a utility-first CSS framework for rapidly building custom user interfaces. It's a highly customizable, low-level CSS framework that gives you all of the building blocks you need to build bespoke designs without any annoying opinionated styles you have to fight to override.

### Utility-First Fundamentals

Instead of pre-designed components, Tailwind provides low-level utility classes.

\`\`\`html
<div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md flex items-center space-x-4">
  <div class="shrink-0">
    <img class="h-12 w-12" src="/logo.svg" alt="ChitChat Logo">
  </div>
  <div>
    <div class="text-xl font-medium text-black">ChitChat</div>
    <p class="text-slate-500">You have a new message!</p>
  </div>
</div>
\`\`\`

This approach allows for building completely custom designs without writing a single line of custom CSS.

### Customization

Tailwind is designed for customization. You can configure everything from your color palette to your spacing scale in the \`tailwind.config.js\` file.

\`\`\`javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'zen-blue': '#87CEEB',
        'zen-dark': '#4682B4',
      },
    },
  },
}
\`\`\`
`,
  },
];
