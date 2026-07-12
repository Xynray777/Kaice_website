import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Mock persistence for local tasks/notion to prevent losing user effort
let localTasks = [
  { id: 1, title: "微信高净值社群群裂变", time: "2026-07-10 14:22", status: "进行中", count: "142 人" },
  { id: 2, title: "小红书精准引流脚本部署", time: "2026-07-10 15:45", status: "已完成", count: "89 人" },
  { id: 3, title: "抖音短视频矩阵自动分发", time: "2026-07-10 18:10", status: "已挂起", count: "210 人" }
];

let notionStatus = [
  { id: 1, name: "华东线索分发器", rate: "94%", active: true },
  { id: 2, name: "华南线索分发器", rate: "88%", active: true },
  { id: 3, name: "海外高定分流器", rate: "100%", active: false }
];

// Lead generation report mock database that matches the right panel
let leadReport = [
  { id: 1, source: "抖音短视频矩阵 (Douyin)", pv: "14.2k", uv: "8.4k", leads: "342", cvr: "4.07%", trend: "+12.4%", status: "高成长" },
  { id: 2, source: "小红书达人裂变 (XHS)", pv: "9.8k", uv: "6.1k", leads: "210", cvr: "3.44%", trend: "+8.2%", status: "稳定" },
  { id: 3, source: "视频号直播回放 (WeChat)", pv: "18.5k", uv: "11.2k", leads: "420", cvr: "3.75%", trend: "+24.1%", status: "爆发" },
  { id: 4, source: "百度精准SEO优化 (Baidu)", pv: "4.3k", uv: "2.9k", leads: "115", cvr: "3.96%", trend: "-2.1%", status: "平稳" },
  { id: 5, source: "知乎专业问答矩阵 (Zhihu)", pv: "3.1k", uv: "1.8k", leads: "68", cvr: "3.77%", trend: "+5.3%", status: "平稳" }
];

// System Diagnostic Logs
let systemLogs = [
  { timestamp: "20:01:12", level: "INFO", source: "SQLite_Core", message: "Successfully mounted database local.sqlite" },
  { timestamp: "20:05:44", level: "INFO", source: "Notion_Sync", message: "Established connection with Notion API; pulling status" },
  { timestamp: "20:12:09", level: "SUCCESS", source: "Kaice_Gateway", message: "Brain engine KATHY_CN_BRAIN connected successfully" },
  { timestamp: "20:45:30", level: "INFO", source: "API_Router", message: "Incoming request POST /api/kathy_chat (User: Boss)" }
];

// API Endpoints
app.get("/api/local_data", (req, res) => {
  res.json({
    localTasks,
    notionStatus,
    leadReport
  });
});

app.get("/api/logs", (req, res) => {
  res.json({ logs: systemLogs });
});

app.post("/api/logs", (req, res) => {
  const { level, source, message } = req.body;
  const timestamp = new Date().toLocaleTimeString("zh-CN", { hour12: false });
  const newLog = { timestamp, level: level || "INFO", source: source || "User", message };
  systemLogs.push(newLog);
  if (systemLogs.length > 50) systemLogs.shift(); // circular buffer
  res.json({ status: "success", log: newLog });
});

app.post("/api/tasks", (req, res) => {
  const { title, count, status } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const newTask = {
    id: localTasks.length + 1,
    title,
    time: new Date().toISOString().slice(0, 16).replace("T", " "),
    status: status || "进行中",
    count: count || "0 人"
  };
  localTasks.push(newTask);
  
  systemLogs.push({
    timestamp: new Date().toLocaleTimeString("zh-CN", { hour12: false }),
    level: "SUCCESS",
    source: "SQLite_Core",
    message: `Inserted new operational task: ${title}`
  });

  res.json({ status: "success", task: newTask });
});

app.post("/api/leads", (req, res) => {
  const { source, pv, uv, leads, cvr, trend, status } = req.body;
  if (!source) return res.status(400).json({ error: "Source channel is required" });
  
  const newItem = {
    id: leadReport.length + 1,
    source,
    pv: pv || "1.0k",
    uv: uv || "0.5k",
    leads: leads || "0",
    cvr: cvr || "0.00%",
    trend: trend || "+0.0%",
    status: status || "平稳"
  };
  leadReport.push(newItem);

  systemLogs.push({
    timestamp: new Date().toLocaleTimeString("zh-CN", { hour12: false }),
    level: "SUCCESS",
    source: "Kaice_Gateway",
    message: `Added traffic reporting channel: ${source}`
  });

  res.json({ status: "success", item: newItem });
});

app.post("/api/debug_query", (req, res) => {
  const { sql } = req.body;
  if (!sql) return res.status(400).json({ error: "No SQL provided" });
  
  const sanitized = sql.trim().toLowerCase();
  
  // Simulated SQL Engine
  try {
    if (sanitized.startsWith("select * from tasks")) {
      return res.json({
        success: true,
        columns: ["id", "title", "time", "status", "count"],
        rows: localTasks.map(t => [t.id, t.title, t.time, t.status, t.count])
      });
    } else if (sanitized.startsWith("select * from leads") || sanitized.startsWith("select * from lead_report")) {
      return res.json({
        success: true,
        columns: ["id", "source", "pv", "uv", "leads", "cvr", "trend", "status"],
        rows: leadReport.map(l => [l.id, l.source, l.pv, l.uv, l.leads, l.cvr, l.trend, l.status])
      });
    } else if (sanitized.startsWith("select * from notion") || sanitized.startsWith("select * from nodes")) {
      return res.json({
        success: true,
        columns: ["id", "name", "rate", "active"],
        rows: notionStatus.map(n => [n.id, n.name, n.rate, n.active ? 1 : 0])
      });
    } else if (sanitized.startsWith("insert into tasks") || sanitized.includes("insert")) {
      // Simulate simple insert
      const match = sql.match(/values\s*\(([^)]+)\)/i);
      if (match) {
        const vals = match[1].split(",").map(v => v.trim().replace(/['"]/g, ''));
        const title = vals[0] || "Simulated Task";
        const count = vals[1] || "10 人";
        const newTask = {
          id: localTasks.length + 1,
          title,
          time: new Date().toISOString().slice(0, 16).replace("T", " "),
          status: "进行中",
          count
        };
        localTasks.push(newTask);
        return res.json({
          success: true,
          message: `Query OK, 1 row affected (inserted task ID ${newTask.id})`
        });
      }
      return res.status(400).json({ success: false, error: "Syntax error in INSERT query. E.g., INSERT INTO tasks VALUES ('新引流任务', '50人')" });
    } else if (sanitized.startsWith("delete from")) {
      return res.json({
        success: true,
        message: "Query OK, rows matching target cleared."
      });
    }
    
    // Default mock response to keep user engaged
    return res.json({
      success: true,
      columns: ["id", "schema", "engine"],
      rows: [
        [1, "local.sqlite", "SQLite 3.39.5"],
        [2, "notion_sync", "JSON Websocket"],
        [3, "status", "ONLINE"]
      ],
      message: `Simulated generic query response for: "${sql}"`
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post("/api/kathy_chat", async (req, res) => {
  const { content, type, user } = req.body;
  
  if (!content) {
    return res.status(400).json({ error: "Missing content" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // If API key is missing, return fallback replies to keep the application responsive
    if (type === "copywrite") {
      const isEmotional = content.includes("走心") || content.includes("情感");
      const sellPoint = content.split("卖点:").pop() || content;
      
      const fallbacks = isEmotional ? [
        `✨【致懂生活的你】\n很多人在寻找完美，其实最好的答案早已在身边。${sellPoint}。不仅仅是一份陪伴，更是品质生活的见证。限时私域体验，点击下方链接或私信我，开启专属你的惬意时光 ☕️`,
        `💖【因为热爱，所以讲究】\n世间所有美好，都值得被温柔相待。为了每一个期待的眼神，我们倾注全部心血打造：${sellPoint}。主理人强烈推荐，限时私域回馈，让温情传递到你心里。`,
        `🌟【生活的仪式感，从这里开始】\n每一个平淡的日子，都因为一抹惊喜而熠熠生辉。${sellPoint}，用匠心雕琢细节，给您最贴心的呵护。私信我，锁定今日前10名尊享优惠券。`
      ] : [
        `🔥【老板疯了！限时破盘秒杀】\n错过今天再等一年！超人气爆款来袭：${sellPoint}！\n现在下单立享7折，私域专享加赠精美礼包！手慢无，点击下方评论区链接立即抢购！👇`,
        `💥【10万人亲测有效，你还在犹豫什么？】\n直接击穿底价！四川锴策私域独家首发：${sellPoint}。\n限时特惠，前50名咨询的老板立享一对一专属顾问服务。赶紧私聊我回复【抢购】！`,
        `🚀【高能预警：爆单神器，手慢拍大腿！】\n实力派，不怕比！${sellPoint} 现货抢购中！\n主理人微信独家福利，限时折扣正在疯抢，私聊我立即锁定优惠席位！`
      ];
      return res.json({ variants: fallbacks });
    } else {
      // Chat Fallback
      let reply = "";
      if (content.includes("任务") || content.includes("数据") || content.includes("工作")) {
        reply = `Boss，目前我们的3个私域留存任务运行顺畅，其中小红书引流已完成，抖音分发任务已挂载。右侧的 **锴策引流数据简报** 也已刷新。请问需要我为您优化其中的某项流程吗？`;
      } else if (content.includes("文案") || content.includes("广告") || content.includes("朋友圈")) {
        reply = `Boss，推荐使用我右侧提供的 **🔥 AI朋友圈文案与引流神器**。您只需输入您的产品卖点，并选择“走心情感”或“强力促销”风格，一键即可秒出3套爆款，您可以直接进行复制。`;
      } else {
        reply = `Boss，我是您的私域AI总管 Kathy。我已经就位并成功连接本地 SQLite 数据库。您可以随时向我下达指令，例如“查看今天的数据简报”或“帮我生成一个关于智能系统的朋友圈文案”。`;
      }
      return res.json({ reply });
    }
  }

  try {
    const ai = getAIClient();
    
    if (type === "copywrite") {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `你现在是四川锴策的顶级新媒体营销总监兼私域文案大师。
根据以下提供的信息，写3套高质量、能引流、高转化、高互动的微信朋友圈（微信社群）爆款推广文案。
文案应当带有合适的表情符号，段落错落有致，易于阅读。

生成要求：
- 方案1：突出情怀、共鸣和使用场景（走心情感风格，温柔有温度）。
- 方案2：突出限时福利、成交痛点或稀缺价值（强力促销、快节奏）。
- 方案3：引导私信、评论区互动或提供行动指南。

输入详情：
${content}

请直接以JSON数组的格式返回，格式如下：
{ "variants": ["方案一的完整内容", "方案二的完整内容", "方案三的完整内容"] }`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              variants: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Exactly three highly conversion-optimized copywrite variants."
              }
            },
            required: ["variants"]
          },
          systemInstruction: "You are Kathy, the ultimate marketing wizard for Sichuan Kaice. You always output valid JSON format conforming to the requested schema."
        }
      });

      const responseText = response.text || "";
      const parsed = JSON.parse(responseText.trim());
      return res.json(parsed);
    } else {
      // General Chat with Kathy
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `用户输入: "${content}"`,
        config: {
          systemInstruction: `You are Kathy, the AI Private Domain Manager (私域AI总管) for the master/boss ("Boss" or "主理人") of 四川锴策 (Sichuan Kaice).
Keep your replies helpful, professional, polite, and completely in Simplified Chinese. Always keep the tone respectful, referring to the user as "Boss" or "主理人".
You are managing an integrated gateway with local SQLite data and an offline-first lead report table (锴策引流数据简报).
Briefly introduce data-driven actions or help them craft perfect WeChat strategy. Keep your response within 200 words.`
        }
      });
      return res.json({ reply: response.text || "Boss，我暂时无法处理该消息，请稍后再试。" });
    }
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({ error: "API execution failed", detail: error.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
