# CopyPaste

## Summary

CopyPaste is a free, enhanced pastebin‑style service that lets users share text snippets with expiration controls, syntax highlighting, and community voting.  
Anonymous users can create time‑limited pastes. Registered users can make never‑expiring pastes, add writer notes, enable public view counters, and upvote/downvote any paste (votes influence the retention policy).  
Built with Node.js, Express, MongoDB + Mongoose, and fully responsive frontend.

## Status
🚧 **Work in progress** – Not finished. Feel free to contribute, report issues, or suggest features!

## Features

- Create pastes with content, language tag (syntax highlighting using Prism.js – may be replaced due to dark mode issues)
- Expiration: 10 minutes, 1 hour, 1 day, 1 week, or **Never** (registered users only)
- Password protection & one‑time use (self‑destruct after first view)
- Registered users: writer notes, public view counter toggle
- Voting (upvote/downvote) – affects paste retention policy (configurable by operator)
- View counter increments on **every page refresh** (no duplicate check)
- Text direction: Default, LTR, RTL
- Real‑time character/word/line counter
- Fully responsive (Bootstrap + Font Awesome + Bootstrap Icons)

## Technologies & Languages Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, express‑session
- **Frontend**: EJS, Bootstrap 5.3, Bootstrap Icons, Font Awesome, Prism.js (temporary)
- **Languages**: JavaScript, HTML5, CSS3, EJS
- **Config**: dotenv (see `.env` for `APPLICATION_NAME`, `DATABASE_NAME`, `SESSION_SECRET`, etc.)

## Installation
1. Install dependencies: `npm install`
2. Start MongoDB Server
3. Rename `.env.example` or Make `.env` and create/change variables.
4. Start the app: `node app.js`