# 🍞 Bun Learning Guide

A single-file tutorial showcasing Bun's most powerful features. Perfect for learning or as a quick reference!

[![Bun](https://img.shields.io/badge/Bun-%23000000.svg?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

## ✨ Features Covered

| Feature             | Status |
| ------------------- | ------ |
| 📁 File I/O         | ✅     |
| 📂 Directory Ops    | ✅     |
| 🔐 ENV Variables    | ✅     |
| 🔑 Password Hashing | ✅     |
| 🆔 UUID Generation  | ✅     |
| ⏱️ Sleep/Delay      | ✅     |
| 🔍 Deep Equality    | ✅     |
| 🌈 Color Utilities  | ✅     |
| 🐚 Shell Commands   | ✅     |
| 🌐 HTTP Server      | ✅     |
| 🎯 CRUD Operations  | ✅     |

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/dhruvil0203/bun-learning
cd bun-learning

# Install dependencies
bun install

# Create .env file (optional)
echo "PORT=3000" > .env

# Run the application
bun run index.ts
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

| Method | Endpoint         | Body               | Description    |
| ------ | ---------------- | ------------------ | -------------- |
| GET    | `/api/health`    | -                  | Health check   |
| GET    | `/api/user/:id`  | -                  | Get user by ID |
| GET    | `/api/posts`     | -                  | List all posts |
| POST   | `/api/posts`     | `{"title": "..."}` | Create a post  |
| PUT    | `/api/posts/:id` | `{"title": "..."}` | Update a post  |
| DELETE | `/api/posts/:id` | -                  | Delete a post  |

## 🧪 Testing

```bash
# Run tests
bun test
```

## 📖 Resources

- [Bun Documentation](https://bun.sh/docs)
- [Bun API Reference](https://bun.sh/docs/api)

## 📝 License

MIT License - feel free to use this code however you'd like!

---

**Built with ❤️ using [Bun](https://bun.sh)**
