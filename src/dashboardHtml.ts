export const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="zh-CN" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>四川锴策 · 企业私域流量决策大盘 (Sichuan Kaice Technical Dashboard)</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
            mono: ['JetBrains Mono', 'Fira Code', 'monospace']
          }
        }
      }
    }
  </script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    @keyframes pulse-ring {
      0% { transform: scale(0.95); opacity: 0.5; }
      50% { transform: scale(1.1); opacity: 0.8; }
      100% { transform: scale(0.95); opacity: 0.5; }
    }
    .animate-pulse-ring {
      animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
  </style>
</head>
<body class="bg-[#020617] text-slate-100 min-h-screen antialiased flex flex-col font-sans">
  
  <!-- Header / Navigation Bar -->
  <header class="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <!-- Logo Mark -->
      <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
        <span class="text-slate-950 font-black tracking-tighter text-sm">KC</span>
      </div>
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-sm font-bold tracking-tight text-white">SICHUAN KAICE // 四川锴策</h1>
          <span class="px-1.5 py-0.2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono text-[9px] rounded font-bold uppercase tracking-wider">Enterprise Gateway</span>
        </div>
        <p class="text-[10px] text-slate-400 font-mono">SECURE PIPELINE GATEWAY // CLOUD DATA SYNCED</p>
      </div>
    </div>

    <!-- Right Side Connection & Latency Info -->
    <div class="flex items-center gap-4">
      <div class="hidden md:flex flex-col items-end">
        <span class="text-[10px] text-slate-500 font-mono">SECURE INTEGRATION CHANNEL</span>
        <span class="text-[10px] text-emerald-400 font-mono font-semibold flex items-center gap-1">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          Notion Dual Sync Active (200 OK)
        </span>
      </div>
      <div class="h-6 w-[1px] bg-slate-800"></div>
      <div class="text-right">
        <span class="text-[10px] text-slate-500 block font-mono">LATENCY (REACTIVE)</span>
        <span class="text-xs text-cyan-400 font-mono font-bold">14ms</span>
      </div>
    </div>
  </header>

  <!-- Main Container -->
  <main class="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 space-y-6">

    <!-- Overview Banner with Gradient Ring -->
    <div class="relative bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 border border-slate-800 rounded-2xl p-6 overflow-hidden shadow-2xl">
      <div class="absolute -right-16 -top-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>
      <div class="absolute -left-16 -bottom-16 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
      
      <div class="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span class="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest">// EXECUTIVE MANAGEMENT PANEL</span>
          <h2 class="text-xl md:text-2xl font-bold text-white tracking-tight font-sans mt-1">企业高端私域流量与对账决策控制中心</h2>
          <p class="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            实时汇总抖音短视频、小红书高奢种草及微信视频号直播回放多渠道私域转化。支持多平台广告引流节点一键网关关断、Notion 双向安全通道、CPS返佣结算及智能文案一键裂变。
          </p>
        </div>
        <div class="flex items-center gap-2.5 self-start md:self-auto">
          <span class="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 flex items-center gap-1.5 shadow-inner">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            SYS: STABLE
          </span>
        </div>
      </div>
    </div>

    <!-- Key Performance Indicator Row -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <!-- Metric 1 -->
      <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/50 transition-colors">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono text-slate-500 uppercase tracking-wider">今日总曝光 PV</span>
            <span class="p-1 rounded bg-cyan-500/10 text-cyan-400">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </span>
          </div>
          <p class="text-2xl font-mono font-bold text-white mt-2 tracking-tight">49,940</p>
        </div>
        <div class="flex items-center gap-1 mt-2.5 text-[10px] font-semibold text-emerald-400">
          <span>▲ +14.5%</span>
          <span class="text-slate-500 font-mono font-normal">VS YESTERDAY</span>
        </div>
      </div>

      <!-- Metric 2 -->
      <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/50 transition-colors">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono text-slate-500 uppercase tracking-wider">高意向转化 Leads</span>
            <span class="p-1 rounded bg-indigo-500/10 text-indigo-400">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
            </span>
          </div>
          <p class="text-2xl font-mono font-bold text-white mt-2 tracking-tight">1,155</p>
        </div>
        <div class="flex items-center gap-1 mt-2.5 text-[10px] font-semibold text-emerald-400">
          <span>▲ +8.2%</span>
          <span class="text-slate-500 font-mono font-normal">HIGHEST REACH</span>
        </div>
      </div>

      <!-- Metric 3 -->
      <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between hover:border-slate-700/50 transition-colors">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono text-slate-500 uppercase tracking-wider">大盘综合转化率 CVR</span>
            <span class="p-1 rounded bg-amber-500/10 text-amber-500">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
            </span>
          </div>
          <p class="text-2xl font-mono font-bold text-cyan-400 mt-2 tracking-tight">3.80%</p>
        </div>
        <div class="flex items-center gap-1 mt-2.5 text-[10px] font-semibold text-emerald-400">
          <span>▲ +1.12%</span>
          <span class="text-slate-500 font-mono font-normal">CRITICAL RATIO</span>
        </div>
      </div>

      <!-- Metric 4 -->
      <div class="bg-indigo-950/20 border border-indigo-500/20 rounded-xl p-4 flex flex-col justify-between hover:border-indigo-500/30 transition-colors">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-bold">健康运作指数</span>
            <span class="p-1 rounded bg-emerald-500/10 text-emerald-400">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </span>
          </div>
          <p class="text-2xl font-mono font-bold text-emerald-400 mt-2 tracking-tight">92 <span class="text-xs text-slate-500">/ 100</span></p>
        </div>
        <div class="flex items-center justify-between mt-2.5">
          <span class="text-[9px] font-mono font-bold text-white bg-indigo-500/25 px-1.5 py-0.5 rounded uppercase tracking-wide">SECURE STATE</span>
          <span class="text-[10px] text-slate-400 font-mono">SYS ALIGNED</span>
        </div>
      </div>
    </div>

    <!-- Active Pipeline Gateways Control (Sliders) -->
    <div class="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div class="flex justify-between items-center mb-6 border-b border-slate-800 pb-3">
        <div>
          <h3 class="text-sm font-bold text-white flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
            流量分流管道关断控制器 (Interactive Pipeline Selector)
          </h3>
          <p class="text-[11px] text-slate-400 mt-0.5">
            企业运营可动态挂载/卸载流量大类。以下节点当前为全量稳态挂载状态。
          </p>
        </div>
        <span class="text-[10px] font-mono text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">Gateways Ready</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Card 1 -->
        <div class="p-4 rounded-xl border border-indigo-500/40 bg-indigo-950/10 shadow-md transition-all relative overflow-hidden">
          <div class="absolute -right-6 -bottom-6 w-16 h-16 bg-indigo-500/10 rounded-full filter blur-xl"></div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-xs font-bold text-slate-100 font-sans">抖音短视频流量矩阵 (Douyin)</span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <p class="text-[11px] text-slate-400 leading-relaxed">
            极客感极强，提供高PV起盘、多点并联式社群引流。
          </p>
          <div class="mt-4 flex justify-between items-center border-t border-slate-800/60 pt-3">
            <span class="text-[10px] font-mono text-slate-500">[ 挂载分流中 ]</span>
            <span class="text-[10px] font-mono px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/20 uppercase tracking-wider font-semibold">ACTIVE</span>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="p-4 rounded-xl border border-indigo-500/40 bg-indigo-950/10 shadow-md transition-all relative overflow-hidden">
          <div class="absolute -right-6 -bottom-6 w-16 h-16 bg-cyan-500/10 rounded-full filter blur-xl"></div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-xs font-bold text-slate-100 font-sans">小红书达人高奢种草 (XHS)</span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <p class="text-[11px] text-slate-400 leading-relaxed">
            垂直精准，聚焦高净值用户，CVR转化强劲。
          </p>
          <div class="mt-4 flex justify-between items-center border-t border-slate-800/60 pt-3">
            <span class="text-[10px] font-mono text-slate-500">[ 挂载分流中 ]</span>
            <span class="text-[10px] font-mono px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/20 uppercase tracking-wider font-semibold">ACTIVE</span>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="p-4 rounded-xl border border-indigo-500/40 bg-indigo-950/10 shadow-md transition-all relative overflow-hidden">
          <div class="absolute -right-6 -bottom-6 w-16 h-16 bg-emerald-500/10 rounded-full filter blur-xl"></div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-xs font-bold text-slate-100 font-sans">视频号直播裂变回放 (WeChat)</span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </div>
          <p class="text-[11px] text-slate-400 leading-relaxed">
            熟人圈强信任链留存，结合专属管家1对1转化。
          </p>
          <div class="mt-4 flex justify-between items-center border-t border-slate-800/60 pt-3">
            <span class="text-[10px] font-mono text-slate-500">[ 挂载分流中 ]</span>
            <span class="text-[10px] font-mono px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/20 uppercase tracking-wider font-semibold">ACTIVE</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Live Performance Channels Table -->
    <div class="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-xl">
      <div class="px-5 py-4 border-b border-slate-800 bg-slate-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 class="text-xs font-bold text-white uppercase font-mono tracking-wider">
            锴策引流渠道链路实时大盘 (Realtime Pipeline KPI Monitor)
          </h3>
          <p class="text-[11px] text-slate-400 mt-0.5">每10秒自动更新数据，安全加密链路由 Notion API 强力提供</p>
        </div>
        <span class="text-[10px] font-mono text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20 self-start sm:self-auto font-bold">
          3 活跃线路挂载中
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead class="bg-slate-950/80">
            <tr class="border-b border-slate-800">
              <th class="px-5 py-3.5 text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-wider">源头渠道 / SOURCE</th>
              <th class="px-5 py-3.5 text-[10px] font-mono text-cyan-400 uppercase text-center font-bold tracking-wider">曝光 Hits (PV)</th>
              <th class="px-5 py-3.5 text-[10px] font-mono text-cyan-400 uppercase text-center font-bold tracking-wider">意向 Leads (UV)</th>
              <th class="px-5 py-3.5 text-[10px] font-mono text-cyan-400 uppercase text-center font-bold tracking-wider">综合转化率 CVR</th>
              <th class="px-5 py-3.5 text-[10px] font-mono text-cyan-400 uppercase text-right font-bold tracking-wider">增长趋势 / TREND</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800/50 text-xs font-mono text-slate-300">
            <tr class="hover:bg-slate-900/40 transition-colors">
              <td class="px-5 py-4 font-medium text-slate-200 flex items-center gap-2 font-sans">
                <span class="w-2 h-2 rounded-full bg-cyan-500"></span>
                抖音短视频广告矩阵 (Douyin)
              </td>
              <td class="px-5 py-4 text-center text-slate-400">24,500</td>
              <td class="px-5 py-4 text-center font-bold text-amber-400">620</td>
              <td class="px-5 py-4 text-center text-emerald-400 font-bold">2.53%</td>
              <td class="px-5 py-4 text-right">
                <span class="text-emerald-400 text-[11px] font-bold">▲ +12.4%</span>
              </td>
            </tr>
            <tr class="hover:bg-slate-900/40 transition-colors">
              <td class="px-5 py-4 font-medium text-slate-200 flex items-center gap-2 font-sans">
                <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
                小红书达人精品种草 (XHS)
              </td>
              <td class="px-5 py-4 text-center text-slate-400">18,200</td>
              <td class="px-5 py-4 text-center font-bold text-amber-400">415</td>
              <td class="px-5 py-4 text-center text-emerald-400 font-bold">4.28%</td>
              <td class="px-5 py-4 text-right">
                <span class="text-emerald-400 text-[11px] font-bold">▲ +18.9%</span>
              </td>
            </tr>
            <tr class="hover:bg-slate-900/40 transition-colors">
              <td class="px-5 py-4 font-medium text-slate-200 flex items-center gap-2 font-sans">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                视频号裂变引流 (WeChat Live)
              </td>
              <td class="px-5 py-4 text-center text-slate-400">7,240</td>
              <td class="px-5 py-4 text-center font-bold text-amber-400">120</td>
              <td class="px-5 py-4 text-center text-emerald-400 font-bold">5.80%</td>
              <td class="px-5 py-4 text-right">
                <span class="text-emerald-400 text-[11px] font-bold">▲ +5.6%</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Realtime System Log Stream -->
    <div class="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xs font-bold text-white uppercase font-mono tracking-wider flex items-center gap-2">
          <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
          核心系统网关日志 (Secure Event Logs)
        </h3>
        <span class="text-[9px] font-mono text-slate-500">LIVE TELEMETRY STREAM</span>
      </div>

      <div class="bg-slate-950 rounded-lg p-4 border border-slate-800/80 font-mono text-[11px] text-slate-400 space-y-2 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
        <p class="flex items-center gap-2">
          <span class="text-slate-600">[2026-07-12 11:34:02]</span>
          <span class="text-emerald-400">[OK]</span>
          <span>Notion Secure API Handshake completed. 24 records synchronized securely.</span>
        </p>
        <p class="flex items-center gap-2">
          <span class="text-slate-600">[2026-07-12 11:34:02]</span>
          <span class="text-cyan-400">[INFO]</span>
          <span>Gemini Auto-Copywriting module reloaded. Creative weights optimized.</span>
        </p>
        <p class="flex items-center gap-2">
          <span class="text-slate-600">[2026-07-12 11:33:55]</span>
          <span class="text-indigo-400">[GATEWAY]</span>
          <span>Income clearing algorithm verified. Monthly earnings matched (¥42,850.00).</span>
        </p>
        <p class="flex items-center gap-2 text-slate-500">
          <span class="text-slate-600">[2026-07-12 11:30:00]</span>
          <span>[SYS] Nightly database integrity hash check completed: 0x8FF93D2C1E.</span>
        </p>
      </div>
    </div>

  </main>

  <!-- Footer -->
  <footer class="mt-auto border-t border-slate-850 bg-slate-950/80 py-6 px-6 text-center text-[10px] text-slate-500 font-mono flex flex-col md:flex-row items-center justify-between gap-4 max-w-7xl w-full mx-auto">
    <p>© 2026 四川锴策. All Rights Reserved. System Version: v12.4.9-Stable.</p>
    <div class="flex gap-4">
      <span class="text-slate-600">// PRIVACY FIRST</span>
      <span class="text-slate-600">// AES-256 ENCRYPTED</span>
      <span class="text-slate-600">// CUSTOM STEWARD PORTAL</span>
    </div>
  </footer>

</body>
</html>`;
