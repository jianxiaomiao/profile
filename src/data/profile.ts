export const links = {
  github: 'https://github.com/jianxiaomiao',
  website: 'https://myxiaomiao.com',
  portfolio: 'https://jianxiaomiao.github.io/portal/'
}

export const sections = [
  { id: 'works', title: '精选项目', en: 'Selected Works' },
  { id: 'systems', title: '系统协作', en: 'System Interconnect' },
  { id: 'practice', title: '工程实践', en: 'Engineering Practice' },
  { id: 'stack', title: '技术栈', en: 'Technical Stack' },
  { id: 'about', title: '关于我', en: 'About Me' }
]

export type Section = (typeof sections)[number]

export const projects = [
  {
    name: 'Nexus', repo: 'Nexus', title: '开发者 API 平台',
    description: '开发者在控制台签发 API Key、查询应用配额和调用记录。受理异步截图任务时，平台在短事务中扣减配额。配置 Webhook 后，任务结束时会尝试发送通知。',
    tags: ['Java 21', 'Spring Boot 4.1.1', 'MySQL 8.4', 'Redis', 'Vue 3']
  },
  {
    name: 'FlowOps', repo: 'flowOps', title: '多租户工单与工作流系统',
    description: '接收 Nexus 异步投递的工单，从分派、认领到方案确认，全程记录状态变化。用版本号校验并发操作，避免重复接单。',
    tags: ['Spring Boot 3.5.16', 'MyBatis-Plus', 'RabbitMQ']
  },
  {
    name: 'NewCrisp', repo: 'newCrisp', title: '实时客服工作台',
    description: '访客通过嵌入式聊天窗发起咨询，客服在工作台接待和转派会话。重连后，客户端按当前会话的消息序号补拉后续消息。',
    tags: ['Spring Boot 4.1.1', 'WebSocket', 'Vue 3']
  },
  {
    name: 'Read', repo: 'Read', title: '桌面 AI 文档阅读器',
    description: '在同一窗口中预览 PDF、DOCX 文档，使用 AI 助手和 MCP 工具，也能安排定时任务并查看执行记录。',
    tags: ['Electron', 'Vue 3', 'MCP']
  },
  {
    name: 'Portal', repo: 'portal', title: '交互式作品集',
    description: '把项目入口设计成 Codeville 微缩小镇里的站点。滚动驱动镜头切换，访客可以在建筑旁试用项目交互。',
    tags: ['Three.js', 'Vue 3', 'TypeScript'], demo: links.portfolio
  },
  {
    name: 'WebTsglxt', repo: 'WebTsglxt', title: '在线阅读与交流书屋',
    description: '从个人书架进入分章阅读，保存书签后可自动创建知识图谱节点，在阅读之外还能和书友实时交流。',
    tags: ['Jakarta Servlet', 'Vue 3', 'AntV X6']
  }
]

export const stack = [
  ['主要实践', 'Core', '后端与前端', 'Java 21 · Spring Boot · Spring Security · MyBatis-Plus · MySQL 8.4 · Redis · RabbitMQ · Vue 3 · TypeScript'],
  ['工程工具与基础设施', 'Engineering', '测试与交付', 'JUnit · Mockito · Playwright · GitHub Actions · Docker Compose · Nginx · Prometheus · Grafana'],
  ['AI Agent 与开发工具', 'Exploration', '持续探索', 'Spring AI · Ollama · MCP · Electron']
] as const
