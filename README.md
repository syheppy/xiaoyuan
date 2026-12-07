# 建院闲置 · 广东建院校园二手流转集市

面向**广东建设职业技术学院**在校师生的移动端校园二手闲置流转 Web 应用原型。围绕**清远校区（省职教城主校区）**与**广州校区（白云丛云路校区）**的真实校园生活场景，聚焦「实名校友认证、校内当面验货、零快递费自提」，打通从逛好物、发闲置、提求购、在线沟通到约定校园面交的完整闭环。

## 核心功能

### 1. 首页与双校区流转
- 支持 **清远校区 / 广州校区** 切换（`src/components/CampusSelectView.tsx`），联动过滤本校区自提好物与默认自提点。
- 内置四大校园主题专区：**毕业清仓、新生专区、教材课件、免费互助**（`src/components/FreshmanZoneView.tsx`），搭配双列瀑布流展示、关键词搜索与分类筛选（`src/components/HomeView.tsx`）。

### 2. 商品详情与多视角实拍
- 支持点击主图或圆点指示器切换多视角实拍（`src/components/ItemDetailView.tsx`），展示原价对比、0 元免费互助、成色与交接细节说明、校友实名信用信息，以及一键收藏、分享、「聊一聊」与「约建院面交」。

### 3. 求购广场与供需撮合
- **求购广场**（`src/components/WantedPlazaView.tsx`）：支持按「当前校区 / 全校求购」筛选两校区求购需求。
- **发布求购**（`src/components/PostWantedView.tsx`）：独立全屏发布页，支持心理预算区间、参考示例填入、分类/院系选择及自定义校内自提地点。
- **我有闲置**（`src/components/RespondWantedView.tsx`）：支持从在售闲置选择或新填物品报价，实时评估出价与买家预算匹配度，并一键带商品卡发起面交沟通。

### 4. 极简闲置发布
- 支持最多 9 张本地实拍图上传（`src/components/PublishItemView.tsx`）、居中自适应价格输入（`src/components/PriceInputBox.tsx`）、0 元免费赠送开关、成色/分类/流转方式折叠点选，以及预设与自定义面交地点。

### 5. 消息中心与校内面交协商
- **消息中心**（`src/components/MessagesView.tsx`）：区分普通校友沟通与「建院流转小助手」官方安全通知两种交互逻辑。
- **聊天详情**（`src/components/ChatDetailView.tsx`）：内置商品悬浮条、图文/语音消息、议价、校内当面付模拟以及支持自定义地点的**面交约定卡片**。

### 6. 个人中心与安全保障
- 包含个人中心（`ProfileView.tsx`）、我的收藏（`FavoritesView.tsx`）、在售管理（`MyListingsView.tsx`）、已出/买到记录（`SoldItemsView.tsx`、`PurchasedItemsView.tsx`）、面交凭据（`MeetupRecordsView.tsx`）、安全面交公约（`SafetyGuideView.tsx`）、校园服务台（`SupportAssistantView.tsx`）、设置偏好（`SettingsView.tsx`）及实名学生认证注册页（`RegisterView.tsx`）。
- 宽屏桌面端配备左侧全站页面快捷预览切换栏，方便演示与体验全部页面。

## 设计与工程亮点
- **视觉体系**：温暖珊瑚橙（`#E0634B` / `#CC4730`）搭配清翠认证绿（`#0F8B6D`）与通透中性灰白，全站统一 `430px` 移动端视口与一致的顶/底导航栏高度。
- **自定义图标系统**：结合 `lucide-react` 与自绘双色 SVG 图标集（`src/components/CampusIcons.tsx`），统一底栏、专区与校园定位视觉语言。
- **可测试数据逻辑**：商品/求购筛选、预算评估、求购构建与表单校验逻辑集中在 `src/data/marketplaceData.ts`，配套单元测试（`src/data/marketplaceData.test.ts`）。

## 技术栈
- **框架与构建**：React 19 + TypeScript 7 + Vite 8
- **样式与动效**：Tailwind CSS v4 + `motion`
- **图标库**：`lucide-react` + 自定义双色 SVG

## 本地运行

确保本机已安装 Node.js：

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器（默认 3000 端口）
npm run dev

# 3. 类型检查
npm run lint

# 4. 生产环境构建
npm run build

# 5. 运行单元测试
npx tsx --test src/data/marketplaceData.test.ts
```
