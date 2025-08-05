const { spawn } = require("child_process");
const express = require("express");
const path = require("path");
const os = require("os");
const chalk = require("chalk");
const chalkAnimation = require("chalkercli");
const figlet = require("figlet");
const fs = require("fs");
const logger = require("./utils/log");

//////////////////////////////////////////////////////////////////
//        CHẠY WEB DÙNG UPTIME           //
/////////////////////////////////////////////////////////////////

const app = express();
const port = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/index.html"));
});

app.listen(port, () => {
  console.log(chalk.green(`[ 🌐 WEB ] Interface hoạt động tại: http://localhost:${port}`));
});

/////////////////////////////////////////////////////////////////////////
//              HỆ THỐNG KHỞI ĐỘNG BOT          //
/////////////////////////////////////////////////////////////////////////

function startBot(message) {
  if (message) logger(message, "[ ⚙️ MESSENGER BOT ]");

  const child = spawn("node", ["--trace-warnings", "--async-stack-traces", "mirai.js"], {
    cwd: __dirname,
    stdio: "inherit",
    shell: true
  });

  child.on("close", async (codeExit) => {
    const x = `${codeExit}`;
    if (codeExit == 1) return startBot("Bot lỗi – đang tự khởi động lại...");
    else if (x.startsWith("2")) {
      await new Promise(resolve => setTimeout(resolve, parseInt(x.slice(1)) * 1000));
      startBot("Restart sau delay...");
    }
  });

  child.on("error", (err) => {
    logger("Đã xảy ra lỗi nghiêm trọng: " + JSON.stringify(err), "[ ❌ ERROR ]");
  });
}

///////////////////////////////////////////////////////////////////
//                MADE BY LUZAN                      //
//////////////////////////////////////////////////////////////////

function showBanner() {
  console.clear();

  figlet("Luzan Bot", (err, data) => {
    if (err) return console.log("Lỗi hiển thị logo");

    console.log(chalk.hex("#ff66cc")(data));
    chalkAnimation.rainbow(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📩 Messenger Bot đang chạy...
👑 CODE BY: Luzan
🖥️ VPS: ${os.hostname()} (${os.platform()}-${os.arch()})
🕒 Time: ${new Date().toLocaleString()}
📦 PID: ${process.pid}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);
    logStartup();
  });
}

//////////////////////////////////////////////////////////////////////////////
//               GHI FILE LỊCH SỬ KHỞI ĐỘNG           //
////////////////////////////////////////////////////////////////////////////

function logStartup() {
  const log = `[${new Date().toLocaleString()}] Khởi động bot tại ${os.hostname()} (PID: ${process.pid})\n`;
  fs.appendFileSync("messenger_startup.log", log);
}

//////////////////////////////////////////////////////////////
//                     BOT STARTING               //
/////////////////////////////////////////////////////////////

showBanner();
startBot();