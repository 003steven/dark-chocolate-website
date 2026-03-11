const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🍫 黑巧克力品牌网站运行在 http://localhost:${PORT}`);
  console.log('🌿 亨利·卢梭丛林风格包装故事页面已加载完成');
});
