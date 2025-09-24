# uniapp 脚手架

基于 Vue3 + TypeScript + Vite 构建的 uniapp 脚手架项目，支持 H5、小程序、App 多端开发。

## ✨ 特性

- 🚀 **快速开发** - 一套代码，多端运行
- 🎨 **Vue3** - 使用 Composition API，开发体验更佳
- 📱 **多端支持** - 支持 H5、小程序、App 等多平台
- 🔧 **TypeScript** - 完整的 TypeScript 支持
- ⚡ **Vite** - 极致的开发体验
- 📦 **丰富生态** - 基于 uniapp 生态系统

## 📦 安装

```bash
# 克隆项目
git clone <repository-url>
cd uniapp-scaffold

# 安装依赖
npm install
# 或
yarn install
# 或
pnpm install
```

## 🚀 开发

```bash
# H5 端开发
npm run dev:h5

# 微信小程序开发
npm run dev:mp

# App 端开发
npm run dev:app
```

## 📦 构建

```bash
# H5 端构建
npm run build:h5

# 微信小程序构建
npm run build:mp

# App 端构建
npm run build:app
```

## 📁 项目结构

```
src/
├── components/          # 组件目录
├── pages/              # 页面目录
│   ├── index/          # 首页
│   └── about/          # 关于页面
├── static/             # 静态资源
├── styles/             # 样式文件
├── utils/              # 工具函数
├── App.vue             # 应用根组件
├── main.js             # 入口文件
├── pages.json          # 页面配置
└── manifest.json       # 应用配置
```

## 🔧 配置

### 环境变量

在项目根目录创建 `.env` 文件：

```env
# 开发环境
VITE_APP_TITLE=uniapp脚手架
VITE_APP_API_BASE_URL=https://api.example.com
```

### TypeScript 配置

项目已配置完整的 TypeScript 支持，包括：

- 类型检查
- 代码提示
- 编译时错误检查

### 样式配置

- 使用 SCSS 预处理器
- 全局样式变量
- 响应式设计支持

## 📖 使用指南

### 页面开发

1. 在 `src/pages` 目录下创建页面文件夹
2. 创建 `index.vue` 文件
3. 在 `src/pages.json` 中配置页面路由

### 组件开发

1. 在 `src/components` 目录下创建组件
2. 使用 Vue3 Composition API 开发
3. 支持全局组件注册

### 网络请求

```typescript
import { get, post } from '@/utils/request'

// GET 请求
const data = await get('/api/user')

// POST 请求
const result = await post('/api/user/create', { name: '张三' })
```

### 工具函数

```typescript
import { formatTime, debounce, showToast } from '@/utils'

// 格式化时间
const time = formatTime(Date.now())

// 防抖处理
const handleSearch = debounce((keyword: string) => {
  console.log('搜索：', keyword)
}, 300)

// 显示提示
showToast('操作成功')
```

## 🎯 支持平台

- **H5** - 现代浏览器
- **微信小程序** - 微信开发者工具
- **支付宝小程序** - 支付宝开发者工具
- **百度小程序** - 百度开发者工具
- **App** - iOS/Android 原生应用

## 🔗 相关链接

- [uniapp 官方文档](https://uniapp.dcloud.net.cn/)
- [Vue3 官方文档](https://v3.vuejs.org/)
- [TypeScript 官方文档](https://www.typescriptlang.org/)
- [Vite 官方文档](https://vitejs.dev/)

## 📄 许可证

[MIT](LICENSE)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系

如有问题，请提交 Issue 或联系开发者。