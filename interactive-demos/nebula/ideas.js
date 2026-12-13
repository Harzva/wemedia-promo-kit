// Local examples only. Selecting a task edits the existing draft.
// The order also determines the initial projection. Keep the four verified
// brand marks separated and facing the viewer during the opening sequence.
window.WEMIKA_INTENT_DEMO_IDEAS = [
  ["botstudio", "BotStudio", "选题", "为 BotStudio 策划三个产品选题。每个选题都从用户的实际问题出发，附上标题和演示思路。", "./marks/botstudio.png", "#1D4ED8", "brand"],
  ["wechat", "公众号", "检查微信稿件", "帮我检查最新一篇公众号草稿，列出四重审核里还需要修改的地方。只检查，不发表。", "./marks/wechat.png", "#10b766"],
  ["xiaohongshu", "小红书", "把长文改成一篇笔记", "把最近一篇母稿改写成小红书笔记，给我三个标题和一版正文，保留原稿。", "./marks/xiaohongshu.png", "#f43558"],
  ["github", "GitHub", "从公开提交里找选题", "找出本周公开仓库里三个值得介绍的新功能，附上对应的提交和适合的发布平台。", "./marks/github.ico", "#54596a", "source"],
  ["bilibili", "哔哩哔哩", "把教程拆成分镜", "把最近的产品教程拆成一条 60 秒视频，按时间列出画面、旁白和字幕。", "./marks/bilibili.svg", "#399ed0"],
  ["douyin", "抖音", "写一条短视频脚本", "为最新的产品更新写一条 30 秒竖屏视频脚本，前三秒直接展示用户能做到的事。", "./marks/douyin.png", "#475e98"],
  ["zhihu", "知乎", "整理问答选题", "从现有用户反馈里整理五个值得详细回答的问题，按帮助程度排序。", "./marks/zhihu.png", "#2775e8"],
  ["youtube", "YouTube", "设计视频开场", "根据最近一期视频的内容，写三个能在前五秒留住观众的开场。", "./marks/youtube.png", "#ed3239"],
  ["channels", "视频号", "准备视频号口播", "把这周的品牌动态整理成一段 40 秒的视频号口播，语气自然，先给我看初稿。", "./marks/wechat-channels.png", "#ed8a32"],
  ["instagram", "Instagram", "构思图文轮播", "把最近一篇品牌故事拆成六张轮播图，给每张图写一句文案和一个画面建议。", "./marks/instagram.webp", "#c35693"],
  ["wordpress", "WordPress", "整理博客草稿", "把近期的三篇相关文章汇成一篇博客草稿，标出重复内容并保留来源链接。", "./marks/wordpress.png", "#377fa2"],
  ["xiaoyuzhou", "小宇宙", "起草播客提纲", "根据这周的选题，准备一期 15 分钟的播客提纲，写出开场、三个讨论点和结尾。", "./marks/xiaoyuzhou.png", "#6385cb"],
  ["watchpaw", "WatchPaw", "脚本", "给 WatchPaw 写一条 30 秒的宠物观察短视频脚本，按时间列出镜头和旁白。", "./marks/watchpaw.png", "#E11D48", "brand"],
  ["tiktok", "TikTok", "给短片配英文字幕", "将最新一期短片的字幕改写成自然的英文，保留时间码和产品名。", "./marks/tiktok.png", "#e33d6b"],
  ["edgedeck", "EdgeDeck", "教程", "为 EdgeDeck 写一篇新手教程，从一个日常场景出发，演示三个实用的快捷操作。", "./marks/edgedeck.svg", "#0284C7", "brand"],
  ["x", "X", "整理英文更新串文", "把最新版本说明整理成四条前后连贯的英文短帖，写清每个功能能解决的问题。", "./marks/x.png", "#4d617c"],
  ["juejin", "掘金", "把技术改动写成教程", "把最近一次工程改动写成一份能复现的操作指南，并列出适用版本和步骤。", "./marks/juejin.ico", "#357cef"],
  ["contextstudio", "ContextStudio", "图文", "为 ContextStudio 写一篇入门图文，用一个具体场景展示从开始操作到得到结果的过程。", "./marks/contextstudio.svg", "#7C3AED", "brand"],
  ["kuaishou", "快手", "拆解演示镜头", "把最新一期产品演示按操作步骤拆成竖屏镜头，每个镜头只讲一件事。", "./marks/kuaishou.ico", "#f77625"],
  ["csdn", "CSDN", "整理安装常见问题", "从现有帮助文档整理安装过程中最常见的五个问题，给出对应章节。", "./marks/csdn.ico", "#e84a34"],
  ["facebook", "Facebook", "写一条社区更新", "把最近的公开产品更新改写成一条面向海外社区的简短英文动态。", "./marks/facebook.ico", "#4381f5"],
  ["toutiao", "今日头条", "起草产品资讯", "根据最新的版本说明起草一篇产品快讯，开头先交代最重要的用户变化。", "./marks/toutiao.ico", "#e73752"],
  ["wemedia", "WeMediaBot", "规划一周内容", "帮我做一份下周内容日历，按日期列出选题、适合的平台和需要准备的素材。", "./marks/wemediabot.svg", "#6378dc", "app"],
  ["justagent", "JustAgent", "周报", "为 JustAgent 起草一份本周内容周报，整理已完成的工作、读者反馈和下周选题。缺少数据的地方请标明。", "", "#4F46E5", "brand"]
].map(([id, app, label, prompt, iconSrc, accent, kind = 'platform']) => ({ id, app, label, prompt, iconSrc, accent, kind }));
