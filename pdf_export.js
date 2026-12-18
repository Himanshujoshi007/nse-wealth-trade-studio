// Zero-dependency Canvas-to-PDF 1.4 Binary Generator (with embedded Chart Screenshot)
window.generateStockPDF = function(cfg) {
  const W = 1240, H = 1754; // A4 @ 150 DPI
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Clean White Paper Background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Header Banner
  const grad = ctx.createLinearGradient(0, 0, W, 170);
  grad.addColorStop(0, "#090d16");
  grad.addColorStop(1, "#111827");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 165);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 20px Inter, sans-serif";
  ctx.fillText("NSE WEALTH & TRADE STUDIO 2026 • QUANTITATIVE RESEARCH REPORT", 56, 52);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 40px Inter, sans-serif";
  ctx.fillText(`${cfg.title} (${cfg.sym})`, 56, 105);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "20px Inter, sans-serif";
  ctx.fillText(`${cfg.subtitle}  |  Dec 18, 2026  |  Prepared by Himanshu Joshi`, 56, 142);

  // Helper: wrapped text
  function drawWrapped(text, x, y, maxW, lineH, color="#1e293b", font="19px Inter, sans-serif") {
    ctx.fillStyle = color; ctx.font = font;
    const words = String(text).split(" ");
    let line = "", cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (ctx.measureText(test).width > maxW && i > 0) {
        ctx.fillText(line.trim(), x, cy);
        line = words[i] + " ";
        cy += lineH;
      } else {
        line = test;
      }
    }
    ctx.fillText(line.trim(), x, cy);
    return cy + lineH;
  }

  // Helper: KPI Box
  function drawBox(x, y, w, h, label, val, valColor="#0f172a") {
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#64748b"; ctx.font = "bold 15px Inter, sans-serif";
    ctx.fillText(label.toUpperCase(), x + 16, y + 30);
    ctx.fillStyle = valColor; ctx.font = "bold 26px monospace";
    ctx.fillText(val, x + 16, y + 66);
  }

  // Row of 4 KPIs
  let curY = 195;
  const bw = 268, gap = 18;
  cfg.kpis.forEach((k, idx) => {
    drawBox(56 + idx * (bw + gap), curY, bw, 88, k.label, k.val, k.color || "#0f172a");
  });

  // Chart Screenshot Box
  curY = 310;
  ctx.fillStyle = "#0b1120";
  ctx.beginPath(); ctx.roundRect(56, curY, W - 112, 340, 18); ctx.fill();
  ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 18px Inter, sans-serif";
  ctx.fillText(cfg.chartTitle || "60-Day Real Price & Technical Study Chart", 80, curY + 34);

  if (cfg.spark && cfg.spark.length > 1) {
    const cx = 86, cy = curY + 58, cw = W - 172, ch = 240;
    const min = Math.min(...cfg.spark), max = Math.max(...cfg.spark), span = (max - min) || 1;
    // Grid lines
    ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const gy = cy + (ch / 4) * g;
      ctx.beginPath(); ctx.moveTo(cx, gy); ctx.lineTo(cx + cw, gy); ctx.stroke();
      const lvl = max - (span / 4) * g;
      ctx.fillStyle = "#94a3b8"; ctx.font = "14px monospace";
      ctx.fillText(lvl.toFixed(1), cx + 4, gy - 4);
    }
    // Price Polyline
    ctx.strokeStyle = cfg.chartColor || "#38bdf8"; ctx.lineWidth = 4;
    ctx.beginPath();
    cfg.spark.forEach((v, i) => {
      const px = cx + (i / (cfg.spark.length - 1)) * cw;
      const py = cy + ch * (1 - (v - min) / span);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }

  // Section 1: Chart Analysis & Entry/Exit Levels
  curY = 682;
  ctx.fillStyle = "#0f172a"; ctx.font = "bold 22px Inter, sans-serif";
  ctx.fillText("1. Chart Analysis, Support / Resistance & Entry-Exit Plan", 56, curY);
  curY += 16;
  ctx.fillStyle = "#f1f5f9"; ctx.beginPath(); ctx.roundRect(56, curY, W - 112, 130, 14); ctx.fill();
  curY = drawWrapped(cfg.chartAnalysis, 76, curY + 34, W - 152, 28, "#1e293b", "19px Inter, sans-serif") + 28;

  // Section 2: Simulation, Backtest & Probability Math
  curY = Math.max(curY, 855);
  ctx.fillStyle = "#0f172a"; ctx.font = "bold 22px Inter, sans-serif";
  ctx.fillText("2. Probability, Simulation & Backtest Calculation", 56, curY);
  curY += 16;
  ctx.fillStyle = "#eff6ff"; ctx.strokeStyle = "#93c5fd"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(56, curY, W - 112, 195, 14); ctx.fill(); ctx.stroke();
  let fy = curY + 36;
  cfg.mathLines.forEach(line => {
    fy = drawWrapped("• " + line, 76, fy, W - 152, 28, "#0f172a", "18px monospace") + 4;
  });

  // Section 3: Market News, Catalysts & Foreign Market Context
  curY += 225;
  ctx.fillStyle = "#0f172a"; ctx.font = "bold 22px Inter, sans-serif";
  ctx.fillText("3. December 2026 News, Fundamentals & Macro Research", 56, curY);
  curY += 16;
  ctx.fillStyle = "#fffbeb"; ctx.strokeStyle = "#fcd34d"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(56, curY, W - 112, 165, 14); ctx.fill(); ctx.stroke();
  drawWrapped(cfg.newsText, 76, curY + 36, W - 152, 28, "#451a03", "18px Inter, sans-serif");

  // Section 4: Model Assumptions & Risk Disclaimer
  curY += 195;
  ctx.fillStyle = "#0f172a"; ctx.font = "bold 22px Inter, sans-serif";
  ctx.fillText("4. Model Assumptions & Risk Controls", 56, curY);
  curY += 14;
  drawWrapped(cfg.assumptions, 56, curY + 24, W - 112, 26, "#475569", "17px Inter, sans-serif");

  // SEBI Rule & Author Footer
  ctx.fillStyle = "#fef2f2";
  ctx.strokeStyle = "#fca5a5";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(56, H - 115, W - 112, 58, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#991b1b"; ctx.font = "bold 15px Inter, sans-serif";
  ctx.fillText("SEBI DISCLAIMER: I am not a SEBI-registered investment advisor or research analyst. Strictly for educational & research purposes only.", 74, H - 80);

  ctx.fillStyle = "#64748b"; ctx.font = "bold 15px Inter, sans-serif";
  ctx.fillText("Made by Himanshu Joshi  •  NSE Wealth & Trade Studio 2026  •  Real OHLCV Data (Dec 18, 2026)", 56, H - 30);

  // Professional Diagonal Watermark ("MADE BY HIMANSHU JOSHI")
  ctx.save();
  ctx.translate(W / 2, H / 2 + 80);
  ctx.rotate(-Math.PI / 5);
  ctx.fillStyle = "rgba(15, 23, 42, 0.055)";
  ctx.font = "800 68px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("MADE BY HIMANSHU JOSHI", 0, 0);
  ctx.font = "600 24px Inter, sans-serif";
  ctx.fillText("EDUCATIONAL & QUANTITATIVE RESEARCH ONLY", 0, 42);
  ctx.restore();

  // Convert Canvas JPEG -> Valid Binary PDF 1.4
  const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
  const b64 = dataUrl.split(",")[1];
  const binStr = atob(b64);
  const imgBytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) imgBytes[i] = binStr.charCodeAt(i);

  const enc = (s) => new TextEncoder().encode(s);
  const parts = [];
  const offsets = [0];
  let len = 0;
  function pushBytes(u8) { parts.push(u8); len += u8.length; }
  function pushStr(s) { pushBytes(enc(s)); }

  pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");
  // 1: Catalog
  offsets.push(len); pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  // 2: Pages
  offsets.push(len); pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  // 3: Page (A4 points: 595.28 x 841.89)
  offsets.push(len); pushStr("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n");
  // 4: Image XObject
  offsets.push(len);
  pushStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`);
  pushBytes(imgBytes);
  pushStr("\nendstream\nendobj\n");
  // 5: Content stream
  const content = "q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n";
  offsets.push(len);
  pushStr(`5 0 obj\n<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`);

  const xrefPos = len;
  pushStr(`xref\n0 6\n0000000000 65535 f \n`);
  for (let i = 1; i <= 5; i++) {
    pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

  const blob = new Blob(parts, { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${cfg.sym.replace(/[^a-zA-Z0-9_-]/g, "_")}_Analysis_2026.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
};
