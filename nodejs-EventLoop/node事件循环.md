⸻

🗓️ Day 3（Node.js 事件循环）

学什么
	•	Node.js event loop 阶段
	•	timers / poll / check
	•	setImmediate vs setTimeout

文档（官方，必读）
	•	https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick

视频
	•	https://www.bilibili.com/video/BV1q4411G7Jx

动手
	•	写 demo 对比：
	•	setTimeout
	•	setImmediate
	•	Promise.then
	•	process.nextTick

⸻

🗓️ Day 4（同步阻塞 & Web 服务毒点）

学什么
	•	为什么 Web 服务 禁 sync
	•	fs.readFileSync 到底卡什么？
	•	CPU-bound vs I/O-bound

文档
	•	Node.js fs docs
https://nodejs.org/api/fs.html

动手
	•	写一个 express 服务
	•	用 while(true) / readFileSync
	•	用 ab / autocannon 压测

⸻