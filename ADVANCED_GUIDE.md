# 🚀 English Path Builder - Hướng Dẫn Phát Triển Nâng Cao

## 🎯 Mục Lục
1. [Cách Thêm Tính Năng Mới](#thêm-tính-năng-mới)
2. [Tích Hợp Backend](#tích-hợp-backend)
3. [Lưu Trữ Dữ Liệu Người Dùng](#lưu-trữ-dữ-liệu)
4. [Hệ Thống Xứng Đáng/Thành Tích](#hệ-thống-thành-tích)
5. [Tối Ưu Hóa Hiệu Suất](#tối-ưu-hóa)
6. [Triển Khai](#triển-khai)

---

## 🆕 Thêm Tính Năng Mới

### 1. **Hệ Thống Gợi Ý (Hint System)**

Thêm vào `EnglishPathBuilder.jsx`:

```javascript
const [hintsUsed, setHintsUsed] = useState(0);
const MAX_HINTS = 3;

const useHint = () => {
  if (hintsUsed >= MAX_HINTS) {
    alert('Hết gợi ý!');
    return;
  }
  
  // Sáng lên một mảnh tiếp theo có thể đặt được
  const unplacedPieces = levelData.pieces.filter(p => !placedPieces[p.id]);
  if (unplacedPieces.length > 0) {
    // Highlight piece and a valid cell
    const nextPiece = unplacedPieces[0];
    console.log(`Gợi ý: Hãy đặt mảnh ${nextPiece.emoji}`);
    setHintsUsed(hintsUsed + 1);
  }
};
```

### 2. **Hệ Thống Hoàn Tác (Undo)**

```javascript
const [history, setHistory] = useState([{}]);
const [historyIndex, setHistoryIndex] = useState(0);

const undo = () => {
  if (historyIndex > 0) {
    setHistoryIndex(historyIndex - 1);
    setPlacedPieces(history[historyIndex - 1]);
  }
};

const savePlacedPieces = (newPieces) => {
  const newHistory = history.slice(0, historyIndex + 1);
  newHistory.push(newPieces);
  setHistory(newHistory);
  setHistoryIndex(newHistory.length - 1);
  setPlacedPieces(newPieces);
};
```

### 3. **Âm Thanh Tùy Chỉnh**

Thay thế Web Speech API bằng file âm thanh:

```javascript
const playAudioFile = (word) => {
  // Tải từ URL hoặc thư mục public
  const audio = new Audio(`/audio/${word.toLowerCase()}.mp3`);
  audio.play().catch(err => {
    console.log('Fallback to text-to-speech:', err);
    playTextToSpeech(word);
  });
};

const playTextToSpeech = (word) => {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.rate = 0.9;
  speechSynthesis.speak(utterance);
};
```

### 4. **Bảng Điểm Toàn Cầu (Leaderboard)**

```javascript
const [leaderboard, setLeaderboard] = useState([]);

const submitScore = async (playerName, totalStars) => {
  const response = await fetch('/api/scores', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: playerName, stars: totalStars })
  });
  
  const data = await response.json();
  setLeaderboard(data.top10);
};

// Hiển thị trong component
<div className="leaderboard">
  {leaderboard.map((player, idx) => (
    <div key={idx} className="leaderboard-row">
      <span className="rank">#{idx + 1}</span>
      <span className="name">{player.name}</span>
      <span className="stars">{'⭐'.repeat(player.stars)}</span>
    </div>
  ))}
</div>
```

### 5. **Chế Độ Nhân Vật (Character Customization)**

```javascript
const [playerCharacter, setPlayerCharacter] = useState('🧒');
const characters = {
  '🧒': 'Boy',
  '👧': 'Girl',
  '🐶': 'Dog',
  '🐱': 'Cat',
  '🦊': 'Fox'
};

// Hiển thị nhân vật di chuyển trên lưới
const moveCharacter = () => {
  // Animate character từ Start đến Goal
  let position = levelData.start;
  const interval = setInterval(() => {
    // Di chuyển theo đường
    position = getNextPosition(position);
    if (isAtGoal(position)) clearInterval(interval);
  }, 500);
};
```

---

## 💾 Tích Hợp Backend

### Thiết Lập Express Server

Tạo file `server.js`:

```javascript
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

const app = express();
app.use(cors());
app.use(express.json());

// Kết nối MongoDB
mongoose.connect(process.env.MONGODB_URI);

// Schema Người Dùng
const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  levelProgress: Object,
  totalStars: Number,
  createdAt: Date
});

const User = mongoose.model('User', userSchema);

// API Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = new User({ username, email, password, levelProgress: {}, totalStars: 0, createdAt: new Date() });
    await user.save();
    res.json({ success: true, userId: user._id });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (user && user.password === req.body.password) {
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, token, user });
  } else {
    res.json({ success: false, error: 'Invalid credentials' });
  }
});

// Lưu Progress
app.post('/api/progress', async (req, res) => {
  const { userId, levelId, stars } = req.body;
  const user = await User.findById(userId);
  user.levelProgress[levelId] = stars;
  user.totalStars = Object.values(user.levelProgress).reduce((a, b) => a + b, 0);
  await user.save();
  res.json({ success: true });
});

// Lấy Leaderboard
app.get('/api/leaderboard', async (req, res) => {
  const topPlayers = await User.find()
    .sort({ totalStars: -1 })
    .limit(10);
  res.json(topPlayers);
});

app.listen(3001, () => console.log('Server running on port 3001'));
```

---

## 👤 Lưu Trữ Dữ Liệu Người Dùng

### localStorage (Offline)

```javascript
const saveUserProgress = (userId, levelId, stars) => {
  const progress = JSON.parse(localStorage.getItem(`progress-${userId}`) || '{}');
  progress[levelId] = stars;
  localStorage.setItem(`progress-${userId}`, JSON.stringify(progress));
};

const loadUserProgress = (userId) => {
  return JSON.parse(localStorage.getItem(`progress-${userId}`) || '{}');
};
```

### Firebase (Cloud)

```javascript
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, get } from 'firebase/database';

const firebaseConfig = { /* config */ };
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const saveToFirebase = (userId, levelData) => {
  set(ref(database, `users/${userId}/progress`), levelData);
};

const loadFromFirebase = async (userId) => {
  const snapshot = await get(ref(database, `users/${userId}/progress`));
  return snapshot.val() || {};
};
```

---

## 🏆 Hệ Thống Thành Tích

### Definable Achievements

```javascript
const achievements = {
  'FIRST_LEVEL': { name: '🚀 Bắt Đầu', desc: 'Hoàn thành level đầu tiên' },
  'ALL_STARS': { name: '⭐ Hoàn Hảo', desc: 'Hoàn thành tất cả level với 3 sao' },
  'SPEED_DEMON': { name: '⚡ Tốc Độ', desc: 'Hoàn thành level trong < 2 phút' },
  'MASTER': { name: '🏅 Master', desc: 'Đạt 15 sao trở lên' },
  'VOCABULARY_KING': { name: '📚 Vua Từ Vựng', desc: 'Đoán đúng 50 từ' }
};

const checkAchievements = (userStats) => {
  const earned = [];
  
  if (userStats.levelsCompleted >= 1) earned.push('FIRST_LEVEL');
  if (userStats.totalStars >= 15) earned.push('MASTER');
  if (userStats.correctAnswers >= 50) earned.push('VOCABULARY_KING');
  
  return earned;
};
```

---

## ⚡ Tối Ưu Hóa Hiệu Suất

### Code Splitting

```javascript
import { lazy, Suspense } from 'react';

const GameScreen = lazy(() => import('./screens/GameScreen'));
const ListenScreen = lazy(() => import('./screens/ListenScreen'));
const CompleteScreen = lazy(() => import('./screens/CompleteScreen'));

// Sử dụng
<Suspense fallback={<LoadingSpinner />}>
  <GameScreen />
</Suspense>
```

### Memoization

```javascript
import { memo, useCallback } from 'react';

const Grid = memo(({ cells, onCellClick }) => {
  return (
    <div className="grid">
      {cells.map((cell, idx) => (
        <Cell key={idx} data={cell} onClick={onCellClick} />
      ))}
    </div>
  );
});
```

### Service Worker (Offline Support)

```javascript
// Trong index.jsx
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(reg => console.log('SW registered'))
    .catch(err => console.log('SW error:', err));
}

// sw.js
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('epb-v1').then(cache => {
      return cache.addAll([
        '/',
        '/index.html',
        '/styles/main.css'
      ]);
    })
  );
});
```

---

## 📊 Analytics & Monitoring

### Google Analytics

```javascript
import ReactGA from 'react-ga4';

ReactGA.initialize('G-XXXXXXXXXX');

const trackEvent = (category, action, label) => {
  ReactGA.event({
    category: category,
    action: action,
    label: label
  });
};

// Sử dụng
trackEvent('Level', 'Completed', `Level-${currentLevel}-${stars}stars`);
```

### Error Tracking (Sentry)

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: process.env.NODE_ENV,
});

try {
  // Code
} catch (error) {
  Sentry.captureException(error);
}
```

---

## 🌐 Triển Khai Hoàn Chỉnh

### Docker (Containerization)

Tạo `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

Build & Run:
```bash
docker build -t english-path-builder .
docker run -p 3000:3000 english-path-builder
```

### GitHub Actions (CI/CD)

Tạo `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## 🎓 Kiến Thức Bổ Sung

### SEO Optimization

```javascript
// Thêm Helmet
import { Helmet } from 'react-helmet';

<Helmet>
  <title>English Path Builder - Learn English Through Gaming</title>
  <meta name="description" content="Interactive English learning game for kids" />
  <meta name="keywords" content="english, learning, game, vocabulary" />
</Helmet>
```

### PWA (Progressive Web App)

```json
{
  "name": "English Path Builder",
  "short_name": "EPB",
  "start_url": "/",
  "display": "standalone",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

---

## 📚 Tài Liệu Tham Khảo

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Firebase Realtime Database](https://firebase.google.com/docs/database)
- [Express.js](https://expressjs.com)
- [MongoDB](https://docs.mongodb.com)

---

**Chúc bạn phát triển thành công! 🚀**
