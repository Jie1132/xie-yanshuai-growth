import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdirSync, existsSync } from 'fs';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware - CORS 允许 Vercel 和本地开发访问
const allowedOrigins = [
  'http://localhost:5174',
  'http://localhost:3000',
  'https://xie-yanshuai-growth.vercel.app',
  'https://xie-yanshuai-growth-*.vercel.app',
  'https://jie1132.github.io'
];

app.use(cors({
  origin: (origin, callback) => {
    // 允许无 origin 的请求 (如 Postman) 或匹配的 origin
    if (!origin || allowedOrigins.some(allowed => {
      if (allowed.includes('*')) {
        const pattern = new RegExp(allowed.replace('*', '.*'));
        return pattern.test(origin);
      }
      return allowed === origin;
    })) {
      callback(null, true);
    } else {
      console.log('Blocked origin:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Ensure data directory exists
const dataDir = join(__dirname, '../data');
const uploadsDir = join(__dirname, '../public/uploads');
if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });
if (!existsSync(uploadsDir)) mkdirSync(uploadsDir, { recursive: true });

// Serve uploaded files statically
app.use('/uploads', express.static(uploadsDir));

// Initialize SQLite database
const db = new Database(join(dataDir, 'growth.db'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS milestones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT,
    age TEXT,
    icon TEXT DEFAULT '🌟',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS diaries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    age TEXT,
    mood TEXT DEFAULT '😊 开心',
    images TEXT DEFAULT '[]',
    tags TEXT DEFAULT '[]',
    likes INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    caption TEXT,
    date TEXT,
    category TEXT DEFAULT 'daily',
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    icon TEXT DEFAULT '📁'
  );
`);

// Insert default categories if empty
const categoryCount = db.prepare('SELECT COUNT(*) as count FROM categories').get();
if (categoryCount.count === 0) {
  const insertCategory = db.prepare('INSERT INTO categories (id, name, icon) VALUES (?, ?, ?)');
  const defaultCategories = [
    ['all', '全部', '📁'],
    ['newborn', '新生儿', '👶'],
    ['monthly', '满月/百天', '🎂'],
    ['daily', '日常', '🏠'],
    ['travel', '出游', '🚗']
  ];
  defaultCategories.forEach(cat => insertCategory.run(cat));
}

// Insert default milestones if empty
const milestoneCount = db.prepare('SELECT COUNT(*) as count FROM milestones').get();
if (milestoneCount.count === 0) {
  const insertMilestone = db.prepare(`
    INSERT INTO milestones (title, date, description, age, icon) 
    VALUES (?, ?, ?, ?, ?)
  `);
  const defaultMilestones = [
    ['欢迎来到这个世界', '2024-03-16', '解彦帅出生啦！体重3.5kg，身长50cm，是个健康的小王子', '出生', '👶'],
    ['第一次微笑', '2024-04-01', '今天彦帅对妈妈露出了甜甜的笑容，太治愈了！', '2周', '😊'],
    ['满月纪念', '2024-04-16', '彦帅满月啦！拍了一套超级可爱的满月照', '1个月', '🌕'],
    ['第一次翻身', '2024-05-20', '小家伙自己翻身成功了，好厉害！', '2个月', '🔄'],
    ['百天庆祝', '2024-06-24', '彦帅100天啦！爸爸妈妈为你举办了温馨的百天宴', '100天', '🎂'],
    ['长出第一颗牙', '2024-07-15', '小牙齿冒出来啦，咬人有点疼哦', '4个月', '🦷']
  ];
  defaultMilestones.forEach(m => insertMilestone.run(m));
}

// Insert default diaries if empty
const diaryCount = db.prepare('SELECT COUNT(*) as count FROM diaries').get();
if (diaryCount.count === 0) {
  const insertDiary = db.prepare(`
    INSERT INTO diaries (date, title, content, age, mood, images, tags, likes) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const defaultDiaries = [
    ['2024-03-16', '欢迎来到这个世界', '今天是个特别的日子，我们的小宝贝解彦帅终于来到这个世界了！从产房出来的那一刻，看到小小的你，妈妈的眼泪止不住地流。你那么小，那么软，那么可爱。爸爸小心翼翼地抱着你，生怕弄疼了你。我们会用尽全力去爱你，保护你。欢迎你，我们的小王子！', '出生', '😭 感动', '["👶","🏥"]', '["出生","重要时刻","感动"]', 128],
    ['2024-04-16', '满月啦！', '彦帅满月了！这一个月过得真快。从刚出生的小不点，到现在已经会睁大眼睛看我们了。满月照拍了好几套，每一张都超级可爱。今天家里来了很多亲戚朋友，大家都争着抱你。你似乎知道今天是个特别的日子，一直笑个不停。', '1个月', '😊 开心', '["🌕","📸","🎁"]', '["满月","派对","成长"]', 96],
    ['2024-05-20', '第一次翻身成功', '今天是个值得纪念的日子！彦帅自己翻身了！早上给他换完尿布，刚转身拿个东西，回来就发现他已经从仰面翻到趴着了。小家伙自己也在那得意地笑呢。这是他的第一个大动作里程碑，妈妈赶紧用手机记录了下来。', '2个月', '😆 兴奋', '["🔄","📱"]', '["第一次","翻身","里程碑"]', 85],
    ['2024-06-24', '百天宴', '彦帅100天啦！我们在酒店办了百天宴，邀请了亲朋好友一起庆祝。你穿着小西装的样子简直帅呆了！大家都说你长得好快，越来越像爸爸了。今天收到了好多礼物，还有红包。最重要的，是你健康快乐，这就是我们最大的心愿。', '100天', '🎉 庆祝', '["🎂","🎈","🎁","👔"]', '["百天","宴会","庆祝"]', 156],
    ['2024-08-10', '第一次叫"妈妈"', '太激动了！今天彦帅清晰地叫出了"妈妈"！虽然可能是无意识的，但那声"妈妈"让我瞬间泪目。爸爸在旁边吃醋了，说整天教你说"爸爸"，结果先叫的妈妈。哈哈，不枉妈妈日日夜夜地照顾你。期待你叫"爸爸"的那一天！', '5个月', '😭 感动', '["🗣️"]', '["第一次","说话","感动"]', 203]
  ];
  defaultDiaries.forEach(d => insertDiary.run(d));
}

// Insert default photos if empty
const photoCount = db.prepare('SELECT COUNT(*) as count FROM photos').get();
if (photoCount.count === 0) {
  const insertPhoto = db.prepare(`
    INSERT INTO photos (filename, caption, date, category, description) 
    VALUES (?, ?, ?, ?, ?)
  `);
  const defaultPhotos = [
    ['👶', '出生第一天', '2024-03-16', 'newborn', '小小的你，来到这个世界，一切都那么新鲜'],
    ['😴', '熟睡的小天使', '2024-03-20', 'newborn', '睡着的样子太可爱了'],
    ['🌕', '满月纪念', '2024-04-16', 'monthly', '一个月啦，越来越可爱了'],
    ['😊', '第一次微笑', '2024-04-01', 'daily', '对妈妈露出甜甜的笑容'],
    ['🎂', '百天宴', '2024-06-24', 'monthly', '100天啦，大家都来祝福'],
    ['🏖️', '第一次看海', '2024-08-15', 'travel', '夏天的海边，你第一次看到大海'],
    ['🍼', '认真喝奶', '2024-05-10', 'daily', '每次喝奶都特别认真'],
    ['🎁', '收到第一个玩具', '2024-04-20', 'daily', '奶奶送的小熊，你很喜欢']
  ];
  defaultPhotos.forEach(p => insertPhoto.run(p));
}

// ==================== API Routes ====================

// Milestones API
app.get('/api/milestones', (req, res) => {
  const milestones = db.prepare('SELECT * FROM milestones ORDER BY date DESC').all();
  res.json(milestones);
});

app.post('/api/milestones', (req, res) => {
  const { title, date, description, age, icon } = req.body;
  const result = db.prepare(`
    INSERT INTO milestones (title, date, description, age, icon) 
    VALUES (?, ?, ?, ?, ?)
  `).run(title, date, description, age, icon || '🌟');
  res.json({ id: result.lastInsertRowid, ...req.body });
});

app.delete('/api/milestones/:id', (req, res) => {
  db.prepare('DELETE FROM milestones WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Diaries API
app.get('/api/diaries', (req, res) => {
  const diaries = db.prepare('SELECT * FROM diaries ORDER BY date DESC').all();
  res.json(diaries.map(d => ({
    ...d,
    images: JSON.parse(d.images || '[]'),
    tags: JSON.parse(d.tags || '[]')
  })));
});

app.post('/api/diaries', (req, res) => {
  const { date, title, content, age, mood, images, tags } = req.body;
  const result = db.prepare(`
    INSERT INTO diaries (date, title, content, age, mood, images, tags, likes) 
    VALUES (?, ?, ?, ?, ?, ?, ?, 0)
  `).run(date, title, content, age, mood || '😊 开心', JSON.stringify(images || []), JSON.stringify(tags || []));
  res.json({ id: result.lastInsertRowid, ...req.body, likes: 0 });
});

app.put('/api/diaries/:id/like', (req, res) => {
  const diary = db.prepare('SELECT likes FROM diaries WHERE id = ?').get(req.params.id);
  if (diary) {
    const newLikes = diary.likes + 1;
    db.prepare('UPDATE diaries SET likes = ? WHERE id = ?').run(newLikes, req.params.id);
    res.json({ likes: newLikes });
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

app.delete('/api/diaries/:id', (req, res) => {
  db.prepare('DELETE FROM diaries WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Photos API
app.get('/api/photos', (req, res) => {
  const photos = db.prepare('SELECT * FROM photos ORDER BY date DESC').all();
  res.json(photos);
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

app.post('/api/photos', upload.single('photo'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  
  const { caption, date, category, description } = req.body;
  const filename = `/uploads/${req.file.filename}`;
  
  const result = db.prepare(`
    INSERT INTO photos (filename, caption, date, category, description) 
    VALUES (?, ?, ?, ?, ?)
  `).run(filename, caption, date, category || 'daily', description);
  
  res.json({ 
    id: result.lastInsertRowid, 
    filename, 
    caption, 
    date, 
    category: category || 'daily', 
    description 
  });
});

app.delete('/api/photos/:id', (req, res) => {
  const photo = db.prepare('SELECT * FROM photos WHERE id = ?').get(req.params.id);
  if (photo && photo.filename && photo.filename.startsWith('/uploads/')) {
    // Delete file if it exists (only for uploaded files, not emoji placeholders)
    try {
      const filePath = join(__dirname, '../public', photo.filename);
      if (existsSync(filePath)) {
        import('fs').then(fs => {
          fs.unlinkSync(filePath);
        });
      }
    } catch (e) {
      console.error('Error deleting file:', e);
    }
  }
  db.prepare('DELETE FROM photos WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// Categories API
app.get('/api/categories', (req, res) => {
  const categories = db.prepare('SELECT * FROM categories').all();
  res.json(categories);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Database: ${join(dataDir, 'growth.db')}`);
  console.log(`Uploads: ${uploadsDir}`);
});

export default app;
