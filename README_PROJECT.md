# 🔐 Private Real-Time Chat Application

A secure, ephemeral chat application that creates self-destructing chat rooms with customizable TTL and member limits. Built with modern web technologies for real-time communication.

## ✨ Features

### Core Features

- **Self-Destructing Rooms** - Chat rooms automatically expire after a set duration
- **Customizable TTL** - Choose room duration: 5, 10, 30, or 60 minutes
- **Member Limits** - Set room capacity: 2-5 members
- **Real-Time Messaging** - Instant message delivery using WebSocket connections
- **Connected Users Tracking** - See how many users are currently in the room
- **Message History** - View all messages sent in the room during its lifetime
- **Room Sharing** - One-click copy of room link to share with others
- **Auto-Cleanup** - Messages and room data are automatically deleted when TTL expires

### Security Features

- **Session Tokens** - Unique authentication tokens per user per room
- **Room Validation** - Rooms automatically reject new users if they're full or expired
- **Secure Cookies** - HTTPOnly, Secure, SameSite cookies for session management
- **Room Isolation** - Messages are room-specific and isolated from other rooms

### User Interface

- **Dark Theme** - Modern dark interface with custom color scheme
- **Message Alignment** -
  - Your messages appear on the right in green
  - Others' messages appear on the left in blue
- **Real-Time Updates** - Live user count and message updates
- **Responsive Design** - Works on desktop and mobile devices
- **Tailwind CSS Styling** - Clean, modern, and accessible UI

## 🛠️ Tech Stack

### Frontend

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **React** - UI library
- **TanStack Query** - Data fetching and caching
- **Tailwind CSS** - Utility-first CSS framework
- **date-fns** - Date formatting utilities

### Backend

- **Elysia** - Lightweight, fast backend framework
- **Node.js/Bun** - JavaScript runtime

### Infrastructure & Services

- **Upstash Redis** - Serverless Redis for data storage and message history
- **Upstash Realtime** - Real-time WebSocket communication
- **Vercel/Next.js Deployment** - Serverless hosting ready

### Development Tools

- **Bun** - Fast JavaScript runtime and package manager
- **ESLint** - Code quality and linting
- **TypeScript** - Type safety

## 📋 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── [[...slugs]]/
│   │   │   ├── route.ts      # API endpoints (create, messages, TTL, connected)
│   │   │   └── auth.ts       # Authentication middleware
│   │   └── realtime/
│   │       └── route.ts      # WebSocket realtime handler
│   ├── room/
│   │   └── [roomId]/
│   │       └── page.tsx      # Chat room page
│   ├── globals.css           # Global styles with CSS variables
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page wrapper
│   └── home-client.tsx       # Home page client component
├── components/
│   └── provider.tsx          # React Query provider
├── hooks/
│   └── use-username.ts       # Username hook
├── lib/
│   ├── client.ts             # API client
│   ├── redis.ts              # Redis client
│   ├── realtime.ts           # Realtime schema
│   └── realtime-client.ts    # Realtime client hook
└── proxy.ts                  # Request middleware for room access
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Upstash Redis account
- Upstash Realtime account

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/PratikAjbe01/realtime-privatechat-app.git
   cd realtime-chat-private
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Set up environment variables**
   Create a `.env.local` file with:

   ```
   UPSTASH_REDIS_REST_URL=your_redis_url
   UPSTASH_REDIS_REST_TOKEN=your_redis_token
   UPSTASH_REALTIME_ID=your_realtime_id
   UPSTASH_REALTIME_SECRET=your_realtime_secret
   ```

4. **Run the development server**

   ```bash
   bun run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:3000`

## 📝 How It Works

### Creating a Chat Room

1. Enter a username (randomly generated if not set)
2. Choose room duration (TTL): 5, 10, 30, or 60 minutes
3. Select member limit: 2-5 people
4. Click "CREATE SECURE ROOM"
5. Share the room link with others

### Joining a Room

1. Click or paste a shared room link
2. Automatically assigned a session token
3. Join the chat if room isn't full
4. Start messaging in real-time

### Messaging

- Type a message and press Enter or click Send
- Your messages appear on the right in green
- Others' messages appear on the left in blue
- Timestamps show when each message was sent
- All messages are deleted when the room expires

## 🔌 API Endpoints

### Create Room

```
POST /api/room/create
Body: { ROOM_TTL_SECONDS: number, memberLimit: number }
```

### Get Messages

```
GET /api/messages?roomId=roomId
```

### Send Message

```
POST /api/messages?roomId=roomId
Body: { sender: string, text: string }
```

### Get Room TTL

```
GET /api/room/ttl?roomId=roomId
```

### Get Connected Users

```
GET /api/room/connected?roomId=roomId
```

### Destroy Room

```
DELETE /api/room?roomId=roomId
```

## 🎨 Color Scheme

The application uses CSS custom properties for consistent theming:

- `--text-primary`: #F8FAFC (Frost - main text)
- `--text-secondary`: #94A3B8 (Muted Slate - labels)
- `--text-timer`: #FB7185 (Rose - alerts & timers)
- `--background`: Gradient purple to black
- Message colors: Green (#22C55E) for user, Blue (#3B82F6) for others

## 📦 Deployment

This project is ready for deployment on:

- **Vercel** (Recommended - optimized for Next.js)
- **Netlify**
- **Any Node.js hosting provider**

Build for production:

```bash
bun run build
bun run start
```

## 🔒 Security Considerations

- Messages are stored in Redis with automatic TTL expiration
- Each session has a unique token validated on every request
- Room access is validated through middleware
- HTTPOnly cookies prevent XSS attacks
- No message persistence beyond room lifetime

## 📊 Performance Features

- **Real-time updates** via WebSocket (not polling)
- **Optimistic UI updates** with TanStack Query
- **Automatic cleanup** of expired data
- **Efficient Redis usage** with TTL keys
- **Lazy loading** of connected user count (2s polling)

## 🎯 Future Enhancements

- File/image sharing in chat
- End-to-end encryption
- User mentions/notifications
- Message reactions/emojis
- Message search within room
- Room password protection
- User preferences/settings

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Pratik Ajbe**

- GitHub: [@PratikAjbe01](https://github.com/PratikAjbe01)

## 🙏 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with ❤️ for secure, ephemeral communication**
