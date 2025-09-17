#!/usr/bin/env node

import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 导入主服务器文件
const serverPath = join(__dirname, "..", "src", "index.js");

// 动态导入并启动服务器
import(serverPath).catch((error) => {
  console.error("❌ 启动Swagger MCP服务器失败:", error.message);
  process.exit(1);
});
