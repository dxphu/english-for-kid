# 🎮 English Path Builder - Ứng Dụng Học Tiếng Anh Tương Tác

> **Xây dựng đường, học tiếng Anh, vui nhộn!** 🚀

English Path Builder là một ứng dụng web tương tác cho phép trẻ em học tiếng Anh thông qua trò chơi xây dựng đường và thử thách từ vựng. Người chơi sử dụng tư duy không gian và kỹ năng lập kế hoạch để nối điểm Start đến Goal, sau đó hoàn thành thử thách "Listen & Guess" để cố định kiến thức tiếng Anh.

---

## ✨ Tính Năng Chính

### 🎯 **Gameplay Tương Tác**
- ✅ Kéo-thả các mảnh đường (thẳng, quẹo, ngã ba) vào lưới ô vuông
- ✅ Tránh vật cản và ô đất trống
- ✅ Nối điểm Start đến Goal để hoàn thành mạch
- ✅ Progression từ dễ (4×4) đến khó (8×8)

### 🎧 **Thử Thách Listen & Guess**
- ✅ Nghe phát âm từ tiếng Anh qua Web Speech API
- ✅ Lựa chọn hình ảnh đúng từ 3-4 lựa chọn
- ✅ Phản hồi tức thì (đúng/sai)
- ✅ Hiệu ứng hoạt ảnh & âm thanh sôi động

### 📚 **5 Level Mẫu**
1. **🚜 Welcome to the Farm** - Animals (4×4 grid)
2. **🌸 Garden Paradise** - Flowers & Plants (5×5 grid)
3. **👨‍🍳 Chef's Kitchen** - Kitchen Items & Food (6×6 grid)
4. **📚 School Adventures** - School Items & Activities (7×7 grid)
5. **🏙️ City Exploration** - City & Places (8×8 grid)

### ⭐ **Hệ Thống Thành Tích**
- Mỗi level được đánh giá 1-3 sao
- Lưu tiến độ người dùng
- Bảng xếp hạng toàn cầu (tùy chọn)

---

## 📦 Tệp Được Cung Cấp

| Tệp | Mô Tả |
|-----|-------|
| **EnglishPathBuilder.jsx** | Thành phần React chính (hoàn chỉnh & tương tác) |
| **English_Path_Builder_Design.docx** | Bản thiết kế chi tiết (11 phần) |
| **SETUP_GUIDE.md** | Hướng dẫn cài đặt & chạy (3 phương pháp) |
| **ADVANCED_GUIDE.md** | Hướng dẫn phát triển nâng cao |
| **package.json** | Dependencies & scripts |
| **README.md** | Tài liệu này |

---

## 🚀 Bắt Đầu Nhanh

### **Phương Pháp 1: Vite (Khuyến Nghị)**

```bash
# 1. Tạo dự án
npm create vite@latest english-path-builder -- --template react
cd english-path-builder

# 2. Cài đặt dependencies
npm install
npm install -D tailwindcss postcss autoprefixer
npm install lucide-react
npx tailwindcss init -p

# 3. Cấu hình Tailwind
# Sửa tailwind.config.js:
# content: ["./index.html", "./src/**/*.{js,jsx}"]

# Sửa src/index.css:
# @tailwind base;
# @tailwind components;
# @tailwind utilities;

# 4. Sao chép EnglishPathBuilder.jsx vào src/App.jsx

# 5. Chạy
npm run dev
```

✅ Ứng dụng sẽ mở ở `http://localhost:5173`

### **Phương Pháp 2: Create React App**

```bash
npx create-react-app english-path-builder
cd english-path-builder
npm install tailwindcss postcss autoprefixer lucide-react
npx tailwindcss init -p
# ... (cấu hình giống trên)
npm start
```

### **Phương Pháp 3: HTML/CDN (Không Cần Build)**

```html
<!DOCTYPE html>
<html>
<head>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel">
        // Dán nội dung EnglishPathBuilder.jsx tại đây
    </script>
</body>
</html>
```

---

## 🎮 Cách Chơi

### **Level Select**
1. Mở ứng dụng
2. Chọn một trong 5 level
3. Xem số sao đạt được (nếu đã chơi trước)

### **Gameplay**
1. Kéo-thả các mảnh đường vào lưới
2. Nối từ Start (🚀) đến Goal (🎯)
3. Tránh vật cản (🌳) và ô đất trống (⬜)
4. Nhấp "Place" khi hoàn thành

### **Listen & Guess**
1. Nhấp "🔊 Play Sound" để nghe từ tiếng Anh
2. Chọn đáp án đúng từ 3-4 hình ảnh
3. Nhấn "Next Level" nếu đúng

### **Kết Quả**
- ⭐⭐⭐ = Hoàn hảo (rất nhanh, ít gợi ý)
- ⭐⭐ = Tốt (chuẩn xác)
- ⭐ = Được (mất thời gian)

---

## 🛠️ Công Nghệ Sử Dụng

- **Frontend**: React 18+
- **Styling**: Tailwind CSS v3+
- **Icons**: Lucide React
- **Audio**: Web Speech API
- **State**: React Hooks (useState, useEffect, useRef)
- **Build**: Vite hoặc Create React App

---

## 📱 Tính Năng Responsive

✅ Hoàn toàn tương thích:
- 💻 Desktop (1920px+)
- 📱 Tablet (768px - 1024px)
- 📱 Mobile (< 768px)

---

## 🔧 Tùy Chỉnh

### **Thêm Level Mới**

Sửa `levels` object trong `EnglishPathBuilder.jsx`:

```javascript
6: {
  title: '🏃 Sports Fun',
  theme: 'Sports',
  vocab: ['Basketball', 'Football', 'Tennis'],
  gridSize: 6,
  pieces: [ /* ... */ ],
  obstacles: [ /* ... */ ],
  start: { x: 0, y: 0 },
  goal: { x: 5, y: 5 },
  listenWord: 'Basketball',
  options: ['🏀 Basketball', '⚽ Football', '🎾 Tennis']
}
```

### **Thay Đổi Màu Sắc**

Sửa các lớp Tailwind:
```jsx
// Màu Start: bg-green-400 → bg-blue-400
// Màu Goal: bg-red-400 → bg-purple-400
// Header gradient: from-blue-600 to-purple-600 → ...
```

### **Sử Dụng File Âm Thanh**

```javascript
const playSound = () => {
  const audio = new Audio(`/sounds/${levelData.listenWord.toLowerCase()}.mp3`);
  audio.play();
};
```

---

## 📊 Cấu Trúc Dữ Liệu

```javascript
Level {
  title: string,              // Tiêu đề & emoji
  theme: string,              // Chủ đề từ vựng
  vocab: string[],            // Danh sách từ
  gridSize: number,           // 4-8
  pieces: {
    id: string,
    type: string,             // 'straight-h', 'corner-br', 't-down'
    emoji: string
  }[],
  obstacles: { x, y }[],      // Vị trí vật cản
  emptyPlots: { x, y }[],     // Ô đất trống
  start: { x, y },            // Điểm bắt đầu
  goal: { x, y },             // Mục tiêu
  listenWord: string,         // Từ để nghe
  options: {
    text: string,
    correct: boolean
  }[]
}
```

---

## 🌐 Triển Khai

### **Vercel (Khuyến Nghị)**
```bash
npm install -g vercel
vercel
```

### **Netlify**
1. Build: `npm run build`
2. Deploy thư mục `dist/` hoặc `build/`

### **GitHub Pages**
```bash
npm install gh-pages --save-dev
# Thêm vào package.json:
# "homepage": "https://yourusername.github.io/english-path-builder",
# "deploy": "npm run build && gh-pages -d dist"
npm run deploy
```

---

## 🧪 Testing

Để test tất cả features:

1. **Level Select**: Nhấp vào level 1
2. **Gameplay**: Kéo-thả pieces (hoặc test không có pieces)
3. **Listen & Guess**: Chọn option đúng (option 1)
4. **Complete**: Xem sao & chuyển level

---

## 📚 Tài Liệu Bổ Sung

- **SETUP_GUIDE.md** - Hướng dẫn cài đặt chi tiết
- **ADVANCED_GUIDE.md** - Thêm features, backend, analytics
- **English_Path_Builder_Design.docx** - Bản thiết kế 11 phần

---

## 🎓 Học Thêm

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Vite](https://vitejs.dev)

---

## 🤝 Đóng Góp

Hoan nghênh các đề xuất và cải thiện!

---

## 📝 Giấy Phép

MIT License - Tự do sử dụng và tùy chỉnh

---

## 🎯 Tiếp Theo

- [ ] Chạy ứng dụng trên máy tính
- [ ] Thử tất cả 5 level
- [ ] Tùy chỉnh màu sắc & chủ đề
- [ ] Thêm level mới
- [ ] Tích hợp backend/database
- [ ] Triển khai trực tuyến
- [ ] Thu thập phản hồi người dùng

---

**Chúc mừng! Bạn đã có một ứng dụng học tiếng Anh tương tác hoàn chỉnh! 🚀✨**

---

### 📞 Hỗ Trợ

Nếu có câu hỏi:
1. Kiểm tra **SETUP_GUIDE.md** - FAQ section
2. Kiểm tra **ADVANCED_GUIDE.md** - Tính năng nâng cao
3. Kiểm tra console trình duyệt (F12) để debug

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Made with ❤️ for English learners**
