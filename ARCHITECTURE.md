# DIY 装机兼容性检测 - 组件结构说明

## 项目概述

基于 React 18 + D3.js + TypeScript 的 DIY 配件兼容性互动力导向图应用。通过可视化的方式展示 PC 配件之间的物理兼容和电气约束关系，帮助用户快速判断配件组合是否兼容。

---

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.3.1 | UI 框架 |
| TypeScript | 5.8.3 | 类型安全 |
| D3.js | 7.9.0 | 力导向图可视化 |
| Zustand | 5.0.3 | 状态管理 |
| Tailwind CSS | 3.4.17 | 样式框架 |
| Vite | 6.3.5 | 构建工具 |
| Express | 4.21.0 | 静态文件服务 |
| Lucide React | 0.511.0 | 图标库 |

---

## 目录结构

```
tl-0035-1/
├── public/
│   └── diagrams/              # 接口示意图 SVG 文件
│       ├── lga1700-cpu.svg
│       ├── am5-cpu.svg
│       ├── b760-motherboard.svg
│       ├── z790-motherboard.svg
│       ├── b650-motherboard.svg
│       ├── ddr5-memory.svg
│       ├── ddr4-memory.svg
│       ├── psu-750w.svg
│       ├── psu-850w.svg
│       ├── aio-360.svg
│       └── air-cooler.svg
├── src/
│   ├── components/            # React 组件
│   │   ├── ForceGraph.tsx     # D3 力导向图核心组件
│   │   └── Empty.tsx          # 空状态组件
│   ├── data/                  # 静态数据
│   │   ├── parts.ts           # 16 件配件数据
│   │   └── relations.ts       # 配件兼容关系数据
│   ├── hooks/                 # 自定义 Hooks
│   │   └── useTheme.ts        # 主题 Hook
│   ├── lib/                   # 工具库
│   │   └── utils.ts           # 通用工具函数 (cn)
│   ├── pages/                 # 页面组件
│   │   └── Home.tsx           # 主页面
│   ├── store/                 # 状态管理
│   │   └── useGraphStore.ts   # Zustand 全局状态
│   ├── types/                 # TypeScript 类型定义
│   │   └── index.ts           # 类型定义与常量
│   ├── utils/                 # 工具函数
│   │   ├── compatibility.ts   # 兼容性检测逻辑
│   │   ├── debounce.ts        # 防抖函数
│   │   ├── nodeSize.ts        # 节点大小计算
│   │   └── search.ts          # 搜索匹配逻辑
│   ├── App.tsx                # 根组件
│   ├── main.tsx               # 应用入口
│   └── index.css              # 全局样式
├── server.js                  # Node.js 静态服务
├── Dockerfile                 # Docker 镜像构建
├── docker-compose.yml         # Docker Compose 配置
└── package.json               # 项目依赖
```

---

## 核心组件说明

### 1. [ForceGraph.tsx](file:///c:/Users/benzhi/Desktop/solo0611/%E9%A1%B9%E7%9B%AE/tl-0035-1/src/components/ForceGraph.tsx)

**核心功能**：D3 力导向图的渲染与交互

#### 主要特性：
- **力导向布局**：使用 `d3.forceSimulation` 实现物理仿真
  - `force('link')`：根据兼容关系调整连线距离和强度
  - `force('charge')`：节点间斥力，防止重叠
  - `force('center')`：居中引力
  - `force('collision')`：碰撞检测，基于节点半径

- **节点渲染**：
  - 芯片组节点：六边形，支持 +/- 折叠/展开指示
  - 配件节点：圆形，大小随价格区间权重变化
  - 节点状态：正常、选中（金色边框）、搜索匹配（粉色发光）、不兼容（灰色虚线边框）

- **交互行为**：
  - 拖拽：`d3.drag` 支持节点重新布局
  - 单击：选中 CPU/主板，或折叠/展开芯片组
  - 双击：打开规格卡片弹窗
  - 鼠标悬停：高亮相关节点和连线，显示冲突原因
  - 滚轮缩放：`d3.zoom` 支持视图缩放和平移

- **搜索居中**：通过 `panToNode` 函数实现平滑过渡动画

### 2. [Home.tsx](file:///c:/Users/benzhi/Desktop/solo0611/%E9%A1%B9%E7%9B%AE/tl-0035-1/src/pages/Home.tsx)

**核心功能**：主页面布局与用户交互入口

#### 页面结构：
```
┌───────────────────────────────────────────────────────────┐
│  Header: 标题 + 搜索框                                     │
├──────────────┬────────────────────────────────────────────┤
│  Sidebar     │  ForceGraph 力导向图                        │
│  ┌────────┐  │                                            │
│  │ 当前选择 │  │  - 16 个配件节点                          │
│  │ CPU/主板 │  │  - 兼容/冲突连线                          │
│  ├────────┤  │  - 节点拖拽、双击                           │
│  │ 图例说明 │  │  - 缩放平移                               │
│  ├────────┤  │                                            │
│  │ 操作提示 │  │                                            │
│  └────────┘  │                                            │
└──────────────┴────────────────────────────────────────────┘
                          ┌─────────────────┐
                          │ 规格卡片 Modal  │
                          │  - 接口示意图   │
                          │  - 详细规格     │
                          └─────────────────┘
```

#### 主要功能：
- **搜索框**：实时搜索配件，高亮匹配节点并自动居中
- **当前选择面板**：显示选中的 CPU 和主板，展示兼容性状态
- **图例说明**：可折叠的图例，解释节点颜色和连线含义
- **规格卡片**：双击节点弹出，展示配件详细规格和接口示意图
- **窗口 resize 防抖**：200ms 防抖延迟，避免频繁重绘

### 3. [useGraphStore.ts](file:///c:/Users/benzhi/Desktop/solo0611/%E9%A1%B9%E7%9B%AE/tl-0035-1/src/store/useGraphStore.ts)

**核心功能**：Zustand 全局状态管理

#### 状态字段：
| 字段 | 类型 | 说明 |
|------|------|------|
| `nodes` | `Part[]` | 所有配件节点数据 |
| `links` | `PartRelation[]` | 所有配件关系数据 |
| `selection` | `SelectionState` | 当前选中的 CPU 和主板 |
| `searchQuery` | `string` | 搜索关键词 |
| `collapsedChipsets` | `Set<string>` | 已折叠的芯片组 ID |
| `compatibilityResults` | `Map<string, CompatibilityResult>` | 兼容性检测结果 |
| `highlightedNodeIds` | `Set<string>` | 搜索高亮的节点 ID |
| `d3Nodes` | `D3PartNode[]` | D3 仿真节点（含坐标） |

#### 核心方法：
- `selectPart(part)`：选择/取消选择 CPU 或主板，触发兼容性重算
- `toggleChipsetCollapse(chipsetId)`：折叠/展开芯片组
- `highlightNodes(nodeIds)`：高亮搜索匹配节点
- `getVisibleNodes()`：根据折叠状态获取可见节点
- `getVisibleLinks()`：根据可见节点获取可见连线
- `recalculateCompatibility()`：重新计算所有配件兼容性

---

## 数据结构说明

### [types/index.ts](file:///c:/Users/benzhi/Desktop/solo0611/%E9%A1%B9%E7%9B%AE/tl-0035-1/src/types/index.ts)

#### Part （配件）
```typescript
interface Part {
  id: string;                    // 唯一标识
  name: string;                  // 型号名称
  brand: string;                 // 品牌
  category: PartCategory;        // 分类
  price: number;                 // 价格
  specs: Record<string, any>;    // 规格参数
  interfaceDiagram: string;      // 接口示意图路径
  chipsetId?: string;            // 所属芯片组（用于折叠）
  isChipset?: boolean;           // 是否为芯片组节点
  socket?: string;               // CPU 插槽
  memoryType?: string[];         // 支持的内存类型
  tdp?: number;                  // 热设计功耗
}
```

#### PartRelation （配件关系）
```typescript
interface PartRelation {
  id: string;
  source: string;                // 源节点 ID
  target: string;                // 目标节点 ID
  type: 'physical' | 'electrical'; // 关系类型
  compatible: boolean;           // 是否兼容
  conflictReason?: string;       // 冲突原因
}
```

---

## 工具函数说明

### 1. [compatibility.ts](file:///c:/Users/benzhi/Desktop/solo0611/%E9%A1%B9%E7%9B%AE/tl-0035-1/src/utils/compatibility.ts)

**兼容性检测逻辑**：
- **CPU ↔ 主板**：检查插槽是否匹配
- **内存**：检查 CPU 和主板是否支持该内存类型
- **散热器**：检查插槽支持和 TDP 散热能力
- **电源**：检查功率是否足够（CPU TDP + 200W 余量）

### 2. [search.ts](file:///c:/Users/benzhi/Desktop/solo0611/%E9%A1%B9%E7%9B%AE/tl-0035-1/src/utils/search.ts)

**搜索匹配逻辑**：
- 匹配字段：名称、品牌、ID、所有规格参数
- 大小写不敏感
- 支持部分匹配

### 3. [nodeSize.ts](file:///c:/Users/benzhi/Desktop/solo0611/%E9%A1%B9%E7%9B%AE/tl-0035-1/src/utils/nodeSize.ts)

**节点大小计算**：
- 价格区间映射：¥100 → 半径 20px，¥3500 → 半径 50px
- 线性插值，价格越高节点越大
- 芯片组固定半径 40px

### 4. [debounce.ts](file:///c:/Users/benzhi/Desktop/solo0611/%E9%A1%B9%E7%9B%AE/tl-0035-1/src/utils/debounce.ts)

**防抖函数**：
- 用于窗口 resize 事件
- 延迟 200ms 执行，避免拖拽过程中频繁抖动

---

## 数据流图

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  用户交互   │────▶│  Home.tsx    │────▶│ useGraphStore │
└─────────────┘     └──────────────┘     └──────┬──────┘
         ▲                                        │
         │                                        ▼
         │                                ┌──────────────┐
         │                                │ compatibility│
         │                                │   utils.ts   │
         │                                └──────┬──────┘
         │                                        │
         │                                        ▼
         │                                ┌──────────────┐
         │                                │  更新状态    │
         │                                └──────┬──────┘
         │                                        │
         │                                        ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  视图更新   │◀────│ ForceGraph   │◀────│ 状态变更    │
└─────────────┘     └──────────────┘     └─────────────┘
```

---

## Docker 部署说明

### 构建并运行

```bash
# 使用 docker-compose
docker-compose up -d --build

# 或单独使用 docker
docker build -t diy-compatibility-graph .
docker run -p 3000:3000 diy-compatibility-graph
```

### 访问地址
- 应用：http://localhost:3000
- 健康检查：http://localhost:3000/api/health

### 镜像特点
- 多阶段构建：构建阶段和运行阶段分离，减小镜像体积
- Alpine 基础镜像：轻量级，安全
- 健康检查：自动检测服务状态
- 生产环境配置：NODE_ENV=production

---

## 初始配件清单（16 件）

| 分类 | 型号 | 价格 |
|------|------|------|
| **芯片组** | LGA1700 (Intel) | ¥0 |
| **芯片组** | AM5 (AMD) | ¥0 |
| **CPU** | Intel i7-13700K | ¥3299 |
| **CPU** | Intel i5-13400F | ¥1499 |
| **CPU** | AMD Ryzen 7 7700X | ¥2999 |
| **CPU** | AMD Ryzen 5 7600X | ¥1999 |
| **主板** | MSI B760M 迫击炮 | ¥1299 |
| **主板** | ASUS Z790-A 吹雪 | ¥2499 |
| **主板** | ASRock B650 钢铁传奇 | ¥1599 |
| **内存** | G.Skill DDR5 6000MHz 32GB | ¥899 |
| **内存** | Corsair DDR5 6400MHz 32GB | ¥1299 |
| **内存** | Team DDR4 3600MHz 32GB | ¥599 |
| **电源** | Corsair RM750e 金牌全模 | ¥799 |
| **电源** | Corsair HX850i 白金全模 | ¥1299 |
| **散热器** | NZXT 龙神360 ARGB | ¥1499 |
| **散热器** | DeepCool 玄冰400 V5 | ¥129 |

---

## 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 类型检查
npm run check

# 代码检查
npm run lint

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 启动 Node 静态服务
node server.js
```
