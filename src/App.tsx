import { useState, useEffect, useRef } from "react";
import { 
  Send, Sparkles, Copy, Check, Database, Cpu, Clock, 
  Terminal, ArrowUpRight, ArrowDownRight, Layers, Globe, 
  RefreshCw, Flame, ChevronRight, Zap, ShieldAlert, BarChart3,
  Sliders, Calculator, TrendingUp, CheckSquare, Square, MessageSquare, 
  PlusCircle, Play, Activity, HardDrive, AlertCircle, Trash2, HelpCircle,
  Code2, Users, Briefcase, Settings, ArrowRight, CheckCircle2, Lock,
  Sun, Moon, Monitor, ArrowLeft, Star, MapPin, Wrench, Car, Plus, Phone
} from "lucide-react";
import { Task, NotionNode, LeadReportItem, ChatMessage } from "./types";
import { DASHBOARD_HTML } from "./dashboardHtml";

interface SystemLog {
  timestamp: string;
  level: string;
  source: string;
  message: string;
}

export default function App() {
  // Theme Engine: 'light' | 'dark' | 'system'
  const [themeMode, setThemeMode] = useState<"light" | "dark" | "system">("light");
  const [isDark, setIsDark] = useState<boolean>(false);

  // Entry Portal States
  const [isEntered, setIsEntered] = useState<boolean>(false);
  const [isEnteringLoading, setIsEnteringLoading] = useState<boolean>(false);
  const [selectedRole, setSelectedRole] = useState<"consumer" | "manager" | "staff" | "admin" | "partner" | null>(null);
  const [enteringProgress, setEnteringProgress] = useState<string>("");
  const [enteringProgressStep, setEnteringProgressStep] = useState<number>(0);
  const [showCorporateSubRoles, setShowCorporateSubRoles] = useState<boolean>(false);

  // Navigation: 'consumer' | 'manager' | 'staff' | 'admin' | 'partner'
  const [viewMode, setViewMode] = useState<"consumer" | "manager" | "staff" | "admin" | "partner">("consumer");
  const [isAdminSession, setIsAdminSession] = useState<boolean>(false);
  const [isCompanySession, setIsCompanySession] = useState<boolean>(false);

  // Cookie Consent Banner State
  const [cookieAccepted, setCookieAccepted] = useState<boolean>(() => {
    try {
      return localStorage.getItem("cookie_accepted") === "true";
    } catch {
      return false;
    }
  });

  // State for Chat (Kathy)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "kathy",
      text: "Boss/主理人，我是您的私域AI总管 Kathy。我已经成功切入企业日常运营网关，随时待命协助您和团队。",
      timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);

  // State for Copywriting Generator
  const [sellPoint, setSellPoint] = useState("");
  const [copyStyle, setCopyStyle] = useState("走心情感");
  const [isGeneratingCopy, setIsGeneratingCopy] = useState(false);
  const [copyVariants, setCopyVariants] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Dashboard Live Data
  const [tasks, setTasks] = useState<Task[]>([]);
  const [nodes, setNodes] = useState<NotionNode[]>([]);
  const [leadsReport, setLeadsReport] = useState<LeadReportItem[]>([]);
  const [isDataRefreshing, setIsDataRefreshing] = useState(false);
  
  // Custom states
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>([]);
  const [activeChannels, setActiveChannels] = useState<string[]>([
    "抖音短视频矩阵 (Douyin)", 
    "小红书达人裂变 (XHS)", 
    "视频号直播回放 (WeChat)"
  ]);

  // Consumer ROI Calculator State
  const [roiTraffic, setRoiTraffic] = useState<number>(25000);
  const [roiCvr, setRoiCvr] = useState<number>(3.5);
  const [roiAov, setRoiAov] = useState<number>(1280);

  // Admin Publish Task state
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskCount, setNewTaskCount] = useState("100 人");
  const [newTaskStatus, setNewTaskStatus] = useState("进行中");

  // Admin SQL debug console state
  const [sqlQuery, setSqlQuery] = useState("SELECT * FROM leads");
  const [sqlResult, setSqlResult] = useState<any>(null);
  const [sqlError, setSqlError] = useState<string | null>(null);
  const [sqlSuccessMessage, setSqlSuccessMessage] = useState<string | null>(null);

  // Vehicle Maintenance & Stores State (Consumer Experience)
  const [stores, setStores] = useState([
    {
      id: "store-1",
      name: "苏州市高铁新城至臻中心店",
      address: "苏州市相城区高铁新城至臻路8号 (XYNRAY 锴策科技研发中心侧)",
      phone: "0512-68888888",
      visits: 3,
      rating: 5.0,
      tags: ["高奢超跑保养", "官方特约原厂认证", "极速双人快保"],
      comments: [
        { user: "李先生 (Carrera S 车主)", rating: 5, date: "2026-07-08", text: "服务非常到位，每次去机油、滤芯保养都非常快，还有免费高档咖啡。锴策智能车管家一键提醒也很贴心！" },
        { user: "川A·88888 (您)", rating: 5, date: "2026-06-15", text: "做了第5次保养，师傅手艺很好，用的是原厂金美孚，洗车极其干净！" }
      ]
    },
    {
      id: "store-2",
      name: "成都市高新区锦城湖店",
      address: "成都市高新区锦城大道1088号锦城湖生态公园旁",
      phone: "028-85558888",
      visits: 2,
      rating: 4.8,
      tags: ["保时捷专修", "车漆透明保护膜专家", "豪华内饰清洗"],
      comments: [
        { user: "王女士 (Panamera 车主)", rating: 5, date: "2026-05-02", text: "店里环境太高级了，下午茶很不错。保养完师傅还把胎压调整得非常完美。" }
      ]
    }
  ]);
  const [selectedStoreId, setSelectedStoreId] = useState<string>("store-1");
  const [newCommentRating, setNewCommentRating] = useState<number>(5);
  const [newCommentText, setNewCommentText] = useState<string>("");

  const [maintenanceRecords, setMaintenanceRecords] = useState([
    {
      id: "record-1",
      date: "2026-06-15",
      mileage: "28,500 km",
      shopName: "苏州市高铁新城至臻中心店",
      type: "常规保养 + 深度清洗",
      items: ["更换金美孚1号全合成机油 (0W-40)", "更换保时捷原厂机油滤清器", "全车高能喷射清洗及精细吸尘", "OBD车载电脑系统全能诊断安全核验"],
      price: "¥1,880",
      status: "已完成"
    },
    {
      id: "record-2",
      date: "2026-03-10",
      mileage: "22,000 km",
      shopName: "成都市高新区锦城湖店",
      type: "底盘及制动系统升级保养",
      items: ["更换原厂高摩擦系数刹车片 (前轮组)", "原厂高沸点制动液循环更换与排气", "四轮定位及主动悬挂高精度校准", "车胎充氮气及胎纹深度检测"],
      price: "¥3,260",
      status: "已完成"
    },
    {
      id: "record-3",
      date: "2025-11-04",
      mileage: "16,300 km",
      shopName: "苏州市高铁新城至臻中心店",
      type: "常规保养 + 空气净化",
      items: ["更换全合成机油及高流量空滤", "活性炭空调滤清器升级替换", "节气门免拆绿色环保积碳清洗", "动力系统参数曲线优化调校"],
      price: "¥2,150",
      status: "已完成"
    }
  ]);

  // Staff checklist state
  const [staffChecklist, setStaffChecklist] = useState([
    { id: 1, text: "核对抖音今日线索，更新至分流器", done: true },
    { id: 2, text: "使用AI生成高端私域朋友圈文案并发布", done: false },
    { id: 3, text: "检查Notion远程数据通道并重启挂起节点", done: false },
    { id: 4, text: "处理客户应答队列中的高优先级咨询", done: false }
  ]);

  // Staff simulation leads queue
  const [leadsQueue, setLeadsQueue] = useState([
    { id: 1, name: "王总 (高净值消费)", source: "WeChat", time: "10分钟前", message: "你们的高端私域系统怎么收费的？有没有案例？", solved: false },
    { id: 2, name: "美妆品类主理人", source: "XHS", time: "18分钟前", message: "我想咨询关于美妆垂直品类的精准吸粉脚本方案。", solved: false },
    { id: 3, name: "徐经理 (快消供应链)", source: "Douyin", time: "32分钟前", message: "目前有一批社群资源需要裂变引流，求合作。", solved: false }
  ]);

  // Current system UTC/local clock
  const [systemTime, setSystemTime] = useState(new Date().toLocaleTimeString("zh-CN"));

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => {
      setSystemTime(new Date().toLocaleTimeString("zh-CN"));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Dynamic theme syncing (Always Light, Always Dark, or Follow System)
  useEffect(() => {
    const handleThemeSync = () => {
      let shouldBeDark = false;
      if (themeMode === "light") {
        shouldBeDark = false;
      } else if (themeMode === "dark") {
        shouldBeDark = true;
      } else {
        // 'system' mode:
        // 1. check system preference
        const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        // 2. check time of day: 19:00 (7 PM) to 06:00 (6 AM) is dark
        const hours = new Date().getHours();
        const isNightTime = hours >= 19 || hours < 6;
        shouldBeDark = systemPrefersDark || isNightTime;
      }
      setIsDark(shouldBeDark);
      
      // Update document Element class list to sync with standard tailwind modifiers if any
      if (shouldBeDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    };

    handleThemeSync();

    // Setup listener for system prefers scheme change
    if (themeMode === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const listener = (e: MediaQueryListEvent) => {
        const hours = new Date().getHours();
        const isNightTime = hours >= 19 || hours < 6;
        const shouldBeDark = e.matches || isNightTime;
        setIsDark(shouldBeDark);
        if (shouldBeDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      };
      mediaQuery.addEventListener("change", listener);
      
      // Also check time every minute to auto-toggle if system remains idle
      const interval = setInterval(() => {
        const hours = new Date().getHours();
        const isNightTime = hours >= 19 || hours < 6;
        const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const shouldBeDark = systemPrefersDark || isNightTime;
        setIsDark(shouldBeDark);
        if (shouldBeDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }, 60000);

      return () => {
        mediaQuery.removeEventListener("change", listener);
        clearInterval(interval);
      };
    }
  }, [themeMode]);

  // Fetch initial system logs and gateway metrics
  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/logs");
      const data = await res.json();
      if (data.logs) setSystemLogs(data.logs);
    } catch (e) {
      console.error("Logs fetch failure:", e);
    }
  };

  const fetchDashboardData = async () => {
    setIsDataRefreshing(true);
    try {
      const res = await fetch("/api/local_data");
      const data = await res.json();
      if (data.localTasks) setTasks(data.localTasks);
      if (data.notionStatus) setNodes(data.notionStatus);
      if (data.leadReport) setLeadsReport(data.leadReport);
    } catch (e) {
      console.error("Dashboard pull failed, serving local fallback:", e);
      setTasks([
        { id: 1, title: "微信高净值社群群裂变", time: "2026-07-10 14:22", status: "进行中", count: "142 人" },
        { id: 2, title: "小红书精准引流脚本部署", time: "2026-07-10 15:45", status: "已完成", count: "89 人" },
        { id: 3, title: "抖音短视频矩阵自动分发", time: "2026-07-10 18:10", status: "已挂起", count: "210 人" }
      ]);
      setNodes([
        { id: 1, name: "华东线索分发器", rate: "94%", active: true },
        { id: 2, name: "华南线索分发器", rate: "88%", active: true },
        { id: 3, name: "海外高定分流器", rate: "100%", active: false }
      ]);
      setLeadsReport([
        { id: 1, source: "抖音短视频矩阵 (Douyin)", pv: "14.2k", uv: "8.4k", leads: "342", cvr: "4.07%", trend: "+12.4%", status: "高成长" },
        { id: 2, source: "小红书达人裂变 (XHS)", pv: "9.8k", uv: "6.1k", leads: "210", cvr: "3.44%", trend: "+8.2%", status: "稳定" },
        { id: 3, source: "视频号直播回放 (WeChat)", pv: "18.5k", uv: "11.2k", leads: "420", cvr: "3.75%", trend: "+24.1%", status: "爆发" },
        { id: 4, source: "百度精准SEO优化 (Baidu)", pv: "4.3k", uv: "2.9k", leads: "115", cvr: "3.96%", trend: "-2.1%", status: "平稳" },
        { id: 5, source: "知乎专业问答矩阵 (Zhihu)", pv: "3.1k", uv: "1.8k", leads: "68", cvr: "3.77%", trend: "+5.3%", status: "平稳" }
      ]);
    } finally {
      setIsDataRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    fetchLogs();
    
    // Auto-polling for logs
    const interval = setInterval(() => {
      fetchLogs();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Send interactive chat to Kathy
  const handleSendChatMessage = async (textToSend?: string) => {
    const text = (textToSend || chatInput).trim();
    if (!text) return;

    if (!textToSend) setChatInput("");

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/kathy_chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text, type: "chat", user: "Boss" })
      });
      const data = await response.json();
      
      const kathyMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: "kathy",
        text: data.reply || "主理人，我已收到关于工作流的最新指示。已与本地 SQLite 及 Notion 节点调优完毕。",
        timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
      };
      setChatMessages(prev => [...prev, kathyMsg]);
    } catch (e) {
      console.error("Chat failure:", e);
      setChatMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "kathy",
          text: "💥 网络信道略微波动，已切入本地备用数据池中。您的任何指令仍然可以得到就地支持。",
          timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } finally {
      setIsChatLoading(false);
      fetchLogs();
    }
  };

  // Generate Copywriting variants
  const handleGenerateCopywriting = async () => {
    if (!sellPoint.trim()) return;
    setIsGeneratingCopy(true);
    setCopyVariants([]);

    try {
      const response = await fetch("/api/kathy_chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          content: `风格:[${copyStyle}], 卖点:${sellPoint}`, 
          type: "copywrite", 
          user: "Boss" 
        })
      });
      const data = await response.json();
      if (data.variants && data.variants.length > 0) {
        setCopyVariants(data.variants);
      } else {
        setCopyVariants([
          "【情感走心】由于网关占线，为您输出第一套精选备用文案。关于您提到的亮点，细节早已决定成败。",
          "【强力促销】限时7折优惠！抢占高净值客户引流先机，私域大师带你狂飙！",
          "【社群裂变】评论区扣‘8’发送专属私域地图，解锁流量永动机！"
        ]);
      }
    } catch (e) {
      console.error("Generate error:", e);
      setCopyVariants([
        `✨【致懂生活的你】\n关于 [${sellPoint}]，不仅仅是一份极致品质的呈现，更是您实现裂变和私域增长的硬核见证！\n限时私域体验，点击下方链接或私信我，开启专属你的惬意时光 ☕️ (待修改)`,
        `🔥【因为热爱，所以讲究】\n直接击穿底价！XYNRAY 锴策科技私域独家首发：[${sellPoint}]。\n前50名咨询的老板立刻赠送内部裂变思维导图一份，赶紧私信我锁定今日优惠席位！👇 (待修改)`,
        `🚀【全网口碑炸裂】\n实力派，不怕比！[${sellPoint}] 绝对是今年最能打的王牌产品。主理人微信独家福利，限时折扣正在疯抢，私聊我立即锁定优惠席位！ (待修改)`
      ]);
    } finally {
      setIsGeneratingCopy(false);
      fetchLogs();
    }
  };

  // Clipboard copy utils
  const handleCopyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  // Push Dashboard to Server and Curl generator state
  const [isDeploying, setIsDeploying] = useState<boolean>(false);
  const [deployStatus, setDeployStatus] = useState<"idle" | "success" | "error">("idle");
  const [deployMessage, setDeployMessage] = useState<string>("");
  const [copiedCurl, setCopiedCurl] = useState<boolean>(false);

  // Deploy trigger
  const handleDeployDashboard = async () => {
    setIsDeploying(true);
    setDeployStatus("idle");
    setDeployMessage("");
    try {
      const response = await fetch("http://www.siyuaixx.top/api/update-view", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ html: DASHBOARD_HTML }),
      });
      if (response.ok) {
        setDeployStatus("success");
        setDeployMessage("服务器推送成功！已更新终端视图 (HTTP 200 OK)");
      } else {
        const errText = await response.text();
        setDeployStatus("error");
        setDeployMessage(`服务器返回异常 (${response.status}): ${errText || "未知错误"}`);
      }
    } catch (error: any) {
      setDeployStatus("error");
      setDeployMessage(`网络连接失败: ${error.message || "请检查接口跨域或网络是否连通"}`);
    } finally {
      setIsDeploying(false);
    }
  };

  // Helper to generate the exact curl requested
  const getEscapedCurlCommand = () => {
    const payload = JSON.stringify({ html: DASHBOARD_HTML });
    const escapedPayload = payload.replace(/'/g, "'\\''");
    return `curl -X POST -H "Content-Type: application/json" -d '${escapedPayload}' http://www.siyuaixx.top/api/update-view`;
  };

  const handleCopyCurlCommand = () => {
    navigator.clipboard.writeText(getEscapedCurlCommand());
    setCopiedCurl(true);
    setTimeout(() => {
      setCopiedCurl(false);
    }, 2000);
  };

  // Toggle channel in Manager View
  const handleToggleChannel = (sourceName: string) => {
    if (activeChannels.includes(sourceName)) {
      setActiveChannels(prev => prev.filter(c => c !== sourceName));
    } else {
      setActiveChannels(prev => [...prev, sourceName]);
    }
  };

  // Execute custom SQL in Admin view
  const handleExecuteSql = async () => {
    setSqlError(null);
    setSqlSuccessMessage(null);
    setSqlResult(null);

    try {
      const res = await fetch("/api/debug_query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sql: sqlQuery })
      });
      const data = await res.json();
      if (data.success) {
        if (data.columns && data.rows) {
          setSqlResult({ columns: data.columns, rows: data.rows });
        }
        setSqlSuccessMessage(data.message || "Query executed successfully!");
        fetchDashboardData();
        fetchLogs();
      } else {
        setSqlError(data.error || "Execution failed. Check query syntax.");
      }
    } catch (err: any) {
      setSqlError(err.message || "Database connection lost.");
    }
  };

  // Publish Task in Admin View
  const handlePublishTask = async () => {
    if (!newTaskTitle.trim()) return;
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTaskTitle,
          count: newTaskCount,
          status: newTaskStatus
        })
      });
      const data = await res.json();
      if (data.status === "success") {
        setNewTaskTitle("");
        fetchDashboardData();
        fetchLogs();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Quick staff auto-reply simulation
  const handleQuickReplyLeadsQueue = (leadId: number, message: string) => {
    setLeadsQueue(prev => prev.map(q => q.id === leadId ? { ...q, solved: true } : q));
    
    // Auto-generate copywriting or input
    setSellPoint(`答复客户：关于「${message}」的精细化系统定制与成功案例汇总`);
    setViewMode("consumer"); // jumps back to consumer copywriting generator for trial
  };

  // Submit dynamic car care store review from Consumer View
  const handleSubmitReview = (storeId: string) => {
    if (!newCommentText.trim()) return;
    setStores(prev => prev.map(s => {
      if (s.id === storeId) {
        const newComm = {
          user: "川A·88888 (您)",
          rating: newCommentRating,
          date: new Date().toISOString().split('T')[0],
          text: newCommentText
        };
        const updatedComments = [newComm, ...s.comments];
        // Calculate new rating average
        const avgRating = parseFloat((updatedComments.reduce((acc, c) => acc + c.rating, 0) / updatedComments.length).toFixed(1));
        return {
          ...s,
          rating: avgRating,
          comments: updatedComments
        };
      }
      return s;
    }));
    
    // Log in diagnostics panel
    const timestamp = new Date().toLocaleTimeString("zh-CN");
    const activeStoreName = stores.find(s => s.id === storeId)?.name || "合作门店";
    const newLog: SystemLog = {
      timestamp,
      level: "SUCCESS",
      source: "CLIENT_PORTAL",
      message: `车主(川A·88888)为门店「${activeStoreName}」成功发表 ${newCommentRating}星 评价，已录入本地私域网关。`
    };
    setSystemLogs(prev => [newLog, ...prev]);
    setNewCommentText("");
  };

  // Calculate dynamic ROI values
  const roiCalculatedLeads = Math.round((roiTraffic * (roiCvr / 100)));
  const roiRevenue = Math.round(roiCalculatedLeads * roiAov);
  const roiMultiplier = ((roiRevenue / 8000)).toFixed(1); // Assuming 8000 RMB investment

  // Select role & initiate transition animation
  const handleSelectRole = (role: "consumer" | "manager" | "staff" | "admin" | "partner") => {
    setSelectedRole(role);
    setIsEnteringLoading(true);
    setEnteringProgressStep(0);
    setEnteringProgress("📡 [01/04] 正在连接安全私域专用网关通道 (Connecting Safe Private Tunnel)...");

    setTimeout(() => {
      setEnteringProgressStep(1);
      setEnteringProgress("🔒 [02/04] 交换网关会话密钥，加载本地 SQLite 数据库引擎 (Syncing Core Database)...");
    }, 600);

    setTimeout(() => {
      setEnteringProgressStep(2);
      setEnteringProgress("🔗 [03/04] 同步 Notion 远程节点，检验自动化脚本分流链路 (Linking Notion Webhooks)...");
    }, 1200);

    setTimeout(() => {
      setEnteringProgressStep(3);
      setEnteringProgress("⚡ [04/04] 校验完成。XYNRAY 锴策科技网关就绪，正在切入角色视图... (待修改)");
    }, 1800);

    setTimeout(() => {
      setViewMode(role);
      setIsAdminSession(role === "admin");
      setIsCompanySession(role === "manager" || role === "staff" || role === "partner");
      
      // Update chat messages dynamically based on entering role
      if (role === "consumer") {
        setChatMessages([
          {
            id: "cons-init-1",
            sender: "kathy",
            text: "尊贵的川A·88888车主，您好！我是您的 1对1 专属尊享车管家 Kathy。😊",
            timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
          },
          {
            id: "cons-init-2",
            sender: "kathy",
            text: "您的保时捷 911 已经累计在 XYNRAY 锴策合作门店完成了 5 次保养服务（最近一次是2026年6月15日在苏州市高铁新城至臻中心店）。本次为您更换了原厂全合成机油、机滤，并进行了全车深度精洗。\n\n您可以在此向我咨询任何关于爱车状况、保养记录细节或门店信息的问题。例如：“我的车上一次保养都做了什么？” 或 “什么时候需要进行下一次保养？”",
            timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
          }
        ]);
      } else {
        setChatMessages([
          {
            id: "init",
            sender: "kathy",
            text: "Boss/主理人，我是您的私域AI总管 Kathy。我已经成功切入企业日常运营网关，随时待命协助您和团队。",
            timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
          }
        ]);
      }

      setIsEntered(true);
      setIsEnteringLoading(false);
      setSelectedRole(null);
    }, 2400);
  };

  if (!isEntered) {
    return (
      <div id="appRoot" className={`h-screen w-full relative overflow-y-auto flex flex-col justify-between p-6 md:p-12 transition-all duration-300 ${isDark ? "bg-[#020617] text-slate-300" : "bg-[#f1f5f9] text-slate-800"}`}>
        {/* Glowing Apple-style Ambient Aura */}
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-cyan-500/10 rounded-full filter blur-[140px] pointer-events-none z-0"></div>
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full filter blur-[150px] pointer-events-none z-0"></div>

        {/* Decorative thin frame lines from the picture */}
        <div className="absolute top-0 left-0 w-48 h-48 border-t-2 border-l-2 border-indigo-500/10 pointer-events-none rounded-tl-3xl m-8"></div>
        
        {/* Top bar with Branding & Theme Switcher */}
        <header className="flex items-center justify-between z-10 w-full shrink-0">
          <div className="flex items-center gap-3">
            {/* Custom SVG logo representing XYNRAY perfectly */}
            <div className="w-10 h-10 flex items-center justify-center relative">
              <svg className="w-9 h-9" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Left golden/orange ribbon */}
                <path 
                  d="M33 28 L45 28 L53 38 L45 46 L32 59" 
                  stroke="#E29E25" 
                  strokeWidth="5.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                {/* Right blue ribbon with arrow head */}
                <path 
                  d="M36 59 L70 25 M70 25 L58 27 M70 25 L68 37" 
                  stroke="#0056C6" 
                  strokeWidth="5.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                <path 
                  d="M51 44 L58 51 L59 59 L70 59" 
                  stroke="#0056C6" 
                  strokeWidth="5.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>
            <div>
              <span className={`font-sans font-black tracking-wider text-sm flex items-baseline gap-1 ${isDark ? "text-white" : "text-slate-950"}`}>
                XYNRAY <span className={`text-[10px] font-medium font-sans ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>锴策科技</span>
              </span>
              <p className="text-[9px] opacity-65 font-mono tracking-widest uppercase">INTELLIGENT GATEWAY</p>
            </div>
          </div>

          {/* Premium Theme Switcher Segmented Control */}
          <div className="flex items-center gap-4">
            <div className={`flex items-center rounded-full p-1 border ${isDark ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
              <button 
                onClick={() => setThemeMode("light")}
                title="始终浅色"
                className={`p-1.5 rounded-full transition-all cursor-pointer ${themeMode === "light" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-600"}`}
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => setThemeMode("dark")}
                title="始终深色"
                className={`p-1.5 rounded-full transition-all cursor-pointer ${themeMode === "dark" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-205"}`}
              >
                <Moon className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => setThemeMode("system")}
                title="跟随系统"
                className={`p-1.5 rounded-full transition-all cursor-pointer ${themeMode === "system" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-600"}`}
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Thin horizontal divider stretching across */}
        <div className={`w-full h-[1px] my-6 relative z-10 ${isDark ? "bg-slate-800" : "bg-slate-200"}`}></div>

        {/* Main Content Body */}
        <div className="flex-1 flex flex-col lg:flex-row items-center justify-between gap-12 z-10 max-w-7xl mx-auto w-full py-6">
          {/* Left Hero Side (Inspired by Slide Presentation Typography) */}
          <div className="w-full lg:w-1/2 flex flex-col text-left space-y-6">
            <div className="space-y-1">
              <span className={`text-xs font-mono uppercase tracking-widest font-bold ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
                XYNRAY National Private Terminal (待修改)
              </span>
              <div className="flex items-baseline gap-2">
                {/* Secret Admin Double Click Trigger on Title */}
                <h1 
                  onDoubleClick={() => handleSelectRole("admin")}
                  title="双击进入系统总后台 (待修改)"
                  className={`text-7xl md:text-8xl font-black tracking-tighter ${isDark ? "text-white" : "text-slate-900"} hover:cursor-pointer select-none active:scale-[0.98] transition-transform`}
                >
                  XYNRAY
                </h1>
                {/* Secret Admin Click Trigger on pulsing status dot */}
                <span 
                  onClick={() => handleSelectRole("admin")}
                  title="点击进入内部后台 (待修改)"
                  className="w-4 h-4 rounded-full bg-cyan-500 animate-pulse inline-block cursor-pointer"
                ></span>
              </div>
            </div>

            <div className="space-y-3 max-w-lg">
              <h3 className={`text-lg md:text-xl font-bold tracking-tight ${isDark ? "text-slate-300" : "text-slate-800"}`}>
                XYNRAY 锴策科技 · 智能化私域综合网关系统 (待修改)
              </h3>
              <p className={`text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                高奢私域全自动引流吸粉、AI裂变朋友圈文案调优、本地SQLite及Notion数据远程备份。请选择您的安全角色密钥以切入工作流。 (待修改)
              </p>
            </div>

            <div className={`text-[11px] font-mono border-l-2 pl-4 py-1.5 ${isDark ? "border-cyan-500/40 text-cyan-400" : "border-cyan-500/60 text-cyan-700"}`}>
              GATEWAY STATE: SECURED_STABLE // VERSION: 4.3.5
            </div>
          </div>

          {/* Right Role Selectors Grid */}
          <div className="w-full lg:w-1/2 flex flex-col space-y-4">
            {!showCorporateSubRoles ? (
              <>
                <h4 className={`text-xs font-mono uppercase tracking-widest font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  请选择要切入的业务单元 / SELECT PORTAL GATEWAY
                </h4>

                <div className="grid grid-cols-1 gap-4">
                  {/* Role 1: Consumer Portal */}
                  <button 
                    onClick={() => handleSelectRole("consumer")}
                    className={`group p-6 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                      isDark 
                        ? "bg-[#0f172a] border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/60" 
                        : "bg-white border-slate-200 hover:border-cyan-500/50 hover:shadow-lg"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-6 h-6" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">CLIENT</span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </div>
                    <h5 className={`text-base font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                      消费者专属端 / CUSTOMER PORTAL
                    </h5>
                    <p className={`text-xs mt-1.5 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      查看我的车辆专属保养档案、爱车保养门店信息（去了几次、都做了什么）、门店星级评价及日常咨询沟通消息，体验 1对1 豪华智能私域关怀。
                    </p>
                  </button>

                  {/* Role 2: Enterprise Portal */}
                  <button 
                    onClick={() => setShowCorporateSubRoles(true)}
                    className={`group p-6 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                      isDark 
                        ? "bg-[#0f172a] border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900/60" 
                        : "bg-white border-slate-200 hover:border-indigo-500/50 hover:shadow-lg"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 group-hover:scale-110 transition-transform">
                        <Briefcase className="w-6 h-6" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">ENTERPRISE</span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1.5 transition-transform" />
                      </div>
                    </div>
                    <h5 className={`text-base font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                      公司与合作伙伴端 / CORPORATE HUB
                    </h5>
                    <p className={`text-xs mt-1.5 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      企业管理决策层、核心业务员工及品牌合作商统一大登入口。提供决策层流量大盘看板、业务员工待办线索、以及合作商货源与CPS高奢结算链路。
                    </p>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`text-xs font-mono uppercase tracking-widest font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    请选择合作伙伴专属身份 / IDENTITY GATEWAY
                  </h4>
                  <button 
                    onClick={() => setShowCorporateSubRoles(false)}
                    className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-all cursor-pointer ${
                      isDark 
                        ? "border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white" 
                        : "border-slate-200 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 shadow-sm"
                    }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>返回主入口</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3.5">
                  {/* Identity 1: Corporate Staff */}
                  <button 
                    onClick={() => handleSelectRole("staff")}
                    className={`group p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                      isDark 
                        ? "bg-[#020617] border-slate-800 hover:border-amber-500/50 hover:bg-slate-900/40" 
                        : "bg-white border-slate-200 hover:border-amber-500/50 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 group-hover:scale-105 transition-transform">
                        <CheckSquare className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">企业员工 STAFF</span>
                    </div>
                    <h5 className={`text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                      企业员工端 / CORPORATE EMPLOYEES
                    </h5>
                    <p className={`text-[11px] mt-1 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      处理日常私域流量分流、意向线索跟进、车辆保养工单施工记录登记、朋友圈文案智能分发及 1对1 智能客服答复。
                    </p>
                  </button>

                  {/* Identity 2: Corporate Management */}
                  <button 
                    onClick={() => handleSelectRole("manager")}
                    className={`group p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                      isDark 
                        ? "bg-[#020617] border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900/40" 
                        : "bg-white border-slate-200 hover:border-indigo-500/50 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500 group-hover:scale-105 transition-transform">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">企业管理层 EXECUTIVE</span>
                    </div>
                    <h5 className={`text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                      企业管理层 / CORPORATE MANAGEMENT
                    </h5>
                    <p className={`text-[11px] mt-1 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      查阅私域大盘流量转化ROI、渠道实时爆款趋势数据、财务对账账目、配置门店信息并执行 Notion 双向安全数据同步。
                    </p>
                  </button>

                  {/* Identity 3: Partner Brands */}
                  <button 
                    onClick={() => handleSelectRole("partner")}
                    className={`group p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                      isDark 
                        ? "bg-[#020617] border-slate-800 hover:border-emerald-500/50 hover:bg-slate-900/40" 
                        : "bg-white border-slate-200 hover:border-emerald-500/50 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:scale-105 transition-transform">
                        <Globe className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">合作品牌商 PARTNER</span>
                    </div>
                    <h5 className={`text-sm font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                      合作品牌商 / PARTNER BRANDS
                    </h5>
                    <p className={`text-[11px] mt-1 leading-relaxed ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      查阅品牌货源供应与库存状况、CPS高奢返佣提成计算对账单，以及与锴策私域系统的商品货源实时同步链路。
                    </p>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* High-Tech Gateway Loading Modal */}
        {isEnteringLoading && (
          <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md flex items-center justify-center z-50 p-6">
            <div className={`p-8 rounded-3xl border max-w-md w-full shadow-2xl text-center space-y-6 ${isDark ? "bg-[#0f172a] border-slate-800 text-slate-200" : "bg-white border-slate-100 text-slate-800"}`}>
              <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin"></div>
                <Database className="w-6 h-6 text-cyan-400 animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className={`text-base font-bold ${isDark ? "text-white" : "text-slate-900"}`}>正在切入网关节点</h3>
                <p className={`text-xs font-mono min-h-8 leading-relaxed ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
                  {enteringProgress}
                </p>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cyan-500 transition-all duration-300"
                  style={{ width: `${(enteringProgressStep + 1) * 25}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {/* Footer info and copyright credits */}
        <footer className={`flex items-center justify-between text-[10px] font-mono mt-8 border-t pt-4 ${isDark ? "border-slate-800/80 text-slate-500" : "border-slate-200 text-slate-400"} flex-wrap gap-2`}>
          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            <span>© 2026 苏州锴策科技有限公司 (XYNRAY) 版权所有 (待修改)</span>
            <span className="text-slate-600 hidden md:inline">|</span>
            <button 
              onClick={() => handleSelectRole("admin")}
              className="opacity-10 hover:opacity-100 transition-opacity hover:text-cyan-400 cursor-pointer text-[9px] uppercase tracking-wider"
              title="内部系统总后台管理安全入口 (待修改)"
            >
              [ 锴策管理层入口 (待修改) ]
            </button>
          </div>
          <div>POWERED BY GENAI & SQLITE CORE</div>
        </footer>
      </div>
    );
  }

  return (
    <div id="appRoot" className={`h-screen w-full flex flex-col transition-colors duration-300 overflow-hidden font-sans ${isDark ? "bg-[#020617] text-slate-300 border-[#1e293b]" : "bg-[#f1f5f9] text-slate-700 border-slate-200"}`}>
      
      {/* GLOWING AMBIENT BACKGROUNDS (inspired by Apple design theme) */}
      <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full filter blur-[120px] pointer-events-none z-0 transition-opacity duration-500 ${isDark ? "bg-cyan-500/5 opacity-100" : "bg-cyan-500/10 opacity-70"}`}></div>
      <div className={`absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full filter blur-[150px] pointer-events-none z-0 transition-opacity duration-500 ${isDark ? "bg-indigo-500/5 opacity-100" : "bg-indigo-500/10 opacity-70"}`}></div>

      {/* STICKY GLASS HEADER (inspired by AWS / Apple headers) */}
      <header className={`h-16 border-b flex items-center justify-between px-4 md:px-6 backdrop-blur-md shrink-0 relative z-20 transition-colors duration-300 ${isDark ? "bg-[#020617]/90 border-[#1e293b]" : "bg-white/95 border-slate-200 shadow-sm"}`}>
        <div className="flex items-center gap-3">
          {/* Back to Portal Arrow Button */}
          <button 
            onClick={() => {
              setIsEntered(false);
              setIsAdminSession(false);
              setIsCompanySession(false);
              setShowCorporateSubRoles(false);
            }}
            title="返回角色门户"
            className={`p-2 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${isDark ? "bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-300" : "bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700"}`}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3">
            {/* Custom SVG logo representing XYNRAY perfectly */}
            <div className="w-8 h-8 flex items-center justify-center relative">
              <svg className="w-7 h-7" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Left golden/orange ribbon */}
                <path 
                  d="M33 28 L45 28 L53 38 L45 46 L32 59" 
                  stroke="#E29E25" 
                  strokeWidth="5.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                {/* Right blue ribbon with arrow head */}
                <path 
                  d="M36 59 L70 25 M70 25 L58 27 M70 25 L68 37" 
                  stroke="#0056C6" 
                  strokeWidth="5.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                <path 
                  d="M51 44 L58 51 L59 59 L70 59" 
                  stroke="#0056C6" 
                  strokeWidth="5.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
                <span className={`font-bold tracking-tight text-xs md:text-sm font-display flex items-baseline gap-1 ${isDark ? "text-white" : "text-slate-900"}`}>
                  XYNRAY <span className="text-[10px] font-normal text-slate-400">锴策科技</span>
                </span>
              </div>
              <p className="text-[8px] font-mono uppercase tracking-widest text-cyan-500/70">
                GATEWAY_V4.3.5
              </p>
            </div>
          </div>
        </div>

        {/* COMPREHENSIVE RESPONSIVE ENVIRONMENT SELECTOR */}
        {isAdminSession ? (
          <nav className={`flex items-center rounded-full p-1 max-w-full overflow-x-auto scrollbar-none border transition-all ${isDark ? "bg-slate-900/80 border-[#1e293b]" : "bg-slate-100 border-slate-200"}`}>
            <button 
              id="nav-consumer"
              onClick={() => setViewMode("consumer")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                viewMode === "consumer" 
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)]" 
                  : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Users className="w-3 h-3" />
              <span className="hidden sm:inline">消费者体验端</span>
              <span className="sm:hidden">消费者</span>
            </button>
            
            <div className={`w-[1px] h-3 mx-1 ${isDark ? "bg-[#1e293b]" : "bg-slate-200"}`}></div>

            <button 
              id="nav-manager"
              onClick={() => setViewMode("manager")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                viewMode === "manager" 
                  ? "bg-indigo-500 text-white font-bold shadow-[0_0_10px_rgba(99,102,241,0.3)]" 
                  : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Briefcase className="w-3 h-3" />
              <span className="hidden sm:inline">公司管理层</span>
              <span className="sm:hidden">决策层</span>
            </button>

            <button 
              id="nav-staff"
              onClick={() => setViewMode("staff")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                viewMode === "staff" 
                  ? "bg-amber-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(245,158,11,0.3)]" 
                  : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <CheckSquare className="w-3 h-3" />
              <span className="hidden sm:inline">业务员工端</span>
              <span className="sm:hidden">员工端</span>
            </button>

            <div className={`w-[1px] h-3 mx-1 ${isDark ? "bg-[#1e293b]" : "bg-slate-200"}`}></div>

            <button 
              id="nav-partner"
              onClick={() => setViewMode("partner")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                viewMode === "partner" 
                  ? "bg-emerald-500 text-slate-950 font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]" 
                  : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Globe className="w-3 h-3" />
              <span className="hidden sm:inline">品牌合作商</span>
              <span className="sm:hidden">合作商</span>
            </button>

            <div className={`w-[1px] h-3 mx-1 ${isDark ? "bg-[#1e293b]" : "bg-slate-200"}`}></div>

            <button 
              id="nav-admin"
              onClick={() => setViewMode("admin")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                viewMode === "admin" 
                  ? "bg-rose-500 text-white font-bold shadow-[0_0_10px_rgba(239,68,68,0.3)]" 
                  : isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Settings className="w-3 h-3" />
              <span className="hidden sm:inline">系统总后台</span>
              <span className="sm:hidden">总后台</span>
            </button>
          </nav>
        ) : isCompanySession ? (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-mono font-bold transition-all ${
            viewMode === "manager" 
              ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" 
              : viewMode === "staff"
              ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
              : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
          }`}>
            <Lock className="w-3.5 h-3.5" />
            <span>
              {viewMode === "manager" && "公司管理层专用门户 · 受控安全连接"}
              {viewMode === "staff" && "企业员工端作业系统 · 实时网关验证"}
              {viewMode === "partner" && "品牌合作商对账网关 · 双向数据加密"}
            </span>
          </div>
        ) : null}
        
        {/* PREMIUM THEME SELECTOR + LATENCY */}
        <div className="flex items-center gap-4">
          {/* Segmented Theme Switcher */}
          <div className={`hidden sm:flex items-center rounded-full p-0.5 border ${isDark ? "bg-slate-950/80 border-slate-800" : "bg-slate-100 border-slate-200"}`}>
            <button 
              onClick={() => setThemeMode("light")}
              title="浅色"
              className={`p-1 rounded-full transition-all cursor-pointer ${themeMode === "light" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-600"}`}
            >
              <Sun className="w-3 h-3" />
            </button>
            <button 
              onClick={() => setThemeMode("dark")}
              title="深色"
              className={`p-1 rounded-full transition-all cursor-pointer ${themeMode === "dark" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-205"}`}
            >
              <Moon className="w-3 h-3" />
            </button>
            <button 
              onClick={() => setThemeMode("system")}
              title="跟随系统"
              className={`p-1 rounded-full transition-all cursor-pointer ${themeMode === "system" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-600"}`}
            >
              <Monitor className="w-3 h-3" />
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <div className="text-right">
              <p className="text-[8px] font-mono text-slate-500 uppercase">SYS_TIME</p>
              <p className={`text-[11px] font-bold font-mono tracking-wider ${isDark ? "text-slate-300" : "text-slate-700"}`}>{systemTime}</p>
            </div>
            <div className={`h-6 w-[1px] ${isDark ? "bg-[#1e293b]" : "bg-slate-200"}`}></div>
            <div className={`px-2 py-0.5 border rounded font-mono text-[9px] flex items-center gap-1 ${isDark ? "border-cyan-500/30 bg-cyan-500/5 text-cyan-400" : "border-cyan-500/40 bg-cyan-500/10 text-cyan-700"}`}>
              <span className="inline-block w-1 h-1 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>18ms</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative z-10 bg-theme-primary text-theme-secondary">
        
        {/* LEFT COMPANION: Private Domain AI Kathy (Interactive in all views) */}
        <aside className="w-full lg:w-[350px] border-b lg:border-b-0 lg:border-r border-theme flex flex-col bg-theme-secondary/80 backdrop-blur-md h-[30vh] lg:h-full shrink-0">
          <div className="p-4 border-b border-theme bg-slate-900/5 flex justify-between items-center shrink-0">
            <h2 className="text-xs font-mono uppercase tracking-widest text-theme-secondary flex items-center gap-2">
              <span className="w-1.5 h-3 bg-cyan-500 block"></span>
              AI Copilot: Kathy
            </h2>
            <span className="text-[8px] font-mono text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/30 bg-emerald-950/20">
              ACTIVE
            </span>
          </div>
 
          {/* Interactive Live Chat */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`flex gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-7.5 h-7.5 rounded flex items-center justify-center font-bold text-[11px] shrink-0 ${
                  msg.sender === "user" ? "bg-slate-700 text-white" : "bg-cyan-500 text-slate-950"
                }`}>
                  {msg.sender === "user" ? "M" : "K"}
                </div>
                <div className={`p-3 rounded-lg text-xs leading-relaxed max-w-[85%] ${
                  msg.sender === "user" 
                    ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-900 dark:text-cyan-100 rounded-tr-none" 
                    : "bg-theme-tertiary border border-theme text-theme-primary rounded-tl-none shadow-sm relative"
                }`}>
                  {msg.sender !== "user" && <div className="absolute left-0 top-3 bottom-3 w-[2px] bg-cyan-500 rounded-r"></div>}
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div className="flex gap-2.5">
                <div className="w-7.5 h-7.5 rounded bg-cyan-500 flex items-center justify-center text-slate-950 font-bold shrink-0 animate-pulse text-[11px]">
                  K
                </div>
                <div className="bg-theme-tertiary border border-theme p-3 rounded-r-lg rounded-bl-lg text-xs text-theme-muted flex items-center gap-2">
                  <span className="flex gap-1">
                    <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </span>
                  <span className="font-mono text-[10px]">Analyzing Private Stack...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
 
          {/* Quick chip queries */}
          <div className="px-3 py-1.5 bg-slate-950/5 border-t border-theme flex gap-1.5 overflow-x-auto shrink-0 scrollbar-none py-2">
            <button 
              onClick={() => handleSendChatMessage("帮我写一篇高端私域朋友圈文案")}
              className="text-[9px] text-theme-secondary hover:text-cyan-500 bg-theme-tertiary hover:bg-cyan-500/5 border border-theme hover:border-cyan-500/40 rounded-full px-2.5 py-1 whitespace-nowrap transition-all cursor-pointer shrink-0"
            >
              ✍️ 新文案
            </button>
            <button 
              onClick={() => handleSendChatMessage("分析今日爆款引流数据")}
              className="text-[9px] text-theme-secondary hover:text-indigo-500 bg-theme-tertiary hover:bg-indigo-500/5 border border-theme hover:border-indigo-500/40 rounded-full px-2.5 py-1 whitespace-nowrap transition-all cursor-pointer shrink-0"
            >
              📊 诊断数据
            </button>
            <button 
              onClick={() => handleSendChatMessage("检查 Notion 远程数据通道")}
              className="text-[9px] text-theme-secondary hover:text-amber-500 bg-theme-tertiary hover:bg-amber-500/5 border border-theme hover:border-amber-500/40 rounded-full px-2.5 py-1 whitespace-nowrap transition-all cursor-pointer shrink-0"
            >
              🔗 Notion
            </button>
          </div>
 
          {/* Chat input box */}
          <div className="p-3 bg-slate-900/5 border-t border-theme shrink-0">
            <div className="relative">
              <textarea 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendChatMessage();
                  }
                }}
                className="w-full bg-theme-tertiary border border-theme focus:border-cyan-500/50 outline-none rounded-md p-2.5 pr-12 text-xs text-theme-primary placeholder-slate-500 resize-none h-14 transition-all font-sans"
                placeholder="输入指令咨询 AI... (Enter 发送)" 
              />
              <button 
                onClick={() => handleSendChatMessage()}
                disabled={!chatInput.trim() || isChatLoading}
                className="absolute bottom-2 right-2 p-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded transition-colors disabled:opacity-30 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* INTERACTIVE WORKSPACE SECTION */}
        <section className="flex-1 flex flex-col p-4 md:p-6 space-y-6 overflow-y-auto bg-theme-primary scrollbar-thin scrollbar-thumb-slate-800">
          
          {/* =========================================
              VIEW 1: CONSUMER EXPERIENCE PORTAL (消费者尊享爱车端) 
              ========================================= */}
          {viewMode === "consumer" && (
            <div className="space-y-6">
              
              {/* Premium Luxury Vehicle Care Header Card */}
              <div className="bg-theme-secondary border border-theme rounded-2xl p-6 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 rounded-full filter blur-2xl pointer-events-none"></div>
                <div className="flex justify-between items-start flex-wrap gap-4 relative z-10">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold text-cyan-500 dark:text-cyan-400 uppercase tracking-widest bg-cyan-500/10 px-2.5 py-0.5 rounded border border-cyan-500/20 inline-block">
                      VIP VEHICLE PORTAL · 锴策高奢私域车主端
                    </span>
                    <h2 className="text-xl md:text-2xl font-black text-theme-primary tracking-tight font-display flex items-center gap-2">
                      <Car className="w-5.5 h-5.5 text-cyan-500" />
                      尊贵车主服务中心 / 川A·88888
                    </h2>
                    <p className="text-xs text-theme-secondary max-w-2xl">
                      系统已成功建立 1对1 智能车主管家服务。为您汇总专属加盟店信息、到店保养总频次、精确作业履历、以及门店评价系统。
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-md font-mono flex items-center gap-1.5 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      1对1 顾问在线
                    </span>
                  </div>
                </div>

                {/* Dashboard Key Metrics Banner */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-theme">
                  <div className="p-3 bg-theme-tertiary rounded-xl border border-theme flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-theme-muted uppercase">绑定爱车车型</span>
                    <span className="text-sm font-bold text-theme-primary mt-1">保时捷 911 Carrera</span>
                  </div>
                  
                  <div className="p-3 bg-theme-tertiary rounded-xl border border-theme flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-theme-muted uppercase">累计到店保养</span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-xl font-mono font-black text-cyan-500">{maintenanceRecords.length}</span>
                      <span className="text-[10px] text-theme-secondary">次</span>
                    </div>
                  </div>

                  <div className="p-3 bg-theme-tertiary rounded-xl border border-theme flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-theme-muted uppercase">常去服务门店</span>
                    <span className="text-xs font-bold text-theme-primary mt-1 truncate">苏州市高铁新城店</span>
                  </div>

                  <div className="p-3 bg-theme-tertiary rounded-xl border border-theme flex flex-col justify-between">
                    <span className="text-[10px] font-mono text-theme-muted uppercase">最近一次作业</span>
                    <span className="text-xs font-mono font-bold text-emerald-500 mt-1">2026-06-15</span>
                  </div>
                </div>
              </div>

              {/* Main Content Split Grid: Records Timeline VS Store Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left Column: Timeline Records (都去做了什么) */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="bg-theme-secondary border border-theme rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-theme pb-3.5 mb-4">
                      <h3 className="text-sm font-bold text-theme-primary flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-cyan-500" />
                        爱车精细保养履历档案 (作业项目明细)
                      </h3>
                      <span className="text-[10px] font-mono text-theme-secondary bg-theme-tertiary px-2 py-0.5 rounded border border-theme">
                        SYSTEM_ARCHIVE_LOG
                      </span>
                    </div>

                    <div className="relative border-l-2 border-theme pl-5 ml-2.5 space-y-6">
                      {maintenanceRecords.map((record, index) => (
                        <div key={record.id} className="relative group">
                          {/* Pulsing indicator node */}
                          <div className={`absolute -left-[27px] top-1 w-3 h-3 rounded-full border-2 border-theme-primary transition-all group-hover:scale-125 ${
                            index === 0 ? "bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]" : "bg-theme-tertiary"
                          }`}></div>
                          
                          <div className="bg-theme-tertiary border border-theme rounded-xl p-4 space-y-2 hover:border-cyan-500/30 transition-all">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                              <div>
                                <span className="text-[10px] font-mono font-bold text-cyan-500 dark:text-cyan-400 block">
                                  {record.date} · {record.mileage}
                                </span>
                                <h4 className="text-xs font-bold text-theme-primary mt-0.5 flex items-center gap-1.5">
                                  {record.type}
                                </h4>
                              </div>
                              <div className="flex gap-1.5 items-center">
                                <span className="text-[11px] font-mono font-bold text-theme-primary">{record.price}</span>
                                <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-1.5 py-0.2 rounded">
                                  {record.status}
                                </span>
                              </div>
                            </div>

                            <p className="text-[10px] text-theme-muted font-sans flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              服务地点: <span className="font-bold text-theme-secondary">{record.shopName}</span>
                            </p>

                            <div className="pt-2 border-t border-theme/60">
                              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">// 保养施工项明细：</p>
                              <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                                {record.items.map((item, i) => (
                                  <li key={i} className="text-[11px] text-theme-secondary flex items-start gap-1.5 leading-tight">
                                    <span className="text-cyan-500 shrink-0 font-bold">✓</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Interactive Care Stores Details (店面信息与评价) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="bg-theme-secondary border border-theme rounded-2xl p-5 shadow-sm">
                    <div className="border-b border-theme pb-3 mb-4">
                      <h3 className="text-sm font-bold text-theme-primary flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-cyan-500" />
                        锴策专属合作加盟店面详情
                      </h3>
                      <p className="text-[10px] text-theme-secondary mt-0.5">
                        切换查看不同门店环境设施、到店频次及真实车主综合点评
                      </p>
                    </div>

                    {/* Store Tabs Switcher */}
                    <div className="flex gap-2 p-1 bg-theme-tertiary border border-theme rounded-xl mb-4">
                      {stores.map(store => (
                        <button
                          key={store.id}
                          onClick={() => setSelectedStoreId(store.id)}
                          className={`flex-1 text-center py-2 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            selectedStoreId === store.id
                              ? "bg-cyan-500 text-slate-950 shadow-md font-black"
                              : "text-theme-secondary hover:text-theme-primary hover:bg-theme-primary/40"
                          }`}
                        >
                          {store.id === "store-1" ? "苏州至臻中心店" : "成都锦城湖店"}
                        </button>
                      ))}
                    </div>

                    {/* Active Store Display Detail */}
                    {stores.map(store => {
                      if (store.id !== selectedStoreId) return null;
                      return (
                        <div key={store.id} className="space-y-4 animate-fade-in">
                          {/* Store Info Details */}
                          <div className="p-3.5 bg-theme-tertiary border border-theme rounded-xl space-y-2.5">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="text-sm font-bold text-theme-primary">{store.name}</h4>
                              <div className="flex items-center gap-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0">
                                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0" />
                                <span>{store.rating}</span>
                              </div>
                            </div>

                            <p className="text-[11px] text-theme-secondary leading-relaxed">
                              <span className="font-bold text-theme-primary">地址：</span>{store.address}
                            </p>
                            
                            <div className="flex justify-between items-center text-[11px] border-t border-theme/60 pt-2 flex-wrap gap-2">
                              <span className="text-theme-muted font-mono flex items-center gap-1">
                                <Phone className="w-3 h-3" /> 电话: {store.phone}
                              </span>
                              <span className="text-[10px] text-cyan-500 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded font-bold font-mono">
                                您已在此保养 {store.visits} 次
                              </span>
                            </div>

                            {/* Specialty Tags */}
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {store.tags.map((tag, idx) => (
                                <span key={idx} className="text-[9px] bg-slate-950/20 text-theme-secondary border border-theme px-2 py-0.5 rounded font-mono">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Comments list feed */}
                          <div className="space-y-2.5">
                            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">// 车主真实口碑评价 Feed：</span>
                            
                            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                              {store.comments.map((comm, idx) => (
                                <div key={idx} className="p-3 bg-theme-tertiary border border-theme rounded-xl space-y-1 hover:border-slate-800 transition-all">
                                  <div className="flex justify-between items-center text-[10px]">
                                    <span className="font-bold text-theme-primary font-mono">{comm.user}</span>
                                    <div className="flex gap-1">
                                      <span className="text-slate-500 font-mono">{comm.date}</span>
                                      <div className="flex items-center text-amber-500 gap-0.5 ml-1">
                                        {Array.from({ length: comm.rating }).map((_, i) => (
                                          <Star key={i} className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                  <p className="text-[11px] text-theme-secondary leading-relaxed font-sans">{comm.text}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Write Comment Box */}
                          <div className="p-4 bg-[#020617]/40 border border-[#1e293b]/60 rounded-xl space-y-3">
                            <span className="text-[11px] font-bold text-white flex items-center gap-1.5 border-b border-[#1e293b] pb-2">
                              <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                              撰写您的到店真实体验评价
                            </span>

                            {/* Dynamic Rating Star Selector */}
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] text-slate-400">点击星级打分:</span>
                              <div className="flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((starVal) => (
                                  <button
                                    key={starVal}
                                    type="button"
                                    onClick={() => setNewCommentRating(starVal)}
                                    className="p-0.5 focus:outline-none cursor-pointer transition-transform hover:scale-110"
                                  >
                                    <Star 
                                      className={`w-4.5 h-4.5 transition-colors ${
                                        starVal <= newCommentRating 
                                          ? "fill-amber-500 text-amber-500" 
                                          : "text-slate-600 hover:text-slate-500"
                                      }`} 
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Comment Input */}
                            <div className="relative">
                              <textarea
                                value={newCommentText}
                                onChange={(e) => setNewCommentText(e.target.value)}
                                placeholder="输入您对本家门店师傅态度、洗车干净程度、施工细节、服务休息区的真实点评..."
                                className="w-full bg-slate-950 border border-[#1e293b] focus:border-cyan-500/50 outline-none rounded p-2.5 text-xs text-slate-200 placeholder-slate-500 h-16 resize-none transition-all"
                              />
                            </div>

                            <button
                              onClick={() => handleSubmitReview(store.id)}
                              disabled={!newCommentText.trim()}
                              className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-bold text-xs rounded transition-all cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>提交车主真实点评 (追加至门店日志)</span>
                            </button>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Gold Private Steward Quick Interactive Shortcuts */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    金牌专属 1对1 智能车主管家便捷咨询
                  </h4>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Interactive Service Chips</span>
                </div>
                
                <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
                  点击以下常见车主业务咨询芯片，系统将自动帮您向专属车管家 Kathy 提问。她会结合 Gemini 大模型及您的保养履历档案为您提供极致科学的解答。
                </p>

                <div className="flex flex-wrap gap-2.5">
                  <button 
                    onClick={() => handleSendChatMessage("我上一次第5次保养具体更换了什么？机油型号是什么？")}
                    className="px-3 py-2 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 border border-[#1e293b] hover:border-cyan-500/30 text-xs text-slate-300 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>🚗 查阅第5次保养明细</span>
                  </button>
                  
                  <button 
                    onClick={() => handleSendChatMessage("保时捷911应该在多长公里数进行下一次保养？有什么具体的检查建议？")}
                    className="px-3 py-2 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 border border-[#1e293b] hover:border-cyan-500/30 text-xs text-slate-300 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>📅 查询下一次保养里程建议</span>
                  </button>

                  <button 
                    onClick={() => handleSendChatMessage("我想了解苏州至臻中心店和成都锦城湖店有哪些独家针对保时捷超跑的专精保养项目？")}
                    className="px-3 py-2 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 border border-[#1e293b] hover:border-cyan-500/30 text-xs text-slate-300 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>🛠️ 了解门店超跑特色服务</span>
                  </button>

                  <button 
                    onClick={() => handleSendChatMessage("我的车如果现在送去苏州门店保养，怎么预约？目前排队情况如何？")}
                    className="px-3 py-2 bg-slate-900 hover:bg-indigo-500 hover:text-white border border-[#1e293b] hover:border-indigo-500/30 text-xs text-slate-300 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>📞 快捷预约到店与排队状态</span>
                  </button>
                </div>
              </div>

            </div>
          )}


          {/* =========================================
              VIEW 2: ENTERPRISE MANAGEMENT PORTAL (管理层决策视图) 
              ========================================= */}
          {viewMode === "manager" && (
            <div className="space-y-6">
              
              {/* Executive Overview banner */}
              <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 border border-[#1e293b] rounded-xl p-5">
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-bold">MANAGEMENT BOARD // EXECUTIVE</p>
                    <h2 className="text-lg font-bold text-white tracking-tight font-display mt-0.5">四川锴策 · 企业私域流量决策总看板</h2>
                    <p className="text-xs text-slate-400">支持多平台广告矩阵一键关断、流量分发系数实时核验、企业ROI综合大盘分析。</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={fetchDashboardData}
                      disabled={isDataRefreshing}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-[#1e293b] rounded text-xs text-slate-300 font-mono flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isDataRefreshing ? "animate-spin" : ""}`} />
                      <span>更新财务对账</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* KPI metrics row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 shadow-sm flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">私域今日总 PV</span>
                  <div className="flex items-end justify-between mt-2">
                    <span className="text-xl font-mono font-bold text-white">49.9k</span>
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-0.5 font-bold">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      +14.5%
                    </span>
                  </div>
                </div>

                <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 shadow-sm flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">总意向 Leads (UV)</span>
                  <div className="flex items-end justify-between mt-2">
                    <span className="text-xl font-mono font-bold text-white">1,155</span>
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-0.5 font-bold">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      +8.2%
                    </span>
                  </div>
                </div>

                <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 shadow-sm flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-500 uppercase">综合平均 CVR</span>
                  <div className="flex items-end justify-between mt-2">
                    <span className="text-xl font-mono font-bold text-cyan-400">3.80%</span>
                    <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-0.5 font-bold">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      +1.1%
                    </span>
                  </div>
                </div>

                <div className="bg-[#0f172a] border border-cyan-500/20 rounded-xl p-4 shadow-sm flex flex-col justify-between bg-cyan-950/10">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">私域转化健康指数</span>
                  <div className="flex items-end justify-between mt-2">
                    <span className="text-xl font-mono font-bold text-emerald-400">92 / 100</span>
                    <span className="text-[9px] text-white bg-cyan-500/20 px-1 py-0.2 rounded font-mono">
                      EXCELLENT
                    </span>
                  </div>
                </div>
              </div>

              {/* INTERACTIVE CONTROLLER: Pipeline Gateway Controller */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 shadow-xl">
                <div className="flex justify-between items-center mb-4 border-b border-[#1e293b] pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-indigo-400" />
                      流量分流管道关断控制器 (Interactive Pipeline Selector)
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      管理层可随时关闭或挂载任意平台引流节点，大盘综合指标将据此进行实时调配与热计算更新。
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { source: "抖音短视频矩阵 (Douyin)", details: "高PV、起盘快、高裂变率" },
                    { source: "小红书达人裂变 (XHS)", details: "垂直精准、高转化、客单价高" },
                    { source: "视频号直播回放 (WeChat)", details: "私域极高留存率、直接粘性高" }
                  ].map((p, index) => {
                    const isSelected = activeChannels.includes(p.source);
                    return (
                      <div 
                        key={index}
                        onClick={() => handleToggleChannel(p.source)}
                        className={`p-4 rounded-lg border transition-all cursor-pointer select-none relative ${
                          isSelected 
                            ? "bg-indigo-950/20 border-indigo-500/50 shadow-md shadow-indigo-500/5" 
                            : "bg-slate-950/60 border-[#1e293b] opacity-60 hover:opacity-80"
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-slate-200">{p.source}</span>
                          <span className={`w-2.5 h-2.5 rounded-full ${isSelected ? "bg-emerald-400 animate-pulse" : "bg-slate-600"}`} />
                        </div>
                        <p className="text-[11px] text-slate-400">{p.details}</p>
                        
                        <div className="mt-3 flex justify-between items-center">
                          <span className="text-[10px] font-mono text-slate-500">
                            {isSelected ? "[ 挂载分流中 ]" : "[ 线路离线关断 ]"}
                          </span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                            isSelected ? "bg-indigo-500/20 text-indigo-300" : "bg-slate-900 text-slate-500"
                          }`}>
                            {isSelected ? "ACTIVE" : "SHUTDOWN"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Strategic data view reflecting selection */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden flex flex-col">
                <div className="px-4 py-3 border-b border-[#1e293b] bg-slate-900/40 flex justify-between items-center">
                  <h3 className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                    锴策引流渠道监控大盘
                  </h3>
                  <span className="text-[10px] font-mono text-slate-500">
                    基于管理层所配置的管道，共筛选出 {activeChannels.length} 条活跃引流线路
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#020617]">
                      <tr className="border-b border-[#1e293b]">
                        <th className="px-4 py-3 text-[10px] font-mono text-cyan-500 uppercase">Source Channel</th>
                        <th className="px-4 py-3 text-[10px] font-mono text-cyan-500 uppercase text-center">Hits</th>
                        <th className="px-4 py-3 text-[10px] font-mono text-cyan-500 uppercase text-center">Leads (意向)</th>
                        <th className="px-4 py-3 text-[10px] font-mono text-cyan-500 uppercase text-center">Conversion CVR</th>
                        <th className="px-4 py-3 text-[10px] font-mono text-cyan-500 uppercase text-right">Trend</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1e293b]/50 text-xs font-mono text-slate-300">
                      {leadsReport
                        .filter(item => activeChannels.some(ac => item.source.includes(ac.split(" (")[0])))
                        .map((item) => (
                          <tr key={item.id} className="hover:bg-cyan-500/5 transition-colors">
                            <td className="px-4 py-3 font-medium text-slate-200 flex items-center gap-1.5 font-sans">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                              {item.source}
                            </td>
                            <td className="px-4 py-3 text-center text-slate-400">{item.pv}</td>
                            <td className="px-4 py-3 text-center font-bold text-amber-400">{item.leads}</td>
                            <td className="px-4 py-3 text-center text-emerald-400 font-bold">{item.cvr}</td>
                            <td className="px-4 py-3 text-right">
                              <span className="text-emerald-400 text-[10px] font-bold">▲ {item.trend}</span>
                            </td>
                          </tr>
                        ))}
                      {activeChannels.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-4 py-8 text-center text-rose-400 font-mono">
                            ⚠️ 警报：管理层已切断所有流量分流通道！当前无活跃流量汇入。
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* =========================================
              VIEW 3: BUSINESS STAFF WORKSPACE (业务员工端) 
              ========================================= */}
          {viewMode === "staff" && (
            <div className="space-y-6">
              
              {/* SOP Task and operation checklist */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* SOP checklist checklist */}
                <div className="lg:col-span-6 bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-center mb-4 border-b border-[#1e293b] pb-3">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                      <CheckSquare className="w-4 h-4 text-amber-400" />
                      每日标准 SOP 运营检查单
                    </h3>
                    <span className="text-[10px] font-mono text-slate-500">
                      进度: {staffChecklist.filter(c => c.done).length} / {staffChecklist.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {staffChecklist.map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          setStaffChecklist(prev => prev.map(c => c.id === item.id ? { ...c, done: !c.done } : c));
                        }}
                        className={`p-3 rounded-lg border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                          item.done 
                            ? "bg-slate-900/60 border-emerald-500/20 opacity-75" 
                            : "bg-slate-950/80 border-[#1e293b] hover:border-amber-500/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {item.done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <div className="w-4 h-4 rounded border border-slate-600 shrink-0" />
                          )}
                          <span className={`text-xs ${item.done ? "line-through text-slate-500" : "text-slate-300"}`}>
                            {item.text}
                          </span>
                        </div>
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                          item.done ? "bg-emerald-950/20 text-emerald-400" : "bg-slate-900 text-amber-500"
                        }`}>
                          {item.done ? "DONE" : "PENDING"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Realtime Customer Support response queue */}
                <div className="lg:col-span-6 bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-center mb-4 border-b border-[#1e293b] pb-3">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-cyan-400" />
                      意向客户咨询排队队列
                    </h3>
                    <span className="text-[9px] font-mono text-rose-400 bg-rose-950/20 border border-rose-500/20 px-2 py-0.5 rounded animate-pulse">
                      {leadsQueue.filter(q => !q.solved).length} 需解答
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {leadsQueue.map((lead) => (
                      <div 
                        key={lead.id}
                        className={`p-3 rounded-lg border ${
                          lead.solved 
                            ? "bg-slate-900/40 border-[#1e293b]/40 opacity-50" 
                            : "bg-[#020617] border-[#1e293b] hover:border-cyan-500/20"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-slate-200">{lead.name}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{lead.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 leading-relaxed bg-slate-900/40 p-2 rounded border border-[#1e293b]/40">
                          {lead.message}
                        </p>

                        <div className="mt-3 flex justify-between items-center">
                          <span className="text-[9px] font-mono text-slate-500 uppercase">
                            来源: {lead.source}
                          </span>
                          {lead.solved ? (
                            <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> 已答复
                            </span>
                          ) : (
                            <button 
                              onClick={() => handleQuickReplyLeadsQueue(lead.id, lead.message)}
                              className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-[10px] font-bold rounded transition-colors cursor-pointer"
                            >
                              一键拟定答复
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Ready-made private copywriting copy presets */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5">
                <div className="border-b border-[#1e293b] pb-3 mb-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-slate-300">
                    运营专用 · 爆款私域文案模板库 (Quick Presets)
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "限时折扣爆款", content: "🔥【锴策定制高端私域裂变系统】现限时7折，送精美运营导图。想要抢占私域红利和意向裂变的，立刻私信！" },
                    { title: "高共鸣情感体", content: "🌸 所有的质感，都在于看不见的匠心。选择锴策，就是给您的私域核心资产加锁。扫码解锁高端定制体验。" }
                  ].map((preset, idx) => (
                    <div key={idx} className="p-3 bg-[#020617] rounded border border-[#1e293b] relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-cyan-400 font-mono">{preset.title}</span>
                        <button 
                          onClick={() => {
                            setSellPoint(preset.content);
                            handleSendChatMessage(`帮我润色一下这段模版文案：${preset.content}`);
                          }}
                          className="text-[9px] px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded hover:border-cyan-500/40 cursor-pointer"
                        >
                          选用并润色
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed truncate">{preset.content}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* =========================================
              VIEW 5: BRAND PARTNER WORKSPACE (品牌合作商入口) 
              ========================================= */}
          {viewMode === "partner" && (
            <div className="space-y-6">
              
              {/* Partner Welcome Header Card */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-6 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-xl pointer-events-none"></div>
                <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                      XYNRAY COOPERATIVE NETWORK (待修改)
                    </span>
                    <h2 className="text-lg md:text-xl font-bold text-slate-100 tracking-tight mt-1.5 font-display">
                      品牌合作商综合管理工作台 (待修改)
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-2xl">
                      接入高端合伙商供应链、提报商品池资源、监控专属私域渠道带货分佣，实现流量到变现的高效闭环。 (待修改)
                    </p>
                  </div>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    协议已签署 (待修改)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[#1e293b]">
                  <div className="p-3 bg-[#020617] rounded-lg border border-[#1e293b]">
                    <span className="text-[10px] text-slate-500 block font-mono uppercase">已上架商品数 (Products)</span>
                    <span className="text-xl font-mono font-bold text-slate-200 block mt-1">12 款 (待修改)</span>
                  </div>
                  <div className="p-3 bg-[#020617] rounded-lg border border-[#1e293b]">
                    <span className="text-[10px] text-slate-500 block font-mono uppercase">专属带货渠道 (Channels)</span>
                    <span className="text-xl font-mono font-bold text-slate-200 block mt-1">3 条 (待修改)</span>
                  </div>
                  <div className="p-3 bg-[#020617] rounded-lg border border-[#1e293b]">
                    <span className="text-[10px] text-slate-500 block font-mono uppercase">本月结算佣金 (Earnings)</span>
                    <span className="text-xl font-mono font-bold text-emerald-400 block mt-1">¥42,850 (待修改)</span>
                  </div>
                  <div className="p-3 bg-[#020617] rounded-lg border border-[#1e293b]">
                    <span className="text-[10px] text-slate-500 block font-mono uppercase">结账状态 (Payout Status)</span>
                    <span className="text-xl font-mono font-bold text-cyan-400 block mt-1">自动清算中 (待修改)</span>
                  </div>
                </div>
              </div>

              {/* Product Inventory Submission & AI Copywriting Matching */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Product submission & listing simulation */}
                <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-center mb-4 border-b border-[#1e293b] pb-3">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-slate-200 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-emerald-400" />
                      提报商品池与流量定向推送配置 (待修改)
                    </h3>
                    <span className="text-[10px] font-mono text-slate-500">// MERCHANT SUPPLY API</span>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">商品名称 (Product Name)</label>
                        <input 
                          type="text" 
                          placeholder="如：高奢古树普洱茶礼盒 (待修改)" 
                          className="w-full bg-[#020617] border border-[#1e293b] rounded p-2 text-xs text-slate-300 outline-none cursor-not-allowed"
                          disabled
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">供货单价 / 佣金率 (Price/Commission)</label>
                        <input 
                          type="text" 
                          placeholder="¥680 / 25% (待修改)" 
                          className="w-full bg-[#020617] border border-[#1e293b] rounded p-2 text-xs text-slate-300 outline-none cursor-not-allowed"
                          disabled
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-slate-400 mb-1 uppercase">流量主渠道推送要求 (Target Channels)</label>
                      <div className="flex gap-2 flex-wrap">
                        <span className="text-[10px] px-2.5 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded font-bold">小红书高净值种草 (待修改)</span>
                        <span className="text-[10px] px-2.5 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded font-bold">抖音精英男士社群 (待修改)</span>
                        <span className="text-[10px] px-2.5 py-1 bg-slate-800 text-slate-400 border border-slate-700 rounded">视频号中产常客 (待修改)</span>
                      </div>
                    </div>

                    <button 
                      className="w-full py-2 bg-emerald-600/50 hover:bg-emerald-600/75 text-slate-300 font-bold text-xs rounded transition-all cursor-not-allowed opacity-60"
                      disabled
                    >
                      新建商品提报申请 (暂未开启，待开发) (待修改)
                    </button>
                  </div>
                </div>

                {/* Cooperative terms & contract list */}
                <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between items-center mb-4 border-b border-[#1e293b] pb-3">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-slate-200 flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-emerald-400" />
                      当前合作商签约合同 & 结算清单 (待修改)
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {[
                      { id: "C-2026-001", name: "高端茶业联名私域带货协议", partner: "云野茶文化传播有限公司", status: "已生效" },
                      { id: "C-2026-002", name: "美妆个护私域CPS独家授权", partner: "黎之美奢品供应链", status: "已生效" },
                      { id: "C-2026-003", name: "轻奢潮流生活好物推送协议", partner: "极简奢居百货商贸", status: "待签约 (待修改)" }
                    ].map((contract) => (
                      <div key={contract.id} className="p-3 bg-[#020617] border border-[#1e293b] rounded-lg flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-cyan-400 font-bold">{contract.id}</span>
                            <span className="text-xs font-bold text-slate-300">{contract.name}</span>
                          </div>
                          <p className="text-[10px] text-slate-500 mt-0.5">{contract.partner}</p>
                        </div>
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                          contract.status === "已生效" ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400"
                        }`}>
                          {contract.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* =========================================
              VIEW 4: ADMINISTRATION & DEBUG BOARD (公司管理及Debug) 
              ========================================= */}
          {viewMode === "admin" && (
            <div className="space-y-6">

              {/* HIGH-TECH DEPLOYMENT GATEWAY & CURL TERMINAL GENERATOR */}
              <div className="bg-[#0f172a] border border-cyan-500/20 rounded-xl p-5 shadow-xl relative overflow-hidden bg-gradient-to-br from-[#0f172a] to-slate-950">
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full filter blur-xl pointer-events-none"></div>
                <div className="flex justify-between items-start border-b border-slate-800 pb-3 mb-4">
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
                      终端极速部署 & cURL 命令行自动生成器 (Terminal Deployer)
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1">
                      将右侧最新的 Technical Dashboard 全套静态视图代码，一键直推部署至您的专属远程服务器。
                    </p>
                  </div>
                  <span className="text-[9px] font-mono text-cyan-500/80 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
                    POST // API ALIGNED
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Left Column: Direct Push & Status */}
                  <div className="space-y-4">
                    <div className="bg-slate-950/60 rounded-lg p-3.5 border border-slate-800/80 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>目标推送网关 (TARGET GATEWAY)</span>
                        <span className="text-cyan-400 font-bold">HTTP/1.1</span>
                      </div>
                      <p className="text-xs font-mono font-bold text-white bg-slate-950 p-2 rounded border border-slate-800/50 break-all">
                        http://www.siyuaixx.top/api/update-view
                      </p>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                        <span>数据负载类型: Content-Type: application/json</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={handleDeployDashboard}
                        disabled={isDeploying}
                        className="flex-1 py-2.5 px-4 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-40 text-slate-950 font-bold text-xs rounded transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/10 active:scale-95"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 text-slate-950 ${isDeploying ? "animate-spin" : ""}`} />
                        <span>{isDeploying ? "正在安全推送中..." : "一键部署至远程服务器"}</span>
                      </button>

                      <button
                        onClick={handleCopyCurlCommand}
                        className="py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-cyan-400 hover:text-cyan-300 font-mono text-xs font-bold rounded transition-all cursor-pointer border border-[#1e293b] flex items-center justify-center gap-1.5"
                      >
                        {copiedCurl ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>cURL 已复制到剪贴板</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>复制 cURL 终端命令</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Push feedback notification banner */}
                    {deployStatus !== "idle" && (
                      <div className={`p-3.5 rounded-lg border text-xs leading-relaxed font-mono flex items-start gap-2 animate-fadeIn ${
                        deployStatus === "success" 
                          ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-400" 
                          : "bg-rose-950/20 border-rose-500/30 text-rose-400"
                      }`}>
                        <div className="mt-0.5 font-bold">
                          {deployStatus === "success" ? "✓" : "⚠️"}
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold">{deployStatus === "success" ? "DEPLOY SUCCESS" : "DEPLOY ERROR"}</p>
                          <p className="text-[11px] text-slate-300 leading-relaxed">{deployMessage}</p>
                          {deployStatus === "error" && (
                            <p className="text-[10px] text-slate-500 font-sans mt-1">
                              * 提示：如果跨域(CORS)被拦截，可直接点击右侧按钮复制 cURL 脚本，在本地终端(Terminal)粘贴回车即可秒推更新！
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Pre-escaped cURL Codebox preview */}
                  <div className="flex flex-col justify-between space-y-3.5">
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-mono text-slate-500 uppercase">
                          // BASH TERMINAL COMMAND PREVIEW
                        </span>
                        <span className="text-[9px] font-mono text-cyan-500/60">AUTOGENERATED</span>
                      </div>
                      
                      <div className="relative flex-1">
                        <pre className="p-3 bg-slate-950 rounded-lg text-[10px] font-mono text-cyan-400 overflow-x-auto max-h-44 border border-slate-800/80 leading-normal scrollbar-thin scrollbar-thumb-slate-800 select-all whitespace-pre-wrap break-all h-full">
                          {getEscapedCurlCommand()}
                        </pre>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-500 leading-normal font-sans">
                      <span className="text-cyan-400 font-bold">cURL 参数说明:</span> 采用严格的 JSON 字符串转义算法，在 Bash 终端内可通过单引号 <code className="font-mono bg-slate-950 px-1 py-0.5 rounded text-indigo-400">'{`{..."html":"..."}`} '</code> 包裹转义双引号和特殊字符，执行后即向接口发起标准的 HTTP POST 请求。
                    </div>
                  </div>
                </div>
              </div>

              {/* Publish operational task form */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 shadow-xl">
                <div className="border-b border-[#1e293b] pb-3 mb-4 flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <PlusCircle className="w-4.5 h-4.5 text-cyan-400" />
                    发布新引流任务与线索分流节点 (Insert Task)
                  </h3>
                  <span className="text-[9px] font-mono text-slate-500 uppercase">// SQLite INSERT API</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 mb-1.5 uppercase">任务/渠道名称 (Title)</label>
                    <input 
                      type="text" 
                      placeholder="如：视频号精准裂变部署"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      className="w-full bg-[#020617] border border-[#1e293b] focus:border-cyan-500/50 outline-none p-2 rounded text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 mb-1.5 uppercase">承载意向数/线索 (Counts)</label>
                    <input 
                      type="text" 
                      placeholder="如：500 人"
                      value={newTaskCount}
                      onChange={(e) => setNewTaskCount(e.target.value)}
                      className="w-full bg-[#020617] border border-[#1e293b] focus:border-cyan-500/50 outline-none p-2 rounded text-xs text-white"
                    />
                  </div>

                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="block text-[10px] font-mono text-slate-400 mb-1.5 uppercase">初始状态 (Status)</label>
                      <select 
                        value={newTaskStatus}
                        onChange={(e) => setNewTaskStatus(e.target.value)}
                        className="w-full bg-[#020617] border border-[#1e293b] outline-none p-2 rounded text-xs text-slate-200 cursor-pointer"
                      >
                        <option value="进行中">进行中</option>
                        <option value="已完成">已完成</option>
                        <option value="已挂起">已挂起</option>
                      </select>
                    </div>
                    <button 
                      onClick={handlePublishTask}
                      disabled={!newTaskTitle.trim()}
                      className="bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 text-slate-950 font-bold text-xs py-2 px-4 rounded transition-all cursor-pointer flex items-center justify-center shrink-0"
                    >
                      立刻发布任务
                    </button>
                  </div>
                </div>
              </div>

              {/* DYNAMIC COMPONENT: FULL SQL DEBUG TERMINAL */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col font-mono text-xs">
                
                {/* Terminal Header */}
                <div className="bg-[#0f172a] border-b border-slate-800 px-4 py-3 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">XYNRAY 锴策科技 · SQLite 交互式调试控制台 (待修改)</span>
                  </div>
                  <span className="text-[10px] text-slate-500 uppercase">Interactive SQL Playground</span>
                </div>

                {/* Input area */}
                <div className="p-4 bg-[#020617] border-b border-slate-900 flex flex-col md:flex-row gap-3 items-stretch">
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-2.5 text-slate-500 text-xs">sqlite&gt;</span>
                    <input 
                      type="text"
                      value={sqlQuery}
                      onChange={(e) => setSqlQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleExecuteSql();
                      }}
                      className="w-full bg-[#0f172a] border border-slate-800 focus:border-cyan-500/50 outline-none rounded-md p-2 pl-16 text-xs text-cyan-400 font-mono transition-all"
                      placeholder="SELECT * FROM leads; -- Try tasks, notion, leads"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={handleExecuteSql}
                      className="px-4 py-2 bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 text-cyan-400 border border-slate-800 hover:border-cyan-500 rounded transition-all flex items-center gap-1.5 cursor-pointer font-bold shrink-0"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>运行指令 (Run)</span>
                    </button>
                  </div>
                </div>

                {/* Help drawers/Quick queries */}
                <div className="px-4 py-2 bg-slate-900/30 border-b border-slate-900 flex gap-1.5 overflow-x-auto text-[10px] text-slate-500 items-center">
                  <span className="uppercase font-bold text-slate-400 mr-2 shrink-0">快捷指令:</span>
                  <button onClick={() => setSqlQuery("SELECT * FROM tasks")} className="hover:text-cyan-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 cursor-pointer shrink-0">SELECT * FROM tasks</button>
                  <button onClick={() => setSqlQuery("SELECT * FROM leads")} className="hover:text-cyan-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 cursor-pointer shrink-0">SELECT * FROM leads</button>
                  <button onClick={() => setSqlQuery("SELECT * FROM notion")} className="hover:text-cyan-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 cursor-pointer shrink-0">SELECT * FROM notion</button>
                  <button onClick={() => setSqlQuery("INSERT INTO tasks VALUES ('新朋友圈引流', '300 人')")} className="hover:text-cyan-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 cursor-pointer shrink-0">INSERT INTO tasks</button>
                </div>

                {/* Outputs Panel */}
                <div className="p-4 bg-slate-950/80 min-h-[140px] max-h-[300px] overflow-y-auto">
                  {sqlError && (
                    <div className="p-3 bg-rose-950/20 border border-rose-500/20 rounded text-rose-400 text-xs">
                      <div className="flex items-center gap-2 font-bold mb-1">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        SQL Engine Error
                      </div>
                      <p>{sqlError}</p>
                    </div>
                  )}

                  {sqlSuccessMessage && !sqlResult && (
                    <div className="p-3 bg-emerald-950/15 border border-emerald-500/20 rounded text-emerald-400 text-xs">
                      {sqlSuccessMessage}
                    </div>
                  )}

                  {sqlResult && (
                    <div className="space-y-3">
                      <div className="text-[10px] text-emerald-400 font-bold">// Query success: fetched {sqlResult.rows.length} rows</div>
                      <div className="overflow-x-auto border border-slate-800 rounded">
                        <table className="w-full text-left border-collapse bg-[#020617]/50">
                          <thead>
                            <tr className="border-b border-slate-800 bg-slate-900/40 text-slate-400 text-[10px]">
                              {sqlResult.columns.map((col: string, idx: number) => (
                                <th key={idx} className="px-3 py-2 uppercase">{col}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sqlResult.rows.map((row: any[], rowIdx: number) => (
                              <tr key={rowIdx} className="border-b border-slate-900 hover:bg-slate-900/20">
                                {row.map((val: any, valIdx: number) => (
                                  <td key={valIdx} className="px-3 py-1.5 text-slate-300">{val.toString()}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {!sqlError && !sqlResult && !sqlSuccessMessage && (
                    <div className="text-slate-600 text-xs italic">
                      -- SQL Console is idle. Type a query above and execute.
                    </div>
                  )}
                </div>
              </div>

              {/* REAL-TIME SYSTEM LOG DIAGNOSTIC FEED */}
              <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-5 shadow-sm">
                <div className="flex justify-between items-center mb-3 border-b border-[#1e293b] pb-2">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-slate-300 flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-cyan-400" />
                    网关核心系统实时诊断日志 (Live Gateway Logs)
                  </h3>
                  <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-1.5 py-0.2 rounded animate-pulse">
                    STREAM_ON
                  </span>
                </div>

                <div className="space-y-2 font-mono text-[10px] max-h-[160px] overflow-y-auto bg-slate-950 p-3 rounded-lg border border-[#1e293b]/60">
                  {systemLogs.length > 0 ? (
                    systemLogs.map((log, idx) => (
                      <div key={idx} className="flex gap-2 items-start text-slate-400">
                        <span className="text-slate-600">[{log.timestamp}]</span>
                        <span className={`font-bold shrink-0 ${
                          log.level === "ERROR" ? "text-rose-400" :
                          log.level === "SUCCESS" ? "text-emerald-400" : "text-cyan-400"
                        }`}>[{log.level}]</span>
                        <span className="text-indigo-400 shrink-0">({log.source}):</span>
                        <span className="text-slate-300 font-sans">{log.message}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-slate-500 text-center py-4">正在连接日志信道，载入诊断中...</div>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* SHARED DATA STATUS FOOTER: SQLite + Notion Status Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* SQLite Status block */}
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 shadow-inner flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  SQLite Core Stack Depth (本地存储)
                </span>
                <span className="text-[9px] text-emerald-400 bg-emerald-950/20 px-1.5 py-0.2 rounded border border-emerald-500/20 font-mono font-bold">
                  Healthy
                </span>
              </div>
              
              <div className="flex items-end justify-between my-2">
                <span className="text-2xl font-mono text-white font-bold">1.2k+</span>
                <span className="text-[10px] text-slate-400 font-sans">本地已加密引流节点</span>
              </div>

              {/* SQLite stack list preview */}
              <div className="space-y-1.5 mb-3 font-mono text-[10px]">
                {tasks.slice(0, 2).map((task) => (
                  <div key={task.id} className="flex justify-between items-center text-slate-400 bg-[#020617]/50 px-2.5 py-1.5 rounded border border-[#1e293b]/50">
                    <span className="truncate max-w-[180px] font-sans text-slate-300">{task.title}</span>
                    <span className="text-cyan-400 font-bold">{task.count}</span>
                  </div>
                ))}
              </div>

              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-cyan-500"></div>
              </div>
            </div>

            {/* Notion sync block */}
            <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl p-4 shadow-inner flex flex-col justify-between">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  Notion Remote Sync (外部看板)
                </span>
                <span className="text-[9px] text-cyan-400 bg-cyan-950/20 px-1.5 py-0.2 rounded border border-cyan-500/20 font-mono font-bold animate-pulse">
                  Synced
                </span>
              </div>

              <div className="flex items-end justify-between my-2">
                <span className="text-2xl font-mono text-white font-bold">89ms</span>
                <span className="text-[10px] text-slate-400 font-sans">分流器网络延迟</span>
              </div>

              {/* Notion nodes preview */}
              <div className="space-y-1.5 mb-3 font-mono text-[10px]">
                {nodes.slice(0, 2).map((node) => (
                  <div key={node.id} className="flex justify-between items-center text-slate-400 bg-[#020617]/50 px-2.5 py-1.5 rounded border border-[#1e293b]/50">
                    <span className="font-sans text-slate-300 flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${node.active ? "bg-emerald-400" : "bg-slate-600"}`} />
                      {node.name}
                    </span>
                    <span className="text-indigo-400 font-bold">{node.rate}</span>
                  </div>
                ))}
              </div>

              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-cyan-500"></div>
              </div>
            </div>

          </div>

        </section>

      </main>

      {/* Cookie Consent Banner (待修改) */}
      {!cookieAccepted && (
        <div className={`fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md border rounded-2xl p-5 shadow-2xl z-50 flex flex-col space-y-4 animate-in fade-in slide-in-from-bottom-5 duration-300 ${
          isDark 
            ? "bg-[#0f172a]/95 backdrop-blur-md border-slate-800 text-slate-200 shadow-slate-950/50" 
            : "bg-white/95 backdrop-blur-md border-slate-200 text-slate-800 shadow-slate-300/40"
        }`}>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-cyan-500/10 text-cyan-500 rounded-xl shrink-0">
              <Layers className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h5 className={`text-xs font-bold flex items-center gap-1.5 ${isDark ? "text-white" : "text-slate-900"}`}>
                Cookie 与数据隐私授权同意书 (待修改)
              </h5>
              <p className={`text-[10px] leading-relaxed mt-1.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                XYNRAY 锴策科技会通过 Cookie 技术为您提供安全、极速的私域网关切入体验。我们严格保护并绝不泄露您在本地 SQLite 与 Notion 同步的任何高净值客户机密资产。 (待修改)
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 text-[10px]">
            <button 
              onClick={() => {
                try {
                  localStorage.setItem("cookie_accepted", "true");
                } catch (e) {}
                setCookieAccepted(true);
              }}
              className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-bold transition-all cursor-pointer"
            >
              接受全部 (Accept All) (待修改)
            </button>
            <button 
              onClick={() => {
                setCookieAccepted(true);
              }}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer border ${
                isDark 
                  ? "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800" 
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
              }`}
            >
              仅限必要 (Necessary Only) (待修改)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
