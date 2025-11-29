## Overview

Demo project for WADV course 2025.

## Server
1. Install Ruby
2. Install dependencies 
```bash
cd server
bundle install
```
3. Run server
```bash
ruby app.rb
```

## Client

1. Install npm
2. Install dependencies
```bash
cd client
npm install
```
3. Run client
```bash
npm run dev
```

## Client Dependencies Overview
- **d3** for visualization
- **react** and **react-dom** for React
- **react-router-dom** since we have multiple pages

**postcss.config.js** and **tailwind.config.js** are required to 
have tailwind styles working. It is recomended to install 
Tailwind plugin for VS Code to get classes suggestions.

**vite.config.js** just load plugin for React.