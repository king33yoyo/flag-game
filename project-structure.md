# 项目结构说明

```
uniapp-scaffold/
├── src/                          # 源代码目录
│   ├── components/              # 组件目录
│   │   ├── ButtonGroup.vue      # 按钮组组件
│   │   ├── Card.vue            # 卡片组件
│   │   └── Loading.vue         # 加载组件
│   ├── pages/                  # 页面目录
│   │   ├── index/              # 首页
│   │   │   └── index.vue       # 首页组件
│   │   ├── about/              # 关于页面
│   │   │   └── index.vue       # 关于页面组件
│   │   └── demo/               # 组件示例页面
│   │       └── index.vue       # 组件示例页面组件
│   ├── static/                 # 静态资源
│   │   ├── tab-home.png        # 首页标签图标
│   │   ├── tab-home-active.png # 首页标签选中图标
│   │   ├── tab-about.png       # 关于标签图标
│   │   └── tab-about-active.png # 关于标签选中图标
│   ├── styles/                 # 样式文件
│   │   └── variables.scss      # 全局样式变量
│   ├── utils/                  # 工具函数
│   │   ├── common.ts          # 通用工具函数
│   │   ├── request.ts         # 网络请求工具
│   │   └── index.ts           # 工具函数导出
│   ├── App.vue                # 应用根组件
│   ├── main.js                # 入口文件
│   ├── pages.json             # 页面配置文件
│   └── manifest.json          # 应用配置文件
├── .env                        # 环境变量配置（开发环境）
├── .env.production             # 环境变量配置（生产环境）
├── .gitignore                 # Git 忽略文件
├── package.json               # 项目依赖配置
├── project-structure.md       # 项目结构说明
├── README.md                  # 项目说明文档
├── tsconfig.json             # TypeScript 配置
├── tsconfig.node.json        # Node TypeScript 配置
└── vite.config.ts            # Vite 配置
```

## 核心文件说明

### 入口文件
- **src/main.js** - 应用入口文件，创建 Vue 应用实例
- **src/App.vue** - 应用根组件，定义全局样式和结构

### 配置文件
- **src/pages.json** - 页面路由配置，包含页面路径、样式、导航栏等配置
- **src/manifest.json** - 应用清单配置，包含应用信息、权限、平台配置等
- **vite.config.ts** - Vite 构建工具配置，包含插件、别名、服务器等配置
- **tsconfig.json** - TypeScript 配置，包含类型检查、编译选项等配置

### 工具函数
- **src/utils/common.ts** - 通用工具函数，包含时间格式化、防抖节流、深拷贝等
- **src/utils/request.ts** - 网络请求工具，封装了 uni.request，支持 GET/POST/PUT/DELETE 等方法
- **src/utils/index.ts** - 工具函数统一导出文件

### 组件
- **src/components/ButtonGroup.vue** - 按钮组组件，支持多种类型按钮
- **src/components/Card.vue** - 卡片组件，支持标题、内容、底部插槽
- **src/components/Loading.vue** - 加载组件，全局加载提示

### 样式
- **src/styles/variables.scss** - 全局样式变量，包含颜色、字体、间距等定义

### 页面
- **src/pages/index/index.vue** - 首页，展示应用主要功能和介绍
- **src/pages/about/index.vue** - 关于页面，展示应用信息和版本
- **src/pages/demo/index.vue** - 组件示例页面，展示组件使用方法

## 开发指南

### 新增页面
1. 在 `src/pages` 目录下创建新页面文件夹
2. 创建 `index.vue` 文件
3. 在 `src/pages.json` 中添加页面配置

### 新增组件
1. 在 `src/components` 目录下创建组件文件
2. 使用 Vue3 Composition API 开发组件
3. 在页面中导入使用

### 新增工具函数
1. 在 `src/utils` 目录下创建工具函数文件
2. 在 `src/utils/index.ts` 中导出

### 样式开发
1. 使用 SCSS 预处理器
2. 使用全局变量定义样式
3. 遵循 BEM 命名规范

## 部署说明

### H5 端部署
1. 执行 `npm run build:h5` 构建项目
2. 将 `dist/build/h5` 目录下的文件部署到服务器

### 小程序部署
1. 执行 `npm run build:mp` 构建项目
2. 使用 HBuilderX 或开发者工具导入项目
3. 在开发者工具中上传代码

### App 端部署
1. 执行 `npm run build:app` 构建项目
2. 使用 HBuilderX 打包成 App
3. 发布到应用商店