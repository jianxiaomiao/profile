import { links } from './profile'

const nexus = links.github + '/Nexus/blob/main/'
const api = nexus + 'nexus-server/src/main/java/com/nexus/'
const tests = nexus + 'nexus-server/src/test/java/com/nexus/'
const flow = links.github + '/flowOps/blob/main/demo/src/'
const chat = links.github + '/newCrisp/blob/main/'

export const systems = [
  {
    name: 'Nexus', repo: 'Nexus', role: '开发者 API 平台',
    detail: '提交工单时，Nexus 保存申请并异步投递给 FlowOps。打开在线客服时，Nexus 向 NewCrisp 申请一次性授权。',
    file: api + 'supportchat/NexusChatController.java', label: '客服接入'
  },
  {
    name: 'FlowOps', repo: 'flowOps', role: '工单接收与流转',
    detail: '接收 Nexus 的 HTTP 请求，将新工单放入指定部门的待领取队列，并回传工单号。同一事件再次送达时，核对请求内容后返回原工单。',
    file: flow + 'main/java/com/example/demo/integration/ExternalTicketService.java', label: '工单接入'
  },
  {
    name: 'NewCrisp', repo: 'newCrisp', role: '在线客服与会话',
    detail: '用户打开聊天窗口时，NewCrisp 会向 Nexus 回查会话状态。核验通过后建立客服会话，后续消息由 NewCrisp 处理，工单另从控制台提交。',
    file: chat + 'src/main/java/com/newcrisp/identity/NexusLaunchService.java', label: '会话核验'
  }
] as const

type Practice = {
  title: string
  repo: string
  question: string
  mechanism: string
  solution: string
  evidence: [string, string][]
}

export const practices: Practice[] = [
  {
    title: '可靠投递', repo: 'Nexus / FlowOps',
    question: '工单已保存，发送前服务重启怎么办？',
    mechanism: 'Transactional Outbox',
    solution: '工单和待投递事件在同一个 MySQL 事务中提交。服务恢复后，后台任务继续扫描待发事件，用原事件 ID 请求 FlowOps，收到有效回执再标记成功。',
    evidence: [['事务实现', api + 'support/SupportTicketService.java'], ['丢失回执验收', nexus + 'docs/FLOWOPS_INTEGRATION.md']]
  },
  {
    title: 'Webhook 恢复', repo: 'Nexus',
    question: '通知发到一半，投递进程退出了怎么办？',
    mechanism: '有限重试 · 租约与认领令牌',
    solution: '可重试的失败按计划重发。进程退出后，恢复任务回收过期租约，让其他 Worker 重新认领。提交结果时校验令牌和租约，防止旧进程覆盖新结果。',
    evidence: [['重试测试', tests + 'webhook/dispatch/WebhookWorkerIntegrationTests.java'], ['进程退出测试', tests + 'webhook/dispatch/WebhookJvmCrashIntegrationTests.java']]
  },
  {
    title: '幂等与并发', repo: 'FlowOps',
    question: '如何防止重复建单和两个人同时接单？',
    mechanism: '唯一约束 · 乐观锁',
    solution: '导入时核对外部工单号、事件 ID 和请求摘要，完全匹配才返回原工单。认领时把版本号、部门、待领取状态和处理人为空写入更新条件，只有更新成功的一方能接单。',
    evidence: [['重放测试', flow + 'test/java/com/example/demo/integration/ExternalTicketServiceTest.java'], ['认领逻辑', flow + 'main/java/com/example/demo/service/impl/TicketServiceImpl.java#L247-L264']]
  },
  {
    title: 'MySQL 事务与死锁', repo: 'Nexus',
    question: '配额扣减和用量写入为什么会互相等待？',
    mechanism: '短事务 · 统一父表锁顺序',
    solution: '用两条连接复现死锁，发现用量写入的外键检查先锁 API Key，再锁 Application，与扣减路径相反。改为在独立短事务内先锁 Application，再锁 API Key，最后插入用量记录。',
    evidence: [['死锁实验', nexus + 'docs/OBSERVABILITY_BASELINE.md?plain=1#L237-L262'], ['锁顺序测试', tests + 'usage/QuotaUsageLockOrderIntegrationTests.java']]
  },
  {
    title: 'Redis 与并发配额', repo: 'Nexus',
    question: '能用缓存里的用量来扣减配额吗？',
    mechanism: '短时缓存 · 并发回源合并 · 条件更新',
    solution: '启用 Redis 后，在同一实例内合并同一摘要的并发回源。扣减配额仍在 MySQL 短事务里执行，锁定应用和密钥后按条件更新，依据受影响行数判断是否还有配额。',
    evidence: [['缓存集成测试', tests + 'usage/cache/UsageSummaryRedisCacheIntegrationTests.java'], ['配额扣减', api + 'quota/service/ApplicationQuotaService.java#L123-L160']]
  },
  {
    title: '自动化测试与 CI', repo: 'NewCrisp',
    question: '怎样在 CI 中验证真实的浏览器操作？',
    mechanism: 'GitHub Actions · Maven · Playwright',
    solution: '把前端类型检查、构建和后端单元测试放进 CI。浏览器用例在隔离的 MySQL 8.4 环境中运行，失败时保留测试产物，便于复查用户操作。',
    evidence: [['CI 配置', chat + '.github/workflows/ci.yml'], ['客服流程用例', chat + 'e2e/support-ops.spec.mjs']]
  }
]
