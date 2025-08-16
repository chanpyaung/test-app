summary: Week 1 - Development Evironment Setup && Basics Node + React App

# Introduction
<!-- ------------------------ -->
## Overview
Duration: 1

In this codelab, you will learn how to install nodejs, nvm and start new project from scratch. And we will build the foundation of a fullstack web app using Node.js (backend) and React (frontend). This will be the base for a multi-week journey where we expand into a full-fledged application.

You’ll create:
- A monorepo with `frontend` and `backend` folders (in real world in some company it could be maintained by two different teams)
- A login API endpoint using Express
- A simple login form in React
- Authentication flow between frontend and backend

### What you'll learn

- Basic project setup for fullstack development
- Creating routes in Express
- Making API calls from React using `fetch`
- Managing form state in React
- Folder structure and Git basics (optional)

### Prerequisites

- Basic programming knowledge (variables, functions)
- Familiarity with JavaScript syntax

duration: 2-3 hours

# What you’ll build

By the end of this week, you'll have:

- A fullstack web app with:
  - Working login screen in React
  - Backend Express server with a login route
  - Simulated authentication using hardcoded credentials

## Setup Development Environment
Duration: 30

Node.js - [https://nodejs.org/en/download](https://nodejs.org/en/download)

Choosing the right version for your project and team have many factors.
Mostly, the developer community prefer to use LTS versions but that also depands on what others libs/components your team is using. Some dependancies required specific version of node, so team always have to find the right version that is compatible with most of the tools. 

NVM - Node Version Manager [https://github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm)

```bash
# Download and install nvm:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

# in lieu of restarting the shell
\. "$HOME/.nvm/nvm.sh"

# Download and install Node.js:
nvm install 22
nvm install 20

# Verify the Node.js version:
node -v # Should print "v22.18.0".

nvm current # Should print "v22.18.0".

# set default node version
nvm alias default 22
```

NPM - Node Package Manager [https://www.npmjs.com/](https://www.npmjs.com/)

NPM is default package manager for Node, which helps developer to add/remove required packages and dependencies.
There are also other packange managers out there for Node. 
- [Yarn](https://yarnpkg.com/)
- [pNpM](https://pnpm.io/)

```bash
# Verify npm version:
npm -v # Should print "10.9.3"

npm init -y
```

```JSON, package.json
{
  "name": "labs",
  "version": "1.0.0", // semantic versioning
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": ""
}
```

NPM scripts

```JSON, package.json
{
  "name": "labs",
  "version": "1.0.0", // semantic versioning
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "echo \"Running dev script\"",
    "build": "echo \"Running build script\"",
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "description": ""
}
```

## Setup Your Backend
Duration: 30

### Step 1: Create folder structure

```bash
mkdir fullstack-web-app
cd fullstack-web-app
mkdir backend
```

### Step 2: Initialize backend

We will install:
- express [https://expressjs.com/](https://expressjs.com/)
- cors, Node JS CORS middleware [https://www.npmjs.com/package/cors](https://www.npmjs.com/package/cors)
- dotenv, Loads environment variables from .env file [https://www.npmjs.com/package/dotenv](https://www.npmjs.com/package/dotenv)

```bash
cd backend
npm init -y
npm install express cors dotenv
npm install nodemon -g 
touch server.js
```

Add this to `server.js`:

```js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/info', (req, res) => {
  res.json({msg: "Express API"});
});

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));
```

Let's test our api server and update package.json for new script to run server.

```bash
npx nodemon index.js
```

```js package.json
"dev": "nodemon index.js"
```


### Step 3: Add another api end point with POST

```js

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'test@example.com' && password === '123456') {
    res.json({ message: 'Login successful', user: { name: 'Test User' } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

```

## Setup the Frontend
duration: 30

```bash
mkdir frontend
cd ../frontend
npm create vite@latest . -- --template react
npm install
```

Run the frontend:

```bash
npm run dev
```

### Create login form

In `src/pages/Login.jsx`:

```jsx
import { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage(`Welcome ${data.user.name}`);
    } else {
      setMessage(data.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '16px' }}>
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Email"
      style={{ width: '100%' }}
    />
  </div>
  <div style={{ marginBottom: '16px' }}>
    <input
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Password"
      style={{ width: '100%' }}
    />
  </div>
  <div style={{ marginBottom: '16px' }}>
    <button type="submit" style={{ width: '100%' }}>Login</button>
  </div>
  <p>{message}</p>
    </form>
  );
}

export default Login;
```

Then update `main.jsx` to render this Login Page instead of default App.

## TODO for Student

- read express js, react with vite official documentation

## Summary

This week you learned how to:

- Scaffold a fullstack project
- Create a simple Express backend
- Build a basic React login form
- Make API calls and handle responses
