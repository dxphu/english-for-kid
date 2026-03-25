# 📱 English Path Builder - Hướng Dẫn Triển Khai & Tích Hợp

## 🎮 Giới Thiệu Tệp Ứng Dụng

Bạn đã nhận được:

### 1. **EnglishPathBuilder.jsx** - Ứng dụng React hoàn chỉnh
   - Là thành phần React standalone
   - Hỗ trợ đầy đủ các 5 level với gameplay hoàn chỉnh
   - Bao gồm giao diện lựa chọn level, gameplay, thử thách Listen & Guess, và màn hoàn thành
   - Tất cả UI được tạo bằng Tailwind CSS (không cần CSS bổ sung)

### 2. **English_Path_Builder_Design.docx** - Bản thiết kế chi tiết
   - Mô tả chi tiết về gameplay, cơ chế, và 5 level mẫu
   - Tài liệu tham khảo để hiểu cấu trúc và yêu cầu

---

## 🚀 Cách Sử Dụng - 3 Phương Pháp

### **Phương Pháp 1: Sử Dụng Với Create React App** (Dễ nhất)

#### Bước 1: Cài đặt Create React App
```bash
npx create-react-app english-path-builder
cd english-path-builder
```

#### Bước 2: Cài đặt Tailwind CSS & Lucide Icons
```bash
npm install -D tailwindcss postcss autoprefixer
npm install lucide-react
npx tailwindcss init -p
```

#### Bước 3: Cấu hình Tailwind
Sửa file `tailwind.config.js`:
```javascript
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Sửa file `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### Bước 4: Thay thế nội dung App.jsx
1. Xóa nội dung của `src/App.jsx`
2. Sao chép toàn bộ nội dung từ `EnglishPathBuilder.jsx` vào `src/App.jsx`

#### Bước 5: Chạy ứng dụng
```bash
npm start
```

✅ Ứng dụng sẽ mở ở `http://localhost:3000`

---

### **Phương Pháp 2: Sử Dụng Vite** (Nhanh hơn)

#### Bước 1: Tạo dự án Vite
```bash
npm create vite@latest english-path-builder -- --template react
cd english-path-builder
npm install
```

#### Bước 2: Cài đặt Tailwind CSS & Dependencies
```bash
npm install -D tailwindcss postcss autoprefixer
npm install lucide-react
npx tailwindcss init -p
```

#### Bước 3: Cấu hình giống Phương Pháp 1 (bước 3-4)

#### Bước 4: Chạy
```bash
npm run dev
```

---

### **Phương Pháp 3: Sử Dụng CDN (Không cần cài đặt)** 

Tạo file `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>English Path Builder</title>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel">
        // Dán toàn bộ nội dung của EnglishPathBuilder.jsx tại đây
        // (bỏ import React, lucide-react vì đã có từ CDN)
    </script>
</body>
</html>
```

Sau đó mở file HTML trong trình duyệt.

---

## 🎨 Tính Năng Chính

### ✅ **Level Select Screen**
- Hiển thị 5 level với emoji, tiêu đề, và số sao đạt được
- Nền gradient đẹp với hiệu ứng hover
- Chuyển động mượt mà

### ✅ **Gameplay Screen**
- **Lưới ô vuông** (4×4 đến 8×8 tùy level)
- **Các mảnh đường** (thẳng, quẹo, ngã ba)
- **Kéo-thả pieces** để đặt vào lưới
- **Thanh tiến độ** thể hiện % hoàn thành
- **Quản lý gợi ý & hoàn tác** (hiển thị số lượng)
- **Tự động chuyển đến thử thách** khi tất cả mảnh được đặt

### ✅ **Listen & Guess Screen**
- **Phát âm tự động** của từ tiếng Anh
- **Nút Play Sound** để nghe lại bất cứ lúc nào
- **Lựa chọn múi chọn** (3-4 tùy level) với hình ảnh
- **Phản hồi tức thì** (đúng/sai)
- **Hiệu ứng động** khi trả lời

### ✅ **Level Complete Screen**
- **Hiển thị sao** (1-3) dựa trên hiệu suất
- **Nút Next Level** hoặc Back to Menu
- **Nút Retry Level** để thử lại

---

## 📊 Cấu Trúc Dữ Liệu Level

```javascript
{
  title: "🚜 Welcome to the Farm",
  theme: "Animals",
  vocab: ['Dog', 'Cat', 'Chicken', 'Pig', 'Cow', 'Horse', 'Sheep'],
  gridSize: 4,
  pieces: [
    { id: 'p1', type: 'straight-h', emoji: '═' },
    { id: 'p2', type: 'corner-br', emoji: '╔' },
    // ... thêm các mảnh khác
  ],
  obstacles: [{ x: 2, y: 2 }],  // Vị trí vật cản
  emptyPlots: [{ x: 1, y: 1 }], // Ô đất trống
  start: { x: 0, y: 0 },         // Vị trí điểm bắt đầu
  goal: { x: 3, y: 3 },          // Vị trí mục tiêu
  listenWord: 'Dog',             // Từ để nghe
  listenPhrase: 'A dog barks',   // Câu hoàn chỉnh
  options: [
    { text: '🐕 Dog', correct: true },
    { text: '🐈 Cat', correct: false },
    { text: '🐔 Chicken', correct: false }
  ]
}
```

---

## 🔧 Tùy Chỉnh & Mở Rộng

### Thêm Level Mới

1. Mở `EnglishPathBuilder.jsx`
2. Tìm object `levels` trong component
3. Thêm entry mới, ví dụ:

```javascript
6: {
  title: '🏃 Sports Fun',
  theme: 'Sports',
  vocab: ['Basketball', 'Football', 'Tennis'],
  gridSize: 6,
  pieces: [ /* ... */ ],
  obstacles: [ /* ... */ ],
  emptyPlots: [ /* ... */ ],
  start: { x: 0, y: 0 },
  goal: { x: 5, y: 5 },
  listenWord: 'Basketball',
  listenPhrase: 'I play basketball',
  options: [
    { text: '🏀 Basketball', correct: true },
    { text: '⚽ Football', correct: false },
    { text: '🎾 Tennis', correct: false }
  ]
}
```

### Thay Đổi Âm Thanh

- Component sử dụng **Web Speech API** (`SpeechSynthesisUtterance`)
- Để sử dụng file âm thanh MP3 thay vì text-to-speech:

```javascript
const playSound = () => {
  const audio = new Audio('/sounds/dog.mp3');
  audio.play();
};
```

### Thay Đổi Màu Sắc

Sửa các lớp Tailwind:
- `from-blue-600 to-purple-600` → Gradient header
- `bg-green-400` → Màu Start
- `bg-red-400` → Màu Goal
- `bg-gradient-to-r from-blue-500 to-purple-500` → Nút bấm

---

## 📱 Hỗ Trợ Mobile

✅ Ứng dụng đã responsive mặc định:
- Lưới tự động điều chỉnh kích thước
- Bố cục 2 cột trên desktop, 1 cột trên mobile
- Touch-friendly buttons & controls

---

## 🧪 Testing & Debugging

### Console Logs
Thêm vào `checkPathCompletion()` để debug:
```javascript
console.log('Placed pieces:', placedPieces);
console.log('Required pieces:', levelData.pieces.length);
```

### Cách Nhanh Để Kiểm Tra All Features
1. **Level Select**: Nhấp vào một level
2. **Gameplay**: Kéo-thả tất cả pieces (hoặc nhấp vào cells)
3. **Listen & Guess**: Nghe & chọn đáp án đúng
4. **Complete**: Xem sao & chuyển level

---

## 🌐 Triển Khai Trực Tuyến

### Triển Khai với Vercel (Nên dùng)
```bash
npm install -g vercel
vercel
```

### Triển Khai với Netlify
1. Build: `npm run build`
2. Drag & drop thư mục `dist/` vào Netlify
3. Hoàn tất!

---

## 📝 Ghi Chú Kỹ Thuật

- **Framework**: React 18+
- **Styling**: Tailwind CSS v3+
- **Icons**: Lucide React
- **Audio**: Web Speech API (tính năng nghe)
- **State Management**: React Hooks (useState, useEffect, useRef)
- **Compatibility**: Chrome, Firefox, Safari, Edge

---

## ❓ Câu Hỏi Thường Gặp

**Q: Làm sao để thêm thêm options trong Listen & Guess?**
A: Sửa `options` array trong level data, ví dụ từ 3 thành 4 items.

**Q: Âm thanh không hoạt động?**
A: Kiểm tra browser permissions cho Web Speech API. Một số browser yêu cầu HTTPS.

**Q: Làm sao để lưu progress?**
A: Thêm localStorage - sửa state management:
```javascript
const [levelHistory, setLevelHistory] = useState(() => {
  return JSON.parse(localStorage.getItem('epb-history')) || {};
});

useEffect(() => {
  localStorage.setItem('epb-history', JSON.stringify(levelHistory));
}, [levelHistory]);
```

---

## 🎯 Tiếp Theo

1. ✅ Chạy ứng dụng trên máy tính
2. 🧪 Thử tất cả 5 level
3. 🎨 Tùy chỉnh màu sắc & chủ đề
4. ➕ Thêm level mới của riêng bạn
5. 🌐 Triển khai trên Vercel/Netlify

---

**Chúc mừng! Bạn đã có một ứng dụng học tiếng Anh tương tác hoàn chỉnh! 🚀**
