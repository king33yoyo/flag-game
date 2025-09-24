# 🌍 国旗问答游戏 (Flag Quiz Game)

基于 Vue3 + TypeScript + Vite + uniapp 构建的国旗问答游戏，支持多平台运行。通过寓教于乐的方式帮助用户学习世界各国的国旗知识。

## 🎮 游戏特色

- 🎯 **双模式游戏** - 看图识国 & 看名识旗
- 🌍 **全球覆盖** - 涵盖170+国家和地区的国旗
- 🗺️ **区域选择** - 按大洲划分，针对性学习
- 📊 **实时统计** - 得分、正确率、错误追踪
- 🎨 **精美界面** - 渐变背景、流畅动画、响应式设计
- 💾 **进度保存** - 自动记忆用户偏好设置

## 🚀 快速开始

### 环境要求

- Node.js >= 16
- npm >= 8 或 yarn >= 1.22

### 安装依赖

```bash
# 克隆项目
git clone https://github.com/king33yoyo/flag-game.git
cd flag-quiz-game

# 安装依赖
npm install
```

### 开发运行

```bash
# H5 端开发 (推荐)
npm run dev:h5

# 微信小程序开发
npm run dev:mp

# App 端开发
npm run dev:app
```

### 构建部署

```bash
# H5 端构建
npm run build:h5

# 微信小程序构建
npm run build:mp

# App 端构建
npm run build:app
```

## 📁 项目架构

```
src/
├── components/          # 可复用组件
│   └── Loading.vue      # 加载组件
├── pages/              # 页面模块
│   ├── index/          # 游戏首页 (游戏模式选择)
│   ├── flag-game/      # 游戏主界面
│   ├── about/          # 国旗库浏览
│   └── flag-detail/    # 国家详情页
├── data/               # 数据层
│   └── flags.ts        # 国旗数据及工具函数
├── utils/              # 工具函数
│   ├── common.ts       # 通用工具 (时间格式化、防抖等)
│   ├── request.ts      # 网络请求封装
│   └── index.ts        # 统一导出
├── static/             # 静态资源
│   └── flags/          # 国旗图片 (170+ PNG)
├── App.vue             # 应用根组件
├── main.js             # 应用入口
├── pages.json          # 页面路由配置
└── manifest.json       # 应用清单配置
```

## 🎯 核心功能

### 1. 游戏模式

#### 🏁 看图识国模式
- 显示国旗图片，从4个选项中选择正确国家名称
- 支持中文国家名称识别
- 实时反馈正确/错误答案

#### 🏆 看名识旗模式
- 显示国家名称，从4个国旗选项中选择正确国旗
- 包含中英文国家名称
- 视觉化学习国旗特征

### 2. 区域选择

- 🌐 **全球模式** - 包含所有国家
- 🏔️ **亚洲** - 46个国家/地区
- 🏰 **欧洲** - 39个国家/地区
- 🗽 **北美洲** - 11个国家/地区
- 🌴 **南美洲** - 12个国家/地区
- 🦁 **非洲** - 46个国家/地区
- 🏝️ **大洋洲** - 14个国家/地区

### 3. 游戏机制

- **生命系统**: 3次错误机会，用完游戏结束
- **计分规则**: 每题10分，实时统计
- **防重复**: 智能避免重复题目
- **难度递增**: 随机出题，保持挑战性

## 📊 数据统计

### 国旗数据覆盖

```typescript
interface FlagData {
  id: number           // 唯一标识
  name: string        // 中文名称
  englishName: string // 英文名称
  continent: string   // 所属大洲
  capital: string     // 首都
  population: number  // 人口(万)
  area: number        // 面积(平方公里)
  language: string    // 官方语言
  currency: string    // 货币
  filename: string    // 图片文件名
}
```

### 数据规模

- **总计**: 170个国家和地区
- **图片资源**: 170+ PNG格式国旗图片
- **数据完整性**: 100% 覆盖基本信息
- **更新频率**: 定期更新国家信息

## 💻 技术栈

### 前端框架
- **Vue 3** - Composition API, 响应式系统
- **TypeScript** - 类型安全，代码质量保障
- **Vite** - 快速构建，热重载
- **SCSS** - CSS预处理器，模块化样式

### 跨平台框架
- **uniapp** - 一套代码，多端发布
- **H5** - 现代浏览器支持
- **微信小程序** - 原生小程序体验
- **App** - iOS/Android原生应用

### 开发工具
- **ESLint** - 代码规范检查
- **TypeScript** - 静态类型检查
- **Git** - 版本控制

## 🎨 界面设计

### 设计理念
- **简洁现代**: 扁平化设计，突出内容
- **色彩搭配**: 紫色渐变主题，视觉舒适
- **交互体验**: 流畅动画，即时反馈
- **响应式**: 适配不同屏幕尺寸

### 核心页面

1. **游戏首页** (`pages/index/index`)
   - 游戏模式选择卡片
   - 大洲区域选择网格
   - 渐变背景设计
   - 本地存储记忆功能

2. **游戏界面** (`pages/flag-game/index`)
   - 实时得分显示
   - 题目进度追踪
   - 错误次数统计
   - 双模式适配布局

3. **国旗库** (`pages/about/index`)
   - 搜索功能
   - 大洲分组展示
   - 网格化布局
   - 快速导航

4. **国家详情** (`pages/flag-detail/index`)
   - 大图展示
   - 详细信息表格
   - 相关操作按钮
   - 错误处理机制

## 🔧 开发指南

### 添加新国家

1. **准备图片资源**
   ```bash
   # 将PNG图片放入 static/flags/ 目录
   # 命名格式: [国家代码].png (如: cn.png)
   ```

2. **更新数据文件**
   ```typescript
   // src/data/flags.ts
   {
     id: 171,
     name: '国家名称',
     englishName: 'Country Name',
     continent: '大洲',
     capital: '首都',
     population: 1000,
     area: 100000,
     language: '官方语言',
     currency: '货币',
     filename: 'country.png'
   }
   ```

### 自定义游戏规则

```typescript
// 修改游戏参数
const GAME_CONFIG = {
  maxErrors: 3,        // 最大错误次数
  scorePerQuestion: 10, // 每题分数
  optionsCount: 4,     // 选项数量
  timeLimit: 0         // 时间限制(0为无限制)
}
```

### 添加新游戏模式

1. 在 `pages/flag-game/index.vue` 中添加模式逻辑
2. 更新数据获取和选项生成算法
3. 添加对应的UI组件和样式
4. 在游戏首页添加模式入口

## 📱 平台适配

### H5 端优化
- 响应式布局适配
- 触摸交互优化
- 浏览器兼容性
- 性能优化

### 小程序优化
- 分包加载策略
- 小程序API适配
- 用户体验优化
- 包大小控制

### App 端优化
- 原生功能集成
- 离线数据缓存
- 启动速度优化
- 设备适配

## 🚀 部署指南

### H5 部署

```bash
# 构建生产版本
npm run build:h5

# 部署文件位于 dist/build/h5/
# 可直接部署到静态服务器
```

### 微信小程序发布

```bash
# 构建小程序版本
npm run build:mp

# 使用微信开发者工具导入 dist/build/mp-weixin/
# 提交审核发布
```

### App 打包

```bash
# 构建App版本
npm run build:app

# 使用 HBuilderX 导入项目
# 选择云打包或本地打包
```

## 🧪 测试

```bash
# 类型检查
npm run type-check

# 代码规范检查
npm run lint

# 手动测试路径
# 1. 游戏流程测试
# 2. 数据准确性验证
# 3. 跨平台兼容性测试
# 4. 性能测试
```

## 📈 性能优化

### 图片优化
- 国旗图片压缩到合理尺寸
- 使用WebP格式替代PNG (可选)
- 图片懒加载机制

### 代码优化
- 组件按需加载
- 路由懒配置
- 代码分割策略

### 缓存策略
- 本地存储用户偏好
- 国旗数据缓存
- API请求缓存

## 🔒 安全考虑

- ✅ 所有数据均为静态公开信息
- ✅ 无用户隐私数据收集
- ✅ 图片资源均为公开版权
- ✅ 代码开源，可审查安全性

## 🤝 贡献指南

### 贡献方式
1. **Fork** 项目到个人账号
2. **Clone** 到本地开发环境
3. **Create** 新分支进行开发
4. **Commit** 规范的提交信息
5. **Push** 到个人远程仓库
6. **Create** Pull Request

### 提交规范

```bash
# 功能添加
git commit -m "feat: 添加欧洲国家数据"

# 问题修复
git commit -m "fix: 修复图片加载失败问题"

# 文档更新
git commit -m "docs: 更新README文档"

# 样式调整
git commit -m "style: 优化游戏界面样式"
```

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。

## 📞 联系方式

- **项目地址**: https://github.com/king33yoyo/flag-game
- **问题反馈**: 通过 GitHub Issues
- **开发者**: king33yoyo

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者，以及开源社区的宝贵资源。

---

*让学习国旗知识变得更有趣！* 🎌