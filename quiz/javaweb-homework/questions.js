const BASE_QUESTIONS = [
  {
    "id": 1,
    "cat": "网页开发基础知识点1-6练习",
    "type": "code",
    "q": "做一张自己的课表，做一个注册表单，保存成.html文件，并展示结果。详见PPT网页开发基础3-4课时29页。",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《网页开发基础知识点1-6练习》第1题",
    "score": 10.0,
    "referenceUnavailable": true
  },
  {
    "id": 2,
    "cat": "网页开发基础知识点1-6练习",
    "type": "code",
    "q": "用html写一份自我介绍，含h1，h2，ul，strong，hr，存成.html文件，并展示结果。详见第一章网页基础1-2课时第34页ppt。\n【整理备注】平台原文此处有 1 个 src 为空的图片占位符。",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《网页开发基础知识点1-6练习》第2题",
    "score": 10.0,
    "referenceUnavailable": true
  },
  {
    "id": 3,
    "cat": "CSS练习",
    "type": "code",
    "q": "为作业1的注册表单和作业2的自我介绍页面设计显示样式，样式不限。",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《CSS练习》第1题",
    "score": 20.0,
    "referenceUnavailable": true
  },
  {
    "id": 4,
    "cat": "第三章 servlet知识点练习",
    "type": "code",
    "q": "作业说明：\n本次作业是一个贯穿项目的第一版。你要为学院做一个「校园二手书」小站，这一版还没有数据库、没有页面模板，只要求把 Servlet 的骨架搭起来：能响应请求、能读配置、能在全站范围内共享一点数据。\n提交内容：\n源码+截图。（存成一个word文件）\n任务 1　Servlet 入门与注册\n本任务要求你写出第一个能跑的 Servlet，并体会「注解」与「web.xml」两种注册方式的差别。两段代码都要能独立访问，不要只写其中一种。\n1.1编写 WelcomeServlet，继承 HttpServlet，只处理 GET 请求，用注解 @WebServlet 映射到 /book/welcome。访问该地址时返回一段 HTML，内容依次为：一级标题「校园二手书」、一行「欢迎，本页由 Servlet 生成」、一行「当前时间：」加服务器当前时间。要求浏览器显示中文正常，不得出现乱码。\n1.2编写 InfoServlet，映射到 /book/info，但必须用 web.xml 注册，不许用 @WebServlet。页面先输出一行「应用信息（web.xml 注册）」。并在 README 里用三行说明：注解方式与 web.xml 方式各自的优点和缺点。\n1.3回答：写 Servlet 时通常继承 HttpServlet 而不是直接实现 Servlet 接口，原因是什么？要求答出「按请求方法分派」这一点，并说明继承之后我们通常只需要重写哪两个方法。\n任务 2　ServletConfig\n2.1给 InfoServlet 配两个初始化参数：appName 的值为「校园二手书」，version 的值为「1.0」。参数写在 web.xml 的 <init-param> 里。在 doGet 中读取这两个参数，输出成两行「应用名：xxx」「版本：xxx」。\n2.2写出 ServletConfig 的四个常用方法名，每个用一句话说明作用（提示：取名称、按名字取一个参数、取所有参数名、取上下文）。\n任务 3　ServletContext\n本任务是全站范围的配置与共享，重点体会「一份配置、所有 Servlet 都能读到」。\n3.1在 web.xml 里配置两个全局参数：company 为「太原理工大学人工智能学院」，contact 为「xxx@example.com」。在 InfoServlet 中读取并输出成两行。要求通过 ServletContext 读取。\n3.2在 src/main/webapp/WEB-INF/books.txt 中写入三行书名（每行一本）。编写代码读出这个文件并输出全部内容，要求用 ServletContext 的 getResourceAsStream 获取输入流，按 UTF-8 读取，输出到页面的 <pre> 中。\n3.3编写 CountServlet，映射到 /book/count，用 ServletContext 的 setAttribute 与 getAttribute 实现「全站访问计数」：第一次访问显示 1，之后每访问一次加 1。\n任务 4　综合辨析\n用一张表格对比 ServletConfig 与 ServletContext，至少包含五行：作用范围、配置位置、获取方式、能配几个参数、典型用途。",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《第三章 servlet知识点练习》第1题",
    "score": 100.0,
    "referenceUnavailable": true
  },
  {
    "id": 5,
    "cat": "第三章 servlet知识点练习",
    "type": "code",
    "q": "作业说明\n上一版已经把「校园二手书」的骨架搭好：能响应请求、能读配置、能在全站共享数据。这一版要让它真正能用——做检索、详情、表单回显、封面图和书单导出。建议直接在 v1 的工程上改，包名仍用 com.campus.book。新写的类放在同一个包下。\n     提交内容\n源码+截图（保存成一个word）\n任务 1　请求行与路径\n本任务要求亲手把一条 URL 拆成七个值。\n编写 DetailServlet，映射到 /book/detail，只处理 GET。在页面中输出一张两列的 HTML 表格，左列写方法名，右列写该方法的返回值，共七行：请求方法、协议版本、完整 URL、URI、项目名、Servlet 路径、查询串。要求每个值都来自 HttpServletRequest 的对应方法。\n任务 2　请求头\n在 DetailServlet 中读取 User-Agent，判断当前是手机还是电脑访问，在页面上输出「你正在用手机访问」或「你正在用电脑访问」。要求先判断读到的值是否为 null，为 null 时输出「未知设备」，不得让页面报错。\n任务 3　请求参数\n3.1编写 SearchServlet，映射到 /book/search，接收两个参数：keyword（关键字）与 type（类别）。页面上输出「搜索：xxx，类别：yyy」；任一参数为空或没传时，对应位置显示「全部」。\n3.2在检索页加一个复选框组 tag。用 getParameterValues 取出全部选中值并输出；再用 getParameterMap 遍历输出所有参数的键和值。\n五、任务 4　编码\n编写 EchoServlet，映射到 /book/echo，配一个 POST 表单，提交中文书名后原样回显。要求：请求体编码、响应内容类型与字符集都设对；若还要支持 GET 提交中文，说明需要在哪里额外配置。指出 setCharacterEncoding 必须写在哪一步之前。\n六、任务 5　响应状态行与响应头\n5.1编写 StatusServlet，映射到 /book/status，接收 code 参数：传 404 时用 sendError(404)；传 500 时用 sendError(500, \"服务器内部错误\")；传其他数字时用 setStatus 设置该状态码，并正常输出「状态码 = xxx」。最后用两句话说明 sendError 与 setStatus 的区别。\n5.2在 SearchServlet 中加响应头：用 setHeader 设置 X-App: campus-book 与 X-Version: 2.0；再用 addHeader 追加两次 X-Tag，值分别为 book 与 search。回答：X-Tag 在面板里是几个值？\n5.3编写 RefreshServlet，映射到 /book/refresh，让浏览器 3 秒后自动回到欢迎页，页面上先显示「3 秒后返回欢迎页……」。然后用 F12 观察并回答：这 3 秒内服务器收到第二次请求了吗？\n七、任务 6　响应体：两个流\n编写 CoverServlet，映射到 /book/cover，把 WEB-INF/cover.png 这张图片输出给浏览器，让 <img src=\".../book/cover\"> 能正常显示。要求内容类型设置正确，使用字节流输出。回答：这里为什么不能用 getWriter()？",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《第三章 servlet知识点练习》第2题",
    "score": 100.0,
    "referenceUnavailable": true
  },
  {
    "id": 6,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "关于会话,下列说法正确的是( )",
    "answer": 0,
    "explain": "会话是“打开浏览器访问应用→关闭浏览器”的全过程,期间可以包含多次请求与响应;一次请求与响应只是会话中的一环。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第1题",
    "score": 2.0,
    "options": [
      "一次会话指用户打开浏览器访问某个应用,到关闭浏览器的整个过程",
      "会话就是一次 HTTP 请求与响应",
      "会话数据一定保存在服务器内存中",
      "会话必须由用户手动创建"
    ]
  },
  {
    "id": 7,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "HTTP 协议被称为无状态协议,其含义是( )",
    "answer": 1,
    "explain": "无状态指协议本身不记录上下文,每个请求都是独立的一问一答,因此才需要额外的会话技术来跨请求保存数据。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第2题",
    "score": 2.0,
    "options": [
      "服务器不能同时处理多个请求",
      "每次请求相互独立,服务器不会自动保留上一次请求的信息",
      "请求必须携带 Cookie 才能被处理",
      "响应内容不能被浏览器缓存"
    ]
  },
  {
    "id": 8,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "Cookie 的数据保存在( )",
    "answer": 2,
    "explain": "Cookie 属于客户端会话技术,数据由浏览器按照域名和路径保存在本地。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第3题",
    "score": 2.0,
    "options": [
      "服务器内存",
      "服务器硬盘",
      "浏览器端",
      "数据库"
    ]
  },
  {
    "id": 9,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "服务器把 Cookie 发送给浏览器,使用的是( )",
    "answer": 0,
    "explain": "下发靠响应头 Set-Cookie,回传靠请求头 Cookie,这是两个方向相反的动作。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第4题",
    "score": 2.0,
    "options": [
      "响应头 Set-Cookie",
      "请求头 Cookie",
      "响应体",
      "URL 参数"
    ]
  },
  {
    "id": 10,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "下列 setMaxAge 的取值中,能让 Cookie 在关闭浏览器后仍然有效的是( )",
    "answer": 2,
    "explain": "正数表示持久 Cookie,单位是秒;负数(默认 -1)为会话级 Cookie,关闭浏览器即失效;0 表示让浏览器删除该 Cookie。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第5题",
    "score": 2.0,
    "options": [
      "-1",
      "0",
      "3600",
      "-100"
    ]
  },
  {
    "id": 11,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "调用 cookie.setMaxAge(0) 的作用是( )",
    "answer": 1,
    "explain": "Max-Age=0 表示立即过期,浏览器会把它删掉;注意删除时 path 必须与当初写入时一致,否则删不掉。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第6题",
    "score": 2.0,
    "options": [
      "让该 Cookie 永久有效",
      "让该 Cookie 立即过期,效果等同于删除",
      "把该 Cookie 的值设为 0",
      "禁止浏览器发送该 Cookie"
    ]
  },
  {
    "id": 12,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "在 /chapter04/cookie 路径下写入一条未设置 path 的 Cookie,下列说法正确的是( )",
    "answer": 1,
    "explain": "不设置 path 时默认取当前请求的路径,只有该路径及其子路径的请求才会携带它;要让整个应用都能访问应调用 setPath(“/”)。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第7题",
    "score": 2.0,
    "options": [
      "整个应用下的所有路径都能读到",
      "只有该路径及其子路径能读到",
      "任意站点的任意路径都能读到",
      "浏览器不会保存它"
    ]
  },
  {
    "id": 13,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "调用 request.getCookies() 时,若浏览器没有携带任何 Cookie,返回的是( )",
    "answer": 1,
    "explain": "返回 null 而不是空数组,因此遍历前必须先判空,否则会抛 NullPointerException。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第8题",
    "score": 2.0,
    "options": [
      "长度为 0 的数组",
      "null",
      "空字符串",
      "抛出 IllegalStateException"
    ]
  },
  {
    "id": 14,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "Session 的数据保存在( )",
    "answer": 1,
    "explain": "Session 是服务器端会话技术,数据保存在服务器;浏览器手里只有一个 JSESSIONID。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第9题",
    "score": 2.0,
    "options": [
      "浏览器的 Cookie 中",
      "服务器内存中的 HttpSession 对象里",
      "请求头中",
      "URL 中"
    ]
  },
  {
    "id": 15,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "single",
    "q": "判断用户是否已登录时,获取 Session 最合适的写法是( )",
    "answer": 2,
    "explain": "getSession() 等价于 getSession(true),不存在时会新建一个空 Session,于是“session 永远不为 null”,未登录用户也能通过检查;getSession(false) 在不存在时返回 null,适合做登录校验。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第10题",
    "score": 2.0,
    "options": [
      "request.getSession()",
      "request.getSession(true)",
      "request.getSession(false)",
      "new HttpSession()"
    ]
  },
  {
    "id": 16,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "multi",
    "q": "下列关于 Cookie 的说法,正确的有( )",
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explain": "四项都正确。正因为用户可以查看和修改,Cookie 不适合保存余额、权限等敏感数据。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第11题",
    "score": 3.0,
    "options": [
      "Cookie 由服务器创建,由浏览器保存",
      "Cookie 的值只能是字符串",
      "浏览器每次请求会自动携带路径匹配的 Cookie",
      "Cookie 中的数据用户可以查看和修改"
    ]
  },
  {
    "id": 17,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "multi",
    "q": "下列关于 Session 的说法,正确的有( )",
    "answer": [
      0,
      1,
      2
    ],
    "explain": "D 错误。关闭浏览器只是丢失了 JSESSIONID(它是会话级 Cookie),服务器上的 Session 对象仍然存在,直到超时才销毁。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第12题",
    "score": 3.0,
    "options": [
      "Session 的数据存储在服务器端",
      "通常情况下一个浏览器对应一个 Session 对象",
      "Session 中可以保存任意 Java 对象",
      "浏览器关闭后,服务器上对应的 Session 对象立即被销毁"
    ]
  },
  {
    "id": 18,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "multi",
    "q": "关于 Cookie 与 Session 的区别,正确的有( )",
    "answer": [
      0,
      1,
      2
    ],
    "explain": "D 错误。Session 依赖 Cookie 传递 JSESSIONID;浏览器禁用 Cookie 时需要配合 URL 重写才能维持会话。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第13题",
    "score": 3.0,
    "options": [
      "Cookie 数据存放在客户端,Session 数据存放在服务器端",
      "Cookie 只能保存字符串,Session 可以保存任意对象",
      "Session 的安全性通常高于 Cookie",
      "Session 完全不需要浏览器支持 Cookie"
    ]
  },
  {
    "id": 19,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "multi",
    "q": "下列情况可能导致“在另一个页面读不到刚写入的 Cookie”的有( )",
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explain": "路径不匹配、浏览器禁用、会话级 Cookie 随浏览器关闭而失效,都会造成读不到。排查时先看请求头里到底有没有该 Cookie。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第14题",
    "score": 3.0,
    "options": [
      "写入时没有设置 setPath(“/”)",
      "两个 Servlet 的访问路径不在同一路径下",
      "浏览器禁用了 Cookie",
      "写入的是会话级 Cookie,且期间完全关闭过浏览器"
    ]
  },
  {
    "id": 20,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "multi",
    "q": "会话技术可以用于实现( )",
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explain": "只要数据需要跨请求保留,就属于会话技术要解决的问题。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第15题",
    "score": 3.0,
    "options": [
      "保持用户登录状态",
      "购物车",
      "多步骤表单填写过程中的数据暂存",
      "记住用户名等个性化设置"
    ]
  },
  {
    "id": 21,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "judge",
    "q": "Cookie 的 value 可以直接保存中文,不需要做任何处理。( )",
    "answer": 1,
    "explain": "Cookie 的 name 和 value 只支持 ASCII 字符,中文需先用 URLEncoder.encode 编码,读取时再用 URLDecoder.decode 解码。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第16题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 22,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "judge",
    "q": "关闭浏览器后,服务器端对应的 Session 对象会立即销毁。( )",
    "answer": 1,
    "explain": "关闭浏览器丢失的是 JSESSIONID,服务器上的 Session 对象仍在,直到超过不活动时间才会销毁。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第17题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 23,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "judge",
    "q": "在同一个域名、同一路径下写入同名 Cookie,后写入的会覆盖先写入的。( )",
    "answer": 0,
    "explain": "所以“修改一条 Cookie”的正确做法是用同名再写一次,而不是去“找到它再改”。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第18题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 24,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "judge",
    "q": "调用 session.invalidate() 之后,该 Session 中保存的所有属性都将失效。( )",
    "answer": 0,
    "explain": "invalidate 使整个 Session 作废,其中的属性自然一并失效;这正是退出登录应当使用的方法。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第19题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 25,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "judge",
    "q": "只要服务器上还存在该 Session 对象,用户重新打开浏览器后就一定能找回原来的登录状态。( )",
    "answer": 1,
    "explain": "浏览器重开后 JSESSIONID 已丢失(它是会话级 Cookie),新请求无法与旧 Session 关联,服务器只会当成新会话。",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第20题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 26,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "fill",
    "q": "服务器通过响应头[填空1]把 Cookie 发送给浏览器,浏览器之后通过请求头[填空2]把 Cookie 回传给服务器。",
    "answer": "Set-Cookie；Cookie",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第21题",
    "score": 4.0,
    "blanks": [
      [
        "Set-Cookie"
      ],
      [
        "Cookie"
      ]
    ]
  },
  {
    "id": 27,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "fill",
    "q": "Cookie 的 name 和 value 都只能保存[填空1]类型的数据,不能直接保存中文。",
    "answer": "字符串",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第22题",
    "score": 2.0,
    "blanks": [
      [
        "字符串"
      ]
    ]
  },
  {
    "id": 28,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "fill",
    "q": "服务器为每个会话分配的唯一标识是[填空1],它通过 Cookie 发送给浏览器。",
    "answer": "JSESSIONID",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第23题",
    "score": 2.0,
    "blanks": [
      [
        "JSESSIONID",
        "Session ID"
      ]
    ],
    "accept": [
      "Session ID"
    ]
  },
  {
    "id": 29,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "fill",
    "q": "要使当前会话立即失效(例如用户点击退出登录),应调用 HttpSession 的[填空1]方法。",
    "answer": "invalidate",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第24题",
    "score": 2.0,
    "blanks": [
      [
        "invalidate"
      ]
    ]
  },
  {
    "id": 30,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "fill",
    "q": "Tomcat 中 Session 的默认不活动超时时间是[填空1]分钟,即两次请求的最大间隔。",
    "answer": "30",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第25题",
    "score": 2.0,
    "blanks": [
      [
        "30"
      ]
    ]
  },
  {
    "id": 31,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "short",
    "q": "简述 Cookie 的工作流程。",
    "answer": "① 浏览器向服务器发送请求;② 服务器创建 Cookie 对象,并通过响应头 Set-Cookie 将其发送给浏览器;③ 浏览器按照域名和路径把 Cookie 保存在本地;④ 之后浏览器每次请求,都会通过请求头 Cookie 自动携带路径匹配的 Cookie;⑤ 服务器通过 request.getCookies() 取得 Cookie 数组,遍历后按名称读取所需的值。整个过程中服务器并不“记得”自己发过什么,它只认浏览器带回来的内容。",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第26题",
    "score": 14.0
  },
  {
    "id": 32,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "short",
    "q": "简述 getSession() 与 getSession(false) 的区别,并说明在判断用户是否登录时应使用哪一个,为什么。",
    "answer": "getSession() 等价于 getSession(true),当前请求没有对应 Session 时会新建一个并返回;getSession(false) 在没有对应 Session 时返回 null,不会新建。判断是否登录应使用 getSession(false),并且还要继续判断 getAttribute(“user”) 是否为 null:因为若使用 getSession(),一个从未登录过的用户也会得到一个新建的空 Session,此时“session != null”恒成立,未登录用户就能直接进入受保护页面。",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第27题",
    "score": 14.0
  },
  {
    "id": 33,
    "cat": "第4章 会话及会话技术 测试题",
    "type": "code",
    "q": "某系统要求:登录成功后访问 /index 显示欢迎信息;未登录访问 /index 必须跳回登录页;点击退出后再访问 /index 仍应被拦截。请说明你会用什么技术保存登录状态、三个关键步骤分别怎么写,并解释为什么不用 Cookie 保存密码。",
    "answer": "使用 Session 保存登录状态,敏感数据不落在客户端。① 登录成功:调用 request.getSession() 取得会话,执行 session.setAttribute(“user”, username),然后用 response.sendRedirect 重定向到 /index;② 访问校验:HttpSession s = request.getSession(false),若 s == null 或 s.getAttribute(“user”) == null,则 response.sendRedirect(“login.html”) 并 return;③ 退出登录:调用 session.invalidate() 使整个会话作废,再重定向回登录页。之所以不用 Cookie 保存密码:Cookie 保存在用户自己的机器上,明文可见、可以被用户修改,也存在被窃取的风险;而 Session 数据保留在服务器端,客户端只有一个 JSESSIONID,安全性更高。",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第28题",
    "score": 14.0
  },
  {
    "id": 34,
    "cat": "数据库编程",
    "type": "single",
    "q": "下列关于 JDBC 的说法,正确的是( )",
    "answer": 0,
    "explain": "JDBC 是规范(一组接口),java.sql 在 JDK 里;真正做事的是各厂商的驱动 jar,如 mysql-connector-j。见第 6、10 页。",
    "source": "雨课堂作业《数据库编程》第1题",
    "score": 2.0,
    "options": [
      "JDBC 只规定接口和调用规范,具体实现由各数据库厂商的驱动提供",
      "JDBC 是一套现成实现,Sun/Oracle 已经为所有数据库写好了驱动",
      "使用 JDBC 需要单独引入 java.sql 的 jar 包",
      "JDBC 只能访问 MySQL 数据库"
    ]
  },
  {
    "id": 35,
    "cat": "数据库编程",
    "type": "single",
    "q": "Class.forName(\"com.mysql.cj.jdbc.Driver\"); 这一行的主要作用是( )",
    "answer": 2,
    "explain": "Class.forName 通过类加载触发驱动类的静态块完成注册;真正建连接是 DriverManager.getConnection(...)。见第 16 页。",
    "source": "雨课堂作业《数据库编程》第2题",
    "score": 2.0,
    "options": [
      "直接创建一个 Connection 对象",
      "建立到 MySQL 服务器的 TCP 连接",
      "加载驱动类,触发其静态代码块把驱动实例注册进 DriverManager",
      "预编译下一条要执行的 SQL"
    ]
  },
  {
    "id": 36,
    "cat": "数据库编程",
    "type": "single",
    "q": "下列类型中,不是 JDBC 接口的是( )",
    "answer": 3,
    "explain": "DriverManager 是 java.sql 里的类(工厂类);Connection、Statement、ResultSet 都是接口,实现类在驱动 jar 里。见第 11 页。",
    "source": "雨课堂作业《数据库编程》第3题",
    "score": 2.0,
    "options": [
      "Connection",
      "Statement",
      "ResultSet",
      "DriverManager"
    ]
  },
  {
    "id": 37,
    "cat": "数据库编程",
    "type": "single",
    "q": "关于 PreparedStatement,下列说法错误的是( )",
    "answer": 3,
    "explain": "PreparedStatement 的 executeQuery() 没有参数,SQL 已在 prepareStatement(sql) 时给出;带 SQL 参数的是 Statement。见第 20 页。",
    "source": "雨课堂作业《数据库编程》第4题",
    "score": 2.0,
    "options": [
      "SQL 中用 ? 占位,setXxx 的下标从 1 开始",
      "SQL 的结构在 prepareStatement() 时已经确定,参数只作为值传入",
      "executeUpdate() 返回的是受影响行数(int)",
      "ps.executeQuery(\"SELECT * FROM clothes\") 可以把 SQL 作为参数传入"
    ]
  },
  {
    "id": 38,
    "cat": "数据库编程",
    "type": "single",
    "q": "关于 ResultSet,下列说法正确的是( )",
    "answer": 2,
    "explain": "游标初始在 before first;第一次 next() 才到第 1 行;列序号从 1 开始;getXxx 的参数是列名或序号。见第 21 页。",
    "source": "雨课堂作业《数据库编程》第5题",
    "score": 2.0,
    "options": [
      "游标创建时就在第一行,可以直接调用 getString()",
      "按列序号取值从 0 开始,如 rs.getString(0)",
      "next() 把游标向下移动一行,有数据返回 true;第一次调用后游标才到第 1 行",
      "getInt(\"id\") 中的 \"id\" 是列的序号"
    ]
  },
  {
    "id": 39,
    "cat": "数据库编程",
    "type": "single",
    "q": "SQL 注入产生的根源是( )",
    "answer": 0,
    "explain": "输入里的单引号提前闭合了字符串,OR 条件变成语法的一部分;PreparedStatement 不做关键字过滤,而是让值只当“数据”。见第 20、39 页。",
    "source": "雨课堂作业《数据库编程》第6题",
    "score": 2.0,
    "options": [
      "把用户输入直接拼接进 SQL 字符串,输入中的引号和 OR 改变了 SQL 结构",
      "只要把输入里的单引号替换成两个单引号,拼接就绝对安全",
      "PreparedStatement 安全是因为它把 SQL 关键字全部过滤掉了",
      "SQL 注入只可能发生在登录功能中"
    ]
  },
  {
    "id": 40,
    "cat": "数据库编程",
    "type": "single",
    "q": "关于连接池,下列说法正确的是( )",
    "answer": 1,
    "explain": "池化后 close() 的语义是归还;池子只管连接,不管 SQL 写得好不好。忘记 close,maxActive 用完后新请求会等 maxWait 再超时。见第 46、47、55 页。",
    "source": "雨课堂作业《数据库编程》第7题",
    "score": 2.0,
    "options": [
      "连接池会自动帮我们生成 SQL,DAO 不用写 SQL",
      "池化模式下 conn.close() 是把连接归还给池;若忘记归还,池会被借空,后续 getConnection() 可能等待超时",
      "用了连接池,慢 SQL 也会变快",
      "池化模式下 conn.close() 会物理断开 TCP 连接,下次用还得重新建连"
    ]
  },
  {
    "id": 41,
    "cat": "数据库编程",
    "type": "single",
    "q": "用 conn.setAutoCommit() 开启事务后,正确的处理是( )",
    "answer": 3,
    "explain": "setAutoCommit(false) 之后必须显式 commit;中途出错要 rollback,否则已执行的语句只留在事务里且可能占着锁;关连接时未提交的事务不会变成提交。见第 18 页。",
    "source": "雨课堂作业《数据库编程》第8题",
    "score": 2.0,
    "options": [
      "每条 SQL 执行后会自动提交,不需要 commit()",
      "只要把连接关闭,未提交的事务会自动提交",
      "rollback() 只能撤销 SELECT 查询",
      "所有语句成功后调用 commit(),catch 中调用 rollback(),资源在 finally 或 try-with-resources 中释放"
    ]
  },
  {
    "id": 42,
    "cat": "数据库编程",
    "type": "single",
    "q": "执行 SELECT COUNT(*) FROM clothes 并只取一个统计值时,最合适的 Handler 是( )",
    "answer": 3,
    "explain": "ScalarHandler 取单个值,COUNT(*) 返回 Long;要一列用 ColumnListHandler,要对象列表用 BeanListHandler。见第 62 页。",
    "source": "雨课堂作业《数据库编程》第9题",
    "score": 2.0,
    "options": [
      "ArrayHandler",
      "BeanListHandler",
      "ColumnListHandler",
      "ScalarHandler"
    ]
  },
  {
    "id": 43,
    "cat": "数据库编程",
    "type": "single",
    "q": "关于 DbUtils 的 QueryRunner,说法正确的是( )",
    "answer": 0,
    "explain": "new QueryRunner(DataSource) 后由它借还连接;query 查、update 增删改都行;SQL 仍由你写。见第 58、63 页。",
    "source": "雨课堂作业《数据库编程》第10题",
    "score": 2.0,
    "options": [
      "用 DataSource 构造后,连接的借还由它负责;你只提供 SQL、参数和 Handler",
      "它会自动生成 SQL,DAO 不需要写 SQL",
      "它只能用来查询,不能做增删改",
      "它必须配合 Statement 字符串拼接使用"
    ]
  },
  {
    "id": 44,
    "cat": "数据库编程",
    "type": "fill",
    "q": "JDBC 访问数据库的六个步骤:加载驱动 → [填空1] → 创建执行对象 → 执行 SQL → [填空2] → 释放资源。",
    "answer": "获取连接；处理结果",
    "explain": "① 获取连接(Connection) ② 处理结果(处理结果集) 六步完整顺序:加载驱动 → 获取连接 → 创建执行对象 → 执行 SQL → 处理结果 → 释放资源。见第 26 页。",
    "source": "雨课堂作业《数据库编程》第11题",
    "score": 2.0,
    "blanks": [
      [
        "获取连接"
      ],
      [
        "处理结果"
      ]
    ]
  },
  {
    "id": 45,
    "cat": "数据库编程",
    "type": "fill",
    "q": "JDBC URL jdbc:mysql://localhost:3306/clothes 中,3306 是[填空1],clothes 是[填空2]。",
    "answer": "端口；数据库名",
    "explain": "URL 拆开:jdbc:mysql(协议 + 子协议)→ localhost(主机)→ 3306(端口)→ clothes(库名)。见第 27 页。",
    "source": "雨课堂作业《数据库编程》第12题",
    "score": 2.0,
    "blanks": [
      [
        "端口"
      ],
      [
        "数据库名"
      ]
    ]
  },
  {
    "id": 46,
    "cat": "数据库编程",
    "type": "fill",
    "q": "执行 SELECT * FROM clothes WHERE id = ? 时,给该占位符传入整数 5 应调用 ps.[填空1](1, 5);这条 SQL 中一共有[填空2]个占位符。",
    "answer": "setInt；1",
    "explain": "id 是整型,所以用 setInt;占位符下标从 1 开始,? 的个数 = setXxx 的调用次数。见第 20 页。",
    "source": "雨课堂作业《数据库编程》第13题",
    "score": 2.0,
    "blanks": [
      [
        "setInt"
      ],
      [
        "1"
      ]
    ]
  },
  {
    "id": 47,
    "cat": "数据库编程",
    "type": "fill",
    "q": "用 Connection 管理事务:关闭自动提交调用 conn.setAutoCommit([填空1]);全部成功后调用 conn.[填空2]();出现异常在 catch 中调用 conn.rollback()。",
    "answer": "false；commit",
    "explain": "setAutoCommit(false) 开启事务;commit() 提交;catch 里 rollback() 回滚并释放锁。见第 18 页。",
    "source": "雨课堂作业《数据库编程》第14题",
    "score": 2.0,
    "blanks": [
      [
        "false"
      ],
      [
        "commit"
      ]
    ]
  },
  {
    "id": 48,
    "cat": "数据库编程",
    "type": "fill",
    "q": "防止 SQL 注入的根本做法是:SQL 中先用[填空1]占位,再把用户输入通过 setXxx 单独传入,而不是把输入[填空2]进 SQL 字符串里。",
    "answer": "?；拼接",
    "explain": "结构预先编译固定,值只作为数据填入占位符;用 Statement 拼字符串就是注入的入口。见第 20、39 页。",
    "source": "雨课堂作业《数据库编程》第15题",
    "score": 2.0,
    "blanks": [
      [
        "?"
      ],
      [
        "拼接"
      ]
    ]
  },
  {
    "id": 49,
    "cat": "数据库编程",
    "type": "judge",
    "q": "Class.forName(\"com.mysql.cj.jdbc.Driver\") 的作用是加载驱动类并触发其中的注册逻辑,它本身不会建立数据库连接。( )",
    "answer": 0,
    "explain": "它只负责“让 DriverManager 认识这个驱动”,建连接的是 getConnection()。见第 16 页。",
    "source": "雨课堂作业《数据库编程》第16题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 50,
    "cat": "数据库编程",
    "type": "judge",
    "q": "PreparedStatement 能防 SQL 注入,是因为它把输入中的单引号、OR 之类的危险字符都过滤掉了。( )",
    "answer": 1,
    "explain": "它不做关键字过滤;而是把 SQL 结构预先编译固定,setXxx 传入的值只作为数据填进占位符。见第 20、39 页。",
    "source": "雨课堂作业《数据库编程》第17题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 51,
    "cat": "数据库编程",
    "type": "judge",
    "q": "JDBC 连接默认处于自动提交模式;在这种模式下执行一条 UPDATE 后即使不调用 commit(),修改也已经生效。( )",
    "answer": 0,
    "explain": "默认 autoCommit=true,每条语句执行完自动提交;setAutoCommit(false) 之后才需要自己 commit()。见第 18 页。",
    "source": "雨课堂作业《数据库编程》第18题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 52,
    "cat": "数据库编程",
    "type": "judge",
    "q": "查询操作应调用 executeUpdate(),它返回 ResultSet。( )",
    "answer": 1,
    "explain": "查询用 executeQuery() 返回 ResultSet;增删改用 executeUpdate() 返回受影响行数 int。见第 19、28 页。",
    "source": "雨课堂作业《数据库编程》第19题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 53,
    "cat": "数据库编程",
    "type": "judge",
    "q": "在连接池模式下,conn.close() 会物理断开 TCP 连接,所以每次 getConnection() 都要重新建连。( )",
    "answer": 1,
    "explain": "池化模式下 close() 是把连接归还给池,供下次复用;物理建连只在池初始化或扩容时发生。见第 46、47 页。",
    "source": "雨课堂作业《数据库编程》第20题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 54,
    "cat": "数据库编程",
    "type": "judge",
    "q": "try-with-resources 可以自动关闭资源,要求资源实现 AutoCloseable(或 Closeable);多个资源按声明的逆序关闭。( )",
    "answer": 0,
    "explain": "括号里声明的资源离开 try 时按逆序自动关闭,不需要写 finally。见第 30 页。",
    "source": "雨课堂作业《数据库编程》第21题",
    "score": 2.0,
    "options": [
      "对",
      "错"
    ]
  },
  {
    "id": 55,
    "cat": "数据库编程",
    "type": "code",
    "q": "已知查询语句为 SELECT * FROM clothes WHERE name = '输入',若用户输入为 ' OR '1'='1':(1)写出拼接后的 SQL,并说明为什么结果会变成整张表;(2)写出 PreparedStatement 的写法,并说明它为什么能防住注入。",
    "answer": "拼接后:SELECT * FROM clothes WHERE name = '' OR '1'='1'。输入里的单引号提前闭合了字符串,name = '' 为假但 OR '1'='1' 恒真,整个 WHERE 恒真,于是整张表的所有行都被返回。写法:String sql = \"SELECT * FROM clothes WHERE name = ?\"; PreparedStatement ps = conn.prepareStatement(sql); ps.setString(1, name); ResultSet rs = ps.executeQuery(); 原理:带 ? 的 SQL 在 prepareStatement 时已经编译、结构固定;setString 传入的内容只被当成一个字符串“值”填进占位符,不再被当作 SQL 语法解析。哪怕输入里带引号和 OR,也只是在找名字恰为该串的行(通常 0 行),注入失效。给分点:写出拼接结果并解释恒真 2 分;PreparedStatement 写法 1 分;原理 1 分(关键词:预编译/结构固定、只当值不当语法)。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第22题",
    "score": 8.0
  },
  {
    "id": 56,
    "cat": "数据库编程",
    "type": "short",
    "q": "在 finally 中关闭 rs / ps / conn 时,为什么每一处都要先判空,并且按 rs → ps → conn 的顺序?try-with-resources 相比这种写法有哪些改进?",
    "answer": "判空:如果前面某一步失败,后面的对象可能还是 null(例如 getConnection 抛异常时 ps、rs 都未创建);不判空直接 close 会抛 NullPointerException,还可能盖掉真正的异常。逆序:后创建的对象依赖前面的对象(rs 依赖 ps、ps 依赖 conn),所以先关 rs,再关 ps,最后关 conn——与打开顺序相反。每个 close 还要各自 try-catch,防止第一个 close 异常导致后面两个关不上。try-with-resources:在 try 的括号里声明资源,离开 try 时按声明逆序自动关闭,不需要 finally、判空和逐处 try-catch,也不会漏;关闭时的异常会挂在主异常上(suppressed),不吞异常。前提是资源实现 AutoCloseable(或 Closeable)。给分点:判空原因 1 分;逆序原因 1 分;try-with-resources 改进(自动关闭/逆序/不吞异常)2 分。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第23题",
    "score": 8.0
  },
  {
    "id": 57,
    "cat": "数据库编程",
    "type": "code",
    "q": "阅读下面的代码和表格,回答问题。\npublic List<Clothes> findExpensive(double minPrice) throws SQLException {\n    List<Clothes> list = new ArrayList<>();\n    String sql = \"SELECT id, name, style, price FROM clothes \"\n               + \"WHERE price > ? ORDER BY price DESC\";\n    try (Connection conn = JDBCUtils.getConnection();\n         PreparedStatement ps = conn.____①____(sql)) {\n        ps.____②____(1, minPrice);\n        try (ResultSet rs = ps.____③____()) {\n            while (rs.____④____()) {\n                Clothes c = new Clothes();\n                c.setId(rs.getInt(1));\n                c.setName(rs.getString(2));\n                c.setStyle(rs.getString(3));\n                c.setPrice(rs.getDouble(4));\n                list.add(c);\n            }\n        }\n    }\n    return list;\n}\n调用:List<Clothes> result = findExpensive(100.0);\n已知 clothes 表数据如下:id=1,name=冲锋衣,style=户外,price=199.0;id=2,name=短袖,style=休闲,price=89.0;id=3,name=登山裤,style=户外,price=159.0;id=4,name=羽绒服,style=冬季,price=300.0\n① 补全四处代码。(4 分)\n② 写出 result 中服装的先后顺序,写 name 即可。(2 分)\n③ 写出自动关闭的资源及关闭顺序。(1 分)\n④ 如果没有价格大于 100.0 的记录,第一次调用 rs.next() 返回什么?(1 分)",
    "answer": "① prepareStatement;setDouble;executeQuery;next(每空 1 分,共 4 分)。② 羽绒服 → 冲锋衣 → 登山裤(2 分)。③ rs → ps → conn(1 分)。④ false(1 分)。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第24题",
    "score": 8.0
  },
  {
    "id": 58,
    "cat": "数据库编程",
    "type": "code",
    "q": "用 DbUtils 补全下面的代码,每空填一种 ResultSetHandler 实现类。(8 分)\nQueryRunner qr = new QueryRunner(JDBCUtils.getDataSource());\n// (1) 按 id 查一条记录\nClothes c = qr.query(\"SELECT * FROM clothes WHERE id = ?\",\n        new ________<>(Clothes.class), id);\n// (2) 按风格查多条记录\nList<Clothes> list = qr.query(\"SELECT * FROM clothes WHERE style = ?\",\n        new ________<>(Clothes.class), style);\n// (3) 只要全部服装的名称这一列\nList\n【整理备注】平台接口返回的题面在末尾“List”处截断；此处照录，未自行补写。",
    "answer": "(1) BeanHandler(查不到返回 null)。(2) BeanListHandler(查不到返回空 List)。(3) ColumnListHandler(参数 \"name\" 是列名)。(4) ScalarHandler(取单值,返回 Long)。每空 2 分,共 8 分。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第25题",
    "score": 8.0
  },
  {
    "id": 59,
    "cat": "数据库编程",
    "type": "code",
    "q": "按 id 查询一条服装记录并返回 Clothes 对象,查不到返回 null。要求:使用 PreparedStatement、try-with-resources,按列名取值封装。(8 分)",
    "answer": "参考代码:public Clothes findById(int id) throws SQLException {\n    String sql = \"SELECT * FROM clothes WHERE id = ?\";\n    try (Connection conn = JDBCUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql)) {\n        ps.setInt(1, id);\n        try (ResultSet rs = ps.executeQuery()) {\n            if (rs.next()) {\n                Clothes c = new Clothes();\n                c.setId(rs.getInt(\"id\"));\n                c.setName(rs.getString(\"name\"));\n                c.setStyle(rs.getString(\"style\"));\n                c.setPrice(rs.getDouble(\"price\"));\n                return c;\n            }\n        }\n    }\n    return null;\n}\n说明:用 if (rs.next()):按主键查询最多只有一行,if 表达“最多取一次”;while 虽然也能执行,但会让人误以为可能有多行。查不到时 if 不进入,走到 return null。\n评分要点:SQL 用 ? 占位(1 分);try-with-resources 取连接/创建 ps/执行查询(2 分);setInt(1, id)(1 分);if (rs.next()) 与按列名取 4 列并封装(3 分);查不到返回 null(1 分)。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第26题",
    "score": 8.0
  },
  {
    "id": 60,
    "cat": "数据库编程",
    "type": "code",
    "q": "用 DbUtils 的 QueryRunner 完成:(1)查询指定 style 的全部服装,返回 List<Clothes>;(2)按 id 删除一条记录并打印删除了几行。(8 分)",
    "answer": "参考代码:QueryRunner qr = new QueryRunner(JDBCUtils.getDataSource());\n// (1) 查指定风格的全部服装\nList<Clothes> list = qr.query(\n        \"SELECT * FROM clothes WHERE style = ?\",\n        new BeanListHandler<>(Clothes.class), style);\n// (2) 按 id 删除一条记录,并打印删除了几行\nint rows = qr.update(\"DELETE FROM clothes WHERE id = ?\", id);\nSystem.out.println(\"删除了 \" + rows + \" 行\");\n(1)(3 分)QueryRunner 用 JDBCUtils.getDataSource() 构造,顺序:?占位 → set 参数 → 选 BeanListHandler → 拿到 List。\n(2)(3 分)增删改用 update(sql, params),返回受影响行数 int;不需要自己关连接和 ResultSet。\n(3)(2 分)省掉:借连接/还连接、关闭资源、ResultSet 遍历与逐列 setXxx 的手工映射;没省:SQL 仍要自己写、列名/表名要写对、Handler 要按返回类型选、SQL 的性能和分页等方言仍由你负责。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第27题",
    "score": 8.0
  },
  {
    "id": 61,
    "cat": "综合练习",
    "type": "code",
    "q": "【图片题】原题截图如下。图中文字：“AI 编程任务：服装数据后台管理；请扫描二维码，查看任务的具体实现过程。”\n二维码目标：https://ewm.proedu.com.cn/previewPdf/1892095155691094018",
    "answer": "平台未提供文字版参考答案。截图中的二维码指向17页《AI 编程任务：服装数据后台管理》任务详解（含实现步骤与完整代码）。\n二维码链接：https://ewm.proedu.com.cn/previewPdf/1892095155691094018",
    "explain": "图片题。点击原题截图可查看大图；二维码指向17页《AI 编程任务：服装数据后台管理》任务详解。",
    "source": "雨课堂作业《综合练习》第1题（教材截图题）",
    "score": 10.0,
    "referenceUnavailable": true,
    "images": [
      "./images/comprehensive-practice.jpg"
    ],
    "imageAlt": "综合练习原题截图：AI编程任务——服装数据后台管理（含二维码）"
  }
];
