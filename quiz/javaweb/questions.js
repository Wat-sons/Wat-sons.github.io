const BASE_QUESTIONS = [
  {
    "id": 1,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "网页程序设计中，运行下面的 JavaScript 代码，则对话框中将显示（） 。\n<script language=\"javascript\">var x=3;var y=2;var z=(x+2)/y;alert(z);</script>",
    "options": [
      "2",
      "2.5",
      "5",
      "16"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章选择第1题"
  },
  {
    "id": 2,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "下面选项中，设置字号大小书写正确的是（ ）。",
    "options": [
      "{ font-size: 24px; }",
      "{ font: 24px; }",
      "{ fontSize: 24px; }",
      "{ size: 24px; }"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章选择第2题"
  },
  {
    "id": 3,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "下列选项中，不属于表单标记<form>常用属性的是（） 。",
    "options": [
      "action",
      "size",
      "method",
      "name"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章选择第3题；同题见《Web系统和技术-作业1与答案》第08题"
  },
  {
    "id": 4,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "下列代码中，哪个正确定义了JavaScript函数？（）",
    "options": [
      "function (a, b) {return a * b;}",
      "function myDemo(a, b) {return a * b};",
      "var x = function (a, b) {return a * b;}",
      "var x = function myDemo(a, b) {return a * b};"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章选择第4题"
  },
  {
    "id": 5,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "下列选项中，用来设置单元格背景颜色的是（） 。",
    "options": [
      "width",
      "bgcolor",
      "rowspan",
      "colspan"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章选择第5题"
  },
  {
    "id": 6,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "认真阅读下面代码，并按要求进行作答。\ntxt1=\"What a very\";txt2=\"nice day\";txt3=txt1+txt2;\n根据上述代码，txt3的运算结果是（）。",
    "options": [
      "What a verynice day",
      "What a very nice day",
      "What a very",
      "nice day"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章选择第6题"
  },
  {
    "id": 7,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "下列 HTML 代码中，能够在表格中实现“跨 2 行、跨 3 列”的单元格是（）",
    "options": [
      "<td rowspan=\"3\" colspan=\"2\">",
      "<td rowspan=\"2\" colspan=\"3\">",
      "<td colspan=\"2\">",
      "<td span=\"2,3\">"
    ],
    "answer": 1,
    "explain": "rowspan=\"2\" 跨 2 行，colspan=\"3\" 跨 3 列。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第1题"
  },
  {
    "id": 8,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "页面中有 <p id=\"tip\" class=\"note\">提示</p>，同时存在以下 CSS 规则：p { color: red; }、.note { color: green; }、#tip { color: blue; }。文字最终显示的颜色是（）",
    "options": [
      "红色",
      "绿色",
      "蓝色",
      "黑色"
    ],
    "answer": 2,
    "explain": "ID 选择器 #tip 的优先级高于类选择器和元素选择器，因此显示蓝色。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第2题"
  },
  {
    "id": 9,
    "cat": "第1章 网页开发基础",
    "type": "single",
    "q": "在 JavaScript 中，下列操作属于 BOM 的是（）",
    "options": [
      "document.getElementById(\"box\")",
      "element.innerHTML = \"hello\"",
      "window.location.href = \"login.html\"",
      "element.addEventListener(\"click\", fn)"
    ],
    "answer": 2,
    "explain": "window.location 属于 BOM；其余为 DOM 操作。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第3题"
  },
  {
    "id": 10,
    "cat": "第1章 网页开发基础",
    "type": "judge",
    "q": "调用事件处理程序主要分为在JavaScript中调用和在HTML中调用两种。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章判断第1题"
  },
  {
    "id": 11,
    "cat": "第1章 网页开发基础",
    "type": "judge",
    "q": "链入式是使用频率最高，也最实用的CSS样式表，它将HTML代码与CSS代码分离为两个或多个文件，实现了结构和表现的完全分离。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章判断第2题"
  },
  {
    "id": 12,
    "cat": "第1章 网页开发基础",
    "type": "judge",
    "q": "在JavaScript中，函数名是不区分大小写的。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章判断第3题"
  },
  {
    "id": 13,
    "cat": "第1章 网页开发基础",
    "type": "judge",
    "q": "通过对<tr>标记应用属性，可以对表格中的某一个单元格进行控制。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章判断第4题"
  },
  {
    "id": 14,
    "cat": "第1章 网页开发基础",
    "type": "judge",
    "q": "在表格中，<td>标记用于定义单元格，且必须嵌套在<tr></tr>标记中。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章判断第5题"
  },
  {
    "id": 15,
    "cat": "第1章 网页开发基础",
    "type": "judge",
    "q": "HTML 中 <span> 是行内元素，不会独占一行；<div> 是块级元素，通常会独占一行。",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "span 是行内元素，div 是块级元素。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(1)题"
  },
  {
    "id": 16,
    "cat": "第1章 网页开发基础",
    "type": "judge",
    "q": "CSS 中，元素内联样式（style 属性）的优先级高于 ID 选择器规则（不考虑 !important）。",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "内联样式优先级高于 ID 选择器规则（未使用 !important 时）。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(2)题"
  },
  {
    "id": 17,
    "cat": "第1章 网页开发基础",
    "type": "judge",
    "q": "JavaScript 中，用 const 声明的常量不能再重新赋值，但它引用的数组、对象内部属性仍然可以修改。",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "const 禁止重新绑定，但不会冻结对象或数组的内部属性。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(3)题"
  },
  {
    "id": 18,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "HTML中文译为____，主要作用是通过HTML标签对网页中的文本、图片、声音等内容进行描述。",
    "answer": "超文本标记语言",
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章填空第1题"
  },
  {
    "id": 19,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "表单主要由3部分组成，分别是表单控件、提示信息和____。",
    "answer": "表单域",
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章填空第2题"
  },
  {
    "id": 20,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "CSS中文译为____，用于控制网页样式并允许将样式信息与网页内容分离的一种标签性语言。",
    "answer": "层叠样式表",
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章填空第3题"
  },
  {
    "id": 21,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "____是Web中一种功能强大的脚本语言，常用来为网页添加各式各样的动态功能，它不需要进行编译，直接嵌入在HTML页面中，就可以把静态的页面转变成支持用户交互并响应事件的动态页面。",
    "answer": "JavaScript",
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章填空第4题"
  },
  {
    "id": 22,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "<img />标签表示一个图像信息，它有一个必须要指定的____属性，用来指定图片路径。",
    "answer": "src",
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章填空第5题；同题见《Web系统和技术-作业1与答案》第11题"
  },
  {
    "id": 23,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "____是指将JavaScript代码写在一个单独的文件中，一般使用“js”作为文件的扩展名，在HTML文件中使用<script>标签进行引入JavaScript文件。",
    "answer": "外链式",
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章填空第6题"
  },
  {
    "id": 24,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "表格中用于定义表头单元格的标签是____。",
    "answer": "th",
    "accept": [
      "<th>",
      "th标签",
      "<th></th>"
    ],
    "explain": "th 标签用于定义表头单元格。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第16题（第1空）"
  },
  {
    "id": 25,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "要让一个单元格横向跨 2 列，应使用____属性。",
    "answer": "colspan",
    "accept": [
      "colspan属性"
    ],
    "explain": "colspan 用于设置单元格横跨的列数。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第16题（第2空）"
  },
  {
    "id": 26,
    "cat": "第1章 网页开发基础",
    "type": "fill",
    "q": "在 JavaScript 中，声明块级作用域且可以重新赋值的变量应使用____关键字。",
    "answer": "let",
    "explain": "let 声明的变量具有块级作用域且可以重新赋值。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第17题（第1空）"
  },
  {
    "id": 27,
    "cat": "第1章 网页开发基础",
    "type": "short",
    "q": "简述如何将单独的CSS文件引入到HTML页面中。",
    "answer": "可以使用外链式引入CSS文件。链入式可以将所有的样式放在一个或多个以.css为扩展名的外部样式\n表文件中，通过<link />标记将外部样式表文件链接到HTML文档中。<link />标记需要放在<head>头\n部标记中，并且必须指定<link />标记的三个属性:\nhref：定义所链接外部样式表文件的URL。\ntype：定义所链接文档的类型，在这里需要指定为“text/css”，表示链接的外部文件为CSS样式表。\nrel：定义当前文档与被链接文档之间的关系，在这里需要指定为“stylesheet”，表示被链接的文档是一\n个样式表文件。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章简答第1题"
  },
  {
    "id": 28,
    "cat": "第1章 网页开发基础",
    "type": "short",
    "q": "请描述HTML文档中注释标记的作用。",
    "answer": "如果需要在 HTML文档中添加一些便于阅读和理解但又不需要显示在页面中的注释文字，就需要使\n用注释标记。应用注释标记方便查找、对比及理解代码。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第1章简答第2题"
  },
  {
    "id": 29,
    "cat": "第1章 网页开发基础",
    "type": "code",
    "q": "阅读下面的 HTML 与 JavaScript 代码，回答问题。\n<p id=\"msg\">欢迎</p>\n<button id=\"btn\">开始</button>\n<script>\n  var total = 0;\n  for (let i = 1; i <= 5; i++) {\n    if (i % 2 === 0) continue;\n    total += i;\n  }\n  function join(a, b) {\n    return a + \"：\" + (b * 2);\n  }\n  document.getElementById(\"btn\").onclick = function () {\n    document.getElementById(\"msg\").innerHTML = join(\"结果\", total);\n    window.setTimeout(function () {\n      document.getElementById(\"msg\").innerHTML += \"（完成）\";\n    }, 500);\n  };\n  var arr = [\"cv\", \"nlp\", \"asr\"]\u003b\n  console.log(arr.indexOf(\"nlp\"));\n  console.log(\"Java Web\".substring(0, 4));\n  console.log(typeof total);\n</script>\n\n（1）点击“开始”按钮后，#msg 元素立即显示什么？500 毫秒后显示什么？\n（2）控制台依次输出哪三行内容？\n（3）代码中用到了哪些 DOM 操作、BOM 对象与事件绑定方式？\n（4）循环结束后，在循环外访问变量 i 会怎样？若把 let i 改为 var i，循环结束后 i 的值是多少？",
    "answer": "（1）立即显示“结果：18”；500 毫秒后显示“结果：18（完成）”。\n（2）控制台依次输出：\n1\nJava\nnumber\n（3）DOM 操作：document.getElementById() 获取元素，innerHTML 修改元素内容；BOM 对象：window（及 window.setTimeout()）；事件绑定方式：通过 DOM 对象的 onclick 属性绑定点击事件处理函数。\n（4）在循环外访问 i 会抛出 ReferenceError，因为 let 声明的 i 只作用于 for 循环的块级作用域；若改为 var i，循环结束后 i 的值为 6。",
    "explain": "评分要点：奇数累加得 9，join 对 b 乘以 2；字符串 substring(0,4) 取到 Java；区分 let 的块级作用域与 var 的函数作用域。",
    "source": "《第1～5章、第9章阶段综合练习》代码阅读与分析题第28题"
  },
  {
    "id": 30,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "安装tomcat成功后，要修改tomcat端口，要修改的文件是（）",
    "options": [
      "tomcat/bin/startup.bat文件",
      "tomcat/conf/server.xml",
      "tomcat/conf/web.xml",
      "以上都不是"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章选择第1题；同题见《Web系统和技术-作业1与答案》第03题"
  },
  {
    "id": 31,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "下列选项中，启动Tomcat的命令startup.bat，放在哪个目录中（）",
    "options": [
      "bin",
      "lib",
      "webapps",
      "work"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章选择第2题；同题见《Web系统和技术-作业1与答案》第04题"
  },
  {
    "id": 32,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "关于配置Path环境变量的路径写法，正确的是（）",
    "options": [
      "\"%JAVA_HOME%bin;\"",
      "\"%JAVA_HOME%\\bin;",
      "\"%JAVA_HOME%\\bin\"",
      "以上都不是"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章选择第3题"
  },
  {
    "id": 33,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "下面XML文档声明的格式中，正确的是（）",
    "options": [
      "<?xml version=\"1.0\" encoding=\"GBK\" ?>",
      "<?xml version=\"1.0\" encoding=\"GBK\" !>",
      "<!xml version=\"1.0\" encoding=\"GBK\" !>",
      "<! --xml version=\"1.0\" encoding=\"GBK\" --!>"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章选择第4题；同题见《Web系统和技术-作业1与答案》第05题"
  },
  {
    "id": 34,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "下列关于XML的描述中，正确的是（）",
    "options": [
      "所有的XML元素都必须是小写的",
      "所有XML元素都必须正确地关闭",
      "所有XML文档都必须有DTD",
      "以上说法都正确"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章选择第5题"
  },
  {
    "id": 35,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "下列选择中，哪个响应头能够使客户端访问服务器资源时采用下载窗口打开？（）",
    "options": [
      "Content-Disposition",
      "Content-Type",
      "Content-Encoding",
      "Disposition"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章选择第1题"
  },
  {
    "id": 36,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "Refresh能够使客户端不断刷新，其刷新的时间单位是（）",
    "options": [
      "毫秒",
      "分钟",
      "秒",
      "纳秒"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章选择第2题；同题见《Web系统和技术-作业1与答案》第06题"
  },
  {
    "id": 37,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "下面选项中，哪个头字段用于通知客户端获取请求文档的新地址？（）",
    "options": [
      "Accept",
      "Accept-Range",
      "Accept-Location",
      "Location"
    ],
    "answer": 3,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章选择第3题"
  },
  {
    "id": 38,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "下面选项中，表示服务器错误的状态码是（）",
    "options": [
      "200",
      "404",
      "304",
      "500"
    ],
    "answer": 3,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章选择第4题；同题见《Web系统和技术-作业1与答案》第07题"
  },
  {
    "id": 39,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "下面选项中，可以实现浏览器重定向的状态码是（）",
    "options": [
      "100",
      "200",
      "302",
      "304"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章选择第5题"
  },
  {
    "id": 40,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "HTTP 响应报文的状态行 HTTP/1.1 302 Found 表示（）",
    "options": [
      "请求成功，资源已返回",
      "请求的资源不存在",
      "资源临时重定向，浏览器会向 Location 指定的地址发起新请求",
      "服务器内部发生错误"
    ],
    "answer": 2,
    "explain": "302 Found 表示临时重定向，浏览器会根据 Location 重新请求。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第4题"
  },
  {
    "id": 41,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "下列关于 Maven 仓库与依赖的说法，正确的是（）",
    "options": [
      "Maven 每次构建都必须联网从中央仓库下载全部依赖",
      "本地仓库是企业搭建在局域网中的私有仓库，需要配置远程地址",
      "Maven 查找依赖时优先使用本地仓库，本地没有时再从远程仓库下载",
      "<scope>provided</scope> 的依赖会被打包进 war 包的 WEB-INF/lib 目录"
    ],
    "answer": 2,
    "explain": "Maven 先查本地仓库，再查远程仓库；provided 依赖不会打进 war。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第5题"
  },
  {
    "id": 42,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "single",
    "q": "关于 XML 及其约束，下列说法正确的是（）",
    "options": [
      "XML 文档只能包含元素，不能包含属性",
      "DTD 和 XML Schema 都可以约束 XML 文档的元素结构与属性",
      "HTML 与 XML 都允许用户自定义任意标签",
      "DTD 文件本身必须符合 XML 语法，并且必须写 XML 声明"
    ],
    "answer": 1,
    "explain": "DTD 和 XML Schema 都可以约束 XML 文档的元素结构与属性。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第6题"
  },
  {
    "id": 43,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "在命名XML元素时，元素是不区分大小写的。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章判断第1题"
  },
  {
    "id": 44,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "在XML声明中必须包含version属性，且该属性必须放在XML声明中其他属性之前。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章判断第2题"
  },
  {
    "id": 45,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "B/S架构中，浏览器并不是直接与数据库服务器建立连接，而是通过Web服务器与数据库服务器需要建立连接。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章判断第3题"
  },
  {
    "id": 46,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "Tomcat服务器默认的端口号是8080。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章判断第4题"
  },
  {
    "id": 47,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "Tomcat的webapps目录是Web应用程序的主要发布目录，通常将要发布的应用程序放到这个目录下。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章判断第5题"
  },
  {
    "id": 48,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "在HTTP消息中，所有消息都是可见的。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章判断第1题"
  },
  {
    "id": 49,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "POST比GET请求方式更安全。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章判断第2题"
  },
  {
    "id": 50,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "客户端向服务器请求服务时，请求方式只有GET、POST两种。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章判断第3题"
  },
  {
    "id": 51,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "HTTP响应状态行包括：HTTP版本、一个表示成功或错误的整数代码（状态码）和对状态码进行描述的文本信息3个部分。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章判断第4题"
  },
  {
    "id": 52,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "Location头字段用于通知客户端获取请求文档的新地址，其值为一个使用绝对路径的URL地址。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章判断第5题"
  },
  {
    "id": 53,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "B/S 架构的客户端只需要浏览器，系统升级维护主要在服务器端完成，因此相比 C/S 架构更便于跨平台部署与升级。",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "B/S 架构客户端只需浏览器，升级维护集中在服务器端。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(4)题"
  },
  {
    "id": 54,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "judge",
    "q": "Maven 的中央仓库是企业在局域网中搭建的私有仓库，需要开发者在 pom.xml 中配置其地址。",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "中央仓库是 Maven 公共远程仓库，企业内网搭建的是私服/远程仓库。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(5)题"
  },
  {
    "id": 55,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "XML称为____，用于提供数据描述格式，适用于不同应用程序之间的数据交换，而且这种交换不以预先定义的一组数据结构为前提，增强了可扩展性。",
    "answer": "可扩展标记语言",
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章填空第1题"
  },
  {
    "id": 56,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "XML文档中有且仅有一个顶层元素，称为文档元素或____。",
    "answer": "根元素",
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章填空第2题"
  },
  {
    "id": 57,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "在XML声明中，可以通过standalone属性来声明这个文档是否为独立的文档。默认情况下，standalone属性的值为____。",
    "answer": "no",
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章填空第3题"
  },
  {
    "id": 58,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "在DTD中定义元素的属性时，____是最常用的一种属性类型，表明属性类型是字符数据，与#PCDATA相同。",
    "answer": "CDATA",
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章填空第4题"
  },
  {
    "id": 59,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "Tomcat的端口号可在其安装目录下的____文件夹下的server.xml文件中配置。",
    "answer": "conf",
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章填空第5题"
  },
  {
    "id": 60,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "HTTP即____协议，它是一种请求/响应式的协议。",
    "answer": "超文本传输",
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章填空第1题"
  },
  {
    "id": 61,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "在HTTP协议中，一个完整的请求消息是由请求行、____和实体内容三部分组成。",
    "answer": "请求头",
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章填空第2题"
  },
  {
    "id": 62,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "HTTP请求消息的请求行的构成，包括____、资源路径以及所使用的HTTP协议版本。",
    "answer": "请求方式",
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章填空第3题"
  },
  {
    "id": 63,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "HTTP专门用于定义浏览器与____之间交换数据的过程以及数据本身的格式。",
    "answer": "服务器",
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章填空第4题"
  },
  {
    "id": 64,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "Accept-Encoding头字段可以使用gzip和____这两种最常见的数据编码格式。",
    "answer": "compress",
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章填空第5题"
  },
  {
    "id": 65,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "HTTP 协议有____特点，指协议对于事务处理没有记忆能力。",
    "answer": "无状态",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第12题"
  },
  {
    "id": 66,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "在 Tomcat 解压后的目录结构中，____是 Web 应用程序的发布目录。",
    "answer": "webapps",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第13题"
  },
  {
    "id": 67,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "Tomcat 的默认端口号是____。",
    "answer": "8080",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第14题"
  },
  {
    "id": 68,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "fill",
    "q": "HTTP 响应报文由状态行、响应头和____三部分组成。",
    "answer": "响应体",
    "accept": [
      "响应正文",
      "实体内容",
      "响应消息体"
    ],
    "explain": "响应报文由状态行、响应头、响应体组成。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第18题（第1空）"
  },
  {
    "id": 69,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "short",
    "q": "请列举出Tomcat安装目录下的子目录，并对其进行简要说明。",
    "answer": "Tomcat安装目录中包含一系列的子目录，这些子目录分别用于存放不同功能的文件，\n这些子目录具体如下。\n（1） bin：用于存放 Tomcat的可执行文件和脚本文件（扩展名为 bat的文件） ，如\ntomcat8.exe、startup.ba。\n（2） conf：用于存放Tomcat的各种配置文件，如web.xml、server.xml。\n（3） lib：用于存放Tomcat服务器和所有Web应用程序需要访问的JAR文件。\n（4） logs：用于存放Tomcat的日志文件。\n（5） temp：用于存放Tomcat运行时产生的临时文件。\n（6） webapps：Web应用程序的主要发布目录，通常将要发布的应用程序放到这个\n目录下。\n（7） work：Tomcat的工作目录，JSP编译生成的Servlet源文件和字节码文件放到这\n个目录下。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章简答第1题"
  },
  {
    "id": 70,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "short",
    "q": "开发时经常需要修改项目的访问路径，请简述如何在IDEA的Tomcat配置中修改项\n目访问路径。",
    "answer": "如果想要修改项目访问路径，可以在IDEA的Tomcat配置的【Run/Debug Configuration】\n窗口，单击Deployment选项，在【Application context】文本框进行修改。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第2章简答第2题"
  },
  {
    "id": 71,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "short",
    "q": "简述 POST请求和 GET请求有什么不同？（至少 2点）",
    "answer": "(1) POST传输数据大小无限制\n由于 GET请求方式是通过请求参数传递数据的， 所以最多可传递2KB的数据。 而POST\n请求方式是通过实体内容传递数据的，因此可以传递数据的大小没有限制。\n(2) POST比 GET请求方式更安全\n由于 GET请求方式的参数信息都会在 URL地址栏明文显示，而POST请求方式传递的参数\n信息隐藏在实体内容中，用户是看不到的，所以 POST比 GET请求方式更安全。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章简答第1题"
  },
  {
    "id": 72,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "short",
    "q": "简述 5种 Web开发的常见状态码及含义？",
    "answer": "（1）200\n表示服务器成功的表示服务器成功处理了客户端的请求。客户端的请求成功，响应消息\n返回正常的请求结果。\n（2）302\n表示请求的资源临时从不同的 URI响应请求，但请求者应继续使用原有位置来进行以\n后的请求。例如，在请求重定向中，临时URI应该是响应的 Location头字段所指向的资源。\n（3）304\n状态码 304表示客户端缓存的版本是最新的，客户端应该继续使用它。否则，服务器将\n使用状态码 200返回所请求的文档\n（4）404\n表示服务器找不到请求的资源。\n（5）500\n表示服务器发生错误，无法处理客户端的请求。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第3章简答第2题"
  },
  {
    "id": 73,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "short",
    "q": "阅读 HTTP 与 Tomcat 相关知识，回答问题：\n（1）写出 HTTP 请求报文和响应报文分别由哪三部分组成。\n（2）说明 GET 与 POST 的两种区别，并指出它们各自适用的场景。\n（3）Tomcat 在 Java Web 应用中的主要作用是什么？\n（4）项目上下文路径为 /aiclub，部署到本机 8080 端口，写出访问登录处理路径 /login 的完整 URL。",
    "answer": "（1）请求报文：请求行、请求头（首部）、请求体（实体内容）。响应报文：状态行、响应头（首部）、响应体（实体内容）。\n（2）GET 通常把参数放在 URL 的查询字符串中，参数可见且受 URL 长度限制，适合查询、获取资源；POST 通常把参数放在请求体中，不在 URL 中明文显示，可以提交更多数据，适合提交表单、修改数据等操作。（也可答：GET 可被浏览器缓存、收藏，POST 一般不会；GET 常用于安全幂等的读取，POST 用于会产生副作用的提交。）\n（3）Tomcat 是 Servlet/JSP 容器和 Web 服务器：接收并解析 HTTP 请求，按映射调用 Servlet/JSP，管理 Servlet 生命周期和会话，并把处理结果作为 HTTP 响应返回浏览器。\n（4）http://localhost:8080/aiclub/login",
    "explain": "评分要点：报文三部分各 3 点；GET/POST 区别与适用场景；Tomcat 的容器职责；URL 由协议、主机、端口、上下文路径和 Servlet 路径组成。",
    "source": "《第1～5章、第9章阶段综合练习》简答题第24题"
  },
  {
    "id": 74,
    "cat": "第2章 Web应用构建与部署基础",
    "type": "code",
    "q": "阅读下面的 pom.xml 片段与 XML 配置文件，回答问题。\n\n<!-- pom.xml（节选） -->\n<groupId>com.aiclub</groupId>\n<artifactId>aiclub-model</artifactId>\n<version>1.0-SNAPSHOT</version>\n<packaging>war</packaging>\n<dependency>\n  <groupId>jakarta.servlet</groupId>\n  <artifactId>jakarta.servlet-api</artifactId>\n  <version>6.0.0</version>\n  <scope>provided</scope>\n</dependency>\n<build><finalName>aiclub</finalName></build>\n\n<!-- config/task-types.xml -->\n<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<!DOCTYPE task-types [\n  <!ELEMENT task-types (task+)>\n  <!ELEMENT task (#PCDATA)>\n  <!ATTLIST task code ID #REQUIRED label CDATA #REQUIRED>\n]>\n<task-types>\n  <task code=\"cv\" label=\"图像分类\">图像分类任务</task>\n</task-types>\n\n（1）写出该 Maven 项目的坐标（groupId、artifactId、version）；说明 <packaging> 与 <finalName> 的作用，并指出执行 mvn clean package 后生成的 war 文件路径。\n（2）说明 <scope>provided</scope> 的含义：该依赖最终会不会被打包进 war 包的 WEB-INF/lib 目录？为什么？\n（3）task-types.xml 中的内部 DTD 对文档做了哪些约束？其中 ID 与 #REQUIRED 分别表示什么？",
    "answer": "（1）坐标：groupId=com.aiclub，artifactId=aiclub-model，version=1.0-SNAPSHOT。\n<packaging>war</packaging> 指定项目打包类型为 Web 应用归档（war）；<finalName>aiclub</finalName> 指定构建产物（war 包）的基础名称为 aiclub。执行 mvn clean package 后默认生成 target/aiclub.war。\n（2）provided 表示该依赖在编译、测试时需要，但由运行容器提供，不随应用打包。因此 jakarta.servlet-api 不会被打包进 war 的 WEB-INF/lib 目录。Tomcat 等 Servlet 容器运行时已经提供 Servlet API，所以 scope 设为 provided。\n（3）内部 DTD 规定：根元素 task-types 只能包含一个或多个 task 子元素（task+）；task 元素只能包含文本（#PCDATA），不能包含子元素；每个 task 元素必须包含 code 和 label 两个属性，其中 code 的类型为 ID，label 的类型为 CDATA。ID 表示该属性是全文档唯一的标识符，值必须合法且不能重复；#REQUIRED 表示该属性必须出现（必填）。",
    "explain": "评分要点：Maven 坐标、war 打包、finalName 与 target 目录；provided 的作用范围及不会进入 WEB-INF/lib；DTD 内容模型与 ID/#REQUIRED 的含义。",
    "source": "《第1～5章、第9章阶段综合练习》代码阅读与分析题第29题"
  },
  {
    "id": 75,
    "cat": "第3章 Servlet",
    "type": "single",
    "q": "程序中创建了一个Servlet，该Servlet重写了其父类的doGet()和doPost()方法，那\n么其父类可能是 ()",
    "options": [
      "RequestDispatcher",
      "HttpServletResponse",
      "HttpServletRequest",
      "HttpServlet"
    ],
    "answer": 3,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章选择第1题"
  },
  {
    "id": 76,
    "cat": "第3章 Servlet",
    "type": "single",
    "q": "LoginServlet是一个Servlet类，代码如下\npublic class LoginServlet extends ___________ {\npublic void doGet(HttpServletRequest req, HttpServletResponse resp) throws\nServletException, IOException {\n…\n}\npublic void doPost(HttpServletRequest req, HttpServletResponse resp) throws\nServletException, IOException {\n…\n}\n}在下划线处应填写（）",
    "options": [
      "Servlet",
      "HttpServlet",
      "GenericServlet",
      "Cookie"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章选择第2题；同题见《Web系统和技术-作业1与答案》第01题"
  },
  {
    "id": 77,
    "cat": "第3章 Servlet",
    "type": "single",
    "q": "给定Servlet程序的代码如下所示：\nPublic class Servlet1 extends HttpServlet{\nPublic void doGet(HttpServletRequest request,HttpServletResponse response)\nThrows ServletException IOException{\nSystem.out.println(“get”);\n}\nPublic void doPost(HttpServletRequest request.HttpServletResponse response)\nThrows ServletException,IOException{\nSystem.out.println(“post”);\ndoGet(reauest,response);\n}\n}\n用户在浏览器地址栏中键入正确的请求URL并回车后，在控制台上显示的结果是\n（） 。",
    "options": [
      "get",
      "post",
      "get post",
      "post get"
    ],
    "answer": 0,
    "explain": "原代码有拼写和语法错误，无法直接编译。按题意，地址栏发起 GET 请求，输出 get。",
    "source": "《JavaWeb_章节习题》第4章选择第3题；同题见《Web系统和技术-作业1与答案》第02题"
  },
  {
    "id": 78,
    "cat": "第3章 Servlet",
    "type": "single",
    "q": "HttpServlet类中，用来处理POST请求的方法是（）",
    "options": [
      "doHead",
      "doGet",
      "doPost",
      "doPut"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章选择第4题"
  },
  {
    "id": 79,
    "cat": "第3章 Servlet",
    "type": "single",
    "q": "下面选项中, 用于实现一个Web应用中的所有Servlet共享数据的对象是（）",
    "options": [
      "HttpSession",
      "ServletContext",
      "ServletConfig",
      "ServletRequest"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章选择第5题"
  },
  {
    "id": 80,
    "cat": "第3章 Servlet",
    "type": "single",
    "q": "关于 Servlet 生命周期与 Servlet 实例，下列说法正确的是（）",
    "options": [
      "每次请求到达容器时都会创建一个新的 Servlet 实例",
      "init() 方法会在每次请求前被调用一次",
      "destroy() 方法会在每次响应结束后被调用",
      "容器通常只有一个 Servlet 实例，多个请求由多个线程并发访问该实例"
    ],
    "answer": 3,
    "explain": "Servlet 通常单实例多线程；init()、destroy() 在生命周期中只执行一次。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第7题"
  },
  {
    "id": 81,
    "cat": "第3章 Servlet",
    "type": "single",
    "q": "在 Servlet 中执行 response.sendRedirect(request.getContextPath() + \"/index\");，下列说法正确的是（）",
    "options": [
      "服务器内部把请求转发给 /index，地址栏不变",
      "浏览器收到 302 响应后重新请求 /index，地址栏变为 /index",
      "本次请求的 request 域数据会被 /index 共享",
      "只能重定向到当前 Web 应用内部的资源"
    ],
    "answer": 1,
    "explain": "sendRedirect 是客户端重定向，浏览器会重新请求，地址栏变化且不共享 request 域。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第8题"
  },
  {
    "id": 82,
    "cat": "第3章 Servlet",
    "type": "single",
    "q": "关于 ServletConfig 与 ServletContext，下列说法正确的是（）",
    "options": [
      "每个 Web 应用中有多个 ServletContext 对象",
      "ServletConfig 用于读取整个 Web 应用的 <context-param> 全局参数",
      "ServletContext 可以被所有 Servlet 共享，常用于读取全局参数和保存共享数据",
      "ServletConfig 和 ServletContext 都不能读取 web.xml 中的配置"
    ],
    "answer": 2,
    "explain": "ServletContext 每个 Web 应用只有一个，可被所有 Servlet 共享；ServletConfig 属于单个 Servlet。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第9题"
  },
  {
    "id": 83,
    "cat": "第3章 Servlet",
    "type": "multi",
    "q": "下列选项中，哪些是 servlet 的方法____。",
    "options": [
      "init",
      "getServletname",
      "destroy",
      "service"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第21题"
  },
  {
    "id": 84,
    "cat": "第3章 Servlet",
    "type": "multi",
    "q": "下列选项中，哪些是 request 对象的方法____。",
    "options": [
      "getParameter",
      "getWriter",
      "getServerPort",
      "getContextPath"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第24题"
  },
  {
    "id": 85,
    "cat": "第3章 Servlet",
    "type": "judge",
    "q": "Response对象的getOutputStream()和getWriter()方法可以同时发送响应消息体。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章判断第1题"
  },
  {
    "id": 86,
    "cat": "第3章 Servlet",
    "type": "judge",
    "q": "当Tomcat初始化一个Servlet时， 会将该Servlet的配置信息封装到一个ServletConfig对象中。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章判断第2题"
  },
  {
    "id": 87,
    "cat": "第3章 Servlet",
    "type": "judge",
    "q": "定义@WebServlet 注解时，vlaue或者urlPatterns 通常是必需的，但二者不能共存。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章判断第3题"
  },
  {
    "id": 88,
    "cat": "第3章 Servlet",
    "type": "judge",
    "q": "在Servlet的整个生命周期中，destroy()方法会被调用多次。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章判断第4题"
  },
  {
    "id": 89,
    "cat": "第3章 Servlet",
    "type": "judge",
    "q": "ServletRequest接口的setAttribute()方法用于将一个对象与一个name关联后存储进ServletRequest对象中。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章判断第5题"
  },
  {
    "id": 90,
    "cat": "第3章 Servlet",
    "type": "judge",
    "q": "在 Servlet 中调用 request.getRequestDispatcher(\"/index\").forward(request, response) 后，浏览器地址栏会变为 /index，并且可以转发到外部站点。",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "forward 是服务器内部转发，地址栏不变，也不能转发到外部站点。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(6)题"
  },
  {
    "id": 91,
    "cat": "第3章 Servlet",
    "type": "judge",
    "q": "Servlet 的 service() 方法会在每次请求到达时被调用，并根据请求方式调用 doGet() 或 doPost() 等方法。",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "service() 处理每次请求，并依据请求方法分派到 doGet()/doPost() 等。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(7)题"
  },
  {
    "id": 92,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "如果当前Web资源不想处理请求，RequestDispatcher接口提供了一个forward()方法，该方法可以将当前请求传递给其他Web资源对这些信息进行处理并响应给客户端，这种方式称为____。",
    "answer": "请求转发",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章填空第1题"
  },
  {
    "id": 93,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "Servlet API中，专门用来封装HTTP响应消息的接口是____。",
    "answer": "HttpServletResponse",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章填空第2题"
  },
  {
    "id": 94,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "____指的是Web服务器接收到客户端的请求后，可能由于某些条件限制，不能访问当前请求URL所指向的Web资源，而是指定了一个新的资源路径，让客户端重新发送请求。",
    "answer": "请求重定向",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章填空第3题"
  },
  {
    "id": 95,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "在Servlet开发中，当我们要自定义一个Servlet时， 可以继承____或HttpServlet类。",
    "answer": "GenericServlet",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章填空第4题"
  },
  {
    "id": 96,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "Servlet的配置主要有两种方式，分别是使用web.xml文件来完成配置和使用____注解的方式完成配置。",
    "answer": "@WebServlet",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章填空第5题"
  },
  {
    "id": 97,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "Servlet的生命周期大致可以分为三个阶段，分别是初始化阶段、运行阶段和____。",
    "answer": "销毁阶段",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章填空第6题"
  },
  {
    "id": 98,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "JSP 中使用 response 对象进行重定向的方法是____（只写方法名）。",
    "answer": "sendRedirect",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第18题"
  },
  {
    "id": 99,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "当 Servlet 初始化完成后，会调用____方法（只写方法名）来处理用户的请求。",
    "answer": "service",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第20题"
  },
  {
    "id": 100,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "在 Servlet 中，用于将 Servlet 映射到 /model/add 的注解是____。",
    "answer": "@WebServlet",
    "accept": [
      "WebServlet",
      "@WebServlet注解",
      "WebServlet注解"
    ],
    "explain": "@WebServlet 是 Servlet 3.0+ 的注解映射方式。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第19题（第1空）"
  },
  {
    "id": 101,
    "cat": "第3章 Servlet",
    "type": "fill",
    "q": "实现请求转发的核心代码是 request.getRequestDispatcher(path).____(request, response)。",
    "answer": "forward",
    "explain": "RequestDispatcher.forward() 在服务器内部转发请求。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第19题（第2空）"
  },
  {
    "id": 102,
    "cat": "第3章 Servlet",
    "type": "short",
    "q": "请列举出至少三个HttpServletResponse常用的响应状态码，并说出它们的意义。",
    "answer": "200：表示请求成功\n404：表示没有找到资源\n302：表示临时使用其它资源处理当前请求，但是，之后的请求还应该使用原来的地址\n500：表示服务器内部发生了错误\n505：表示服务器不支持或拒绝支持请求行中给出的HTTP版本\n400：表示客户端发送的请求语法有误",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章简答第1题"
  },
  {
    "id": 103,
    "cat": "第3章 Servlet",
    "type": "short",
    "q": "简述请求转发与重定向的异同？（至少写3点）",
    "answer": "（1）请求转发和重定向都可以实现访问一个资源时转向当前应用资源\n（2）请求转发是一次请求一次响应，而重定向为两次请求两次响应\n（3）一般情况下应该使用请求转发，减少浏览器对服务器的访问，减轻服务器压力\n（4）如果需要改变浏览器的地址栏，或更改浏览器的刷新按钮的功能时需要使用重定\n向",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章简答第2题"
  },
  {
    "id": 104,
    "cat": "第3章 Servlet",
    "type": "short",
    "q": "请求转发与重定向都可以实现页面跳转。请从执行位置、请求次数、地址栏变化、request 域数据是否共享、能否访问外部资源中任选四个方面进行比较，并分别写出核心代码。",
    "answer": "请求转发（forward）：\n· 执行位置：服务器内部，由 RequestDispatcher 完成；\n· 请求次数：一次请求；\n· 地址栏：不变；\n· request 域：同一次请求，数据可以共享；\n· 目标资源：只能转发到当前 Web 应用内部的资源。\n核心代码：request.getRequestDispatcher(\"/target\").forward(request, response);\n\n重定向（redirect）：\n· 执行位置：服务器返回 302 响应，由浏览器重新发起请求；\n· 请求次数：两次请求；\n· 地址栏：变为目标地址；\n· request 域：不是同一次请求，不能共享 request 域数据；\n· 目标资源：可以跳转到外部站点。\n核心代码：response.sendRedirect(request.getContextPath() + \"/target\");",
    "explain": "评分要点：任选四个方面比较并给出结论，同时写出 forward 与 sendRedirect 的核心调用代码。",
    "source": "《第1～5章、第9章阶段综合练习》简答题第25题"
  },
  {
    "id": 105,
    "cat": "第3章 Servlet",
    "type": "code",
    "q": "请按照以下要求设计一个向页面输出中文的类 ChineseServlet。要求如下：\n（1）创建一个 ChineseServlet类，使其继承 HttpServlet类并重写该类的 doGet()方法。\n（2）在 doGet()方法中，使用HttpServletResponse对象的 setContentType()方法将浏览器\n编码改为 utf-8。\n（3）使用 HttpServletResponse对象获取输出流，向浏览器输出“JavaWeb程序设计任务\n教程”的中文字样。",
    "answer": "@WebServlet(name = \"ChineseServlet\",urlPatterns=\"ChineseServlet\")\npublic class ChineseServlet extends HttpServlet {\npublic void doGet(HttpServletRequest request,\nHttpServletResponse response) throws ServletException, IOException {\nString data=\"JavaWeb程序设计任务教程\";\nresponse.setContentType(\"text/html;charset=utf-8\");\nPrintWriter out = response.getWriter();\nout.println(data);\n}\npublic void doPost(HttpServletRequest request,\nHttpServletResponse response) throws ServletException, IOException {\ndoGet(request,response);\n}\n}",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章编程第1题"
  },
  {
    "id": 106,
    "cat": "第3章 Servlet",
    "type": "code",
    "q": "编写一个 Servlet，实现统计网站被访问次数的功能。要求如下。\n（1）新建一个类 ShowTimesServlet继承 HttpServlet，重写 doGet和 doPost方法。\n（2）在 doPost方法中调用 doGet方法，在 doGet方法中实现统计网站被访问次数的功\n能，用户每请求一次 servlet，使访问次数 times加 1。\n（3）获取 ServletContext，通过它的功能记住上一次访问后的次数。",
    "answer": "@WebServlet(name = \"ShowTimesServlet\",urlPatterns=\"ShowTimesServlet\")\npublic class ShowTimesServlet extends HttpServlet {\nprivate static final long serialVersionUID = 1L;\nprotected void doGet(HttpServletRequest req, HttpServletResponse resp)\nthrows ServletException, IOException {\nServletContext context = getServletContext();\nInteger times = (Integer) context.getAttribute(\"times\");\nif (times == null) {\ntimes = new Integer(1);\n} else {\ntimes = new Integer(times.intValue() + 1);\n}\n//设置编码,不然中文会变成乱码\nresp.setContentType(\"text/html;charset=GB2312\");\n//得到输出流对象\nPrintWriter out=resp.getWriter();\nout.println(\"<html><head><title>\");\nout.println(\"页面访问统计\");\nout.println(\"</title></head><body>\");\nout.println(\"当前页面被访问了\");\nout.println(\"<font color=red size=20>\"+times+\"</font>次\");\n//设置属性,将times保存到当前的上下文中\ncontext.setAttribute(\"times\",times);\n}\nprotected void doPost(HttpServletRequest req, HttpServletResponse resp)\nthrows ServletException, IOException {\nthis.doGet(req, resp);\n}\n}",
    "explain": "",
    "source": "《JavaWeb_章节习题》第4章编程第2题"
  },
  {
    "id": 107,
    "cat": "第3章 Servlet",
    "type": "code",
    "q": "阅读下面的 Servlet 代码，回答问题（web.xml 中已配置 <context-param>：siteName=智评，并为该 Servlet 配置了 <init-param>：encoding=UTF-8）。\n\n@WebServlet(\"/account\")\npublic class AccountServlet extends HttpServlet {\n    private String encoding;\n    private String appName;\n    @Override\n    public void init() throws ServletException {\n        encoding = getServletConfig().getInitParameter(\"encoding\");\n        appName = getServletContext().getInitParameter(\"siteName\");\n    }\n    @Override\n    protected void doPost(HttpServletRequest req, HttpServletResponse resp)\n            throws ServletException, IOException {\n        req.setCharacterEncoding(encoding);\n        String name = req.getParameter(\"name\");\n        HttpSession session = req.getSession();\n        session.setAttribute(\"userName\", name);\n        Cookie cookie = new Cookie(\"lastName\",\n                URLEncoder.encode(name, StandardCharsets.UTF_8));\n        cookie.setMaxAge(7 * 24 * 60 * 60);\n        cookie.setPath(req.getContextPath());\n        resp.addCookie(cookie);\n        resp.sendRedirect(req.getContextPath() + \"/welcome\");\n    }\n}\n\n（1）init() 方法在 Servlet 生命周期中执行几次？上述两行代码分别读取 web.xml 中的哪种配置？ServletConfig 与 ServletContext 的作用范围有何不同？\n（2）为什么 req.setCharacterEncoding(encoding) 必须写在 getParameter(\"name\") 之前？\n（3）用户提交 name=小明 后，响应中下发的 Cookie 名称、值（URL 编码后）、有效期（秒）和有效路径分别是什么？若要清除该 Cookie，应如何设置？\n（4）sendRedirect 与请求转发的主要区别是什么？若要在服务器内部把请求交给 /welcome 处理并共享 request 域数据，应改写为哪行代码？",
    "answer": "（1）init() 在 Servlet 的生命周期中只执行一次（创建实例之后、首次处理请求之前）。getServletConfig().getInitParameter(\"encoding\") 读取该 Servlet 自己的 <init-param>（encoding=UTF-8）；getServletContext().getInitParameter(\"siteName\") 读取整个 Web 应用的 <context-param>（siteName=智评）。ServletConfig 是每个 Servlet 实例各自的配置对象，作用范围限于该 Servlet；ServletContext 是整个 Web 应用共享的上下文对象，每个 Web 应用只有一个，可被所有 Servlet 和请求访问。\n（2）getParameter() 第一次读取请求参数时会按当前请求编码解析请求体；解析完成后再调用 setCharacterEncoding() 已经来不及，不会改变已解析的参数。因此必须在 getParameter(\"name\") 之前设置编码。\n（3）Cookie 名称为 lastName；值为 URLEncoder.encode(\"小明\", UTF-8) 的结果 %E5%B0%8F%E6%98%8E；有效期为 7×24×60×60=604800 秒；有效路径为 req.getContextPath() 返回的当前应用上下文路径（若应用上下文为 /aiclub，则为 /aiclub）。\n清除时创建一个同名 Cookie，将 MaxAge 设为 0，并使用相同的 path（必要时还有相同的 domain）调用 resp.addCookie()，例如：\nCookie c = new Cookie(\"lastName\", \"\");\nc.setMaxAge(0);\nc.setPath(req.getContextPath());\nresp.addCookie(c);\n（4）sendRedirect 是客户端重定向：服务器返回 302，浏览器重新发起请求，地址栏会改变，不能共享当前 request 域，可以访问外部资源；请求转发由服务器内部完成，只有一次请求，地址栏不变，可以共享 request 域数据，但只能转发到当前应用内部资源。若要内部转发到 /welcome，应改为：\nreq.getRequestDispatcher(\"/welcome\").forward(req, resp);",
    "explain": "评分要点：init 只执行一次；ServletConfig/ ServletContext 的参数范围；设置请求编码的时机；Cookie 的名称、URL 编码值、604800 秒、上下文路径及同名同路径 MaxAge=0 清除；forward 与 redirect 的区别及转发代码。",
    "source": "《第1～5章、第9章阶段综合练习》代码阅读与分析题第30题"
  },
  {
    "id": 108,
    "cat": "第4章 会话及会话技术",
    "type": "single",
    "q": "下列对于setMaxAge(-1)方法的描述中，正确的是（）",
    "options": [
      "表示通知浏览器保存这个Cookie信息",
      "表示通知浏览器立即删除这个Cookie信息",
      "表示当浏览器关闭时，Cookie信息会被删除",
      "以上说法都是错误的"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章选择第1题"
  },
  {
    "id": 109,
    "cat": "第4章 会话及会话技术",
    "type": "single",
    "q": "Tomcat服务器的默认会话超时时间是（）",
    "options": [
      "30秒",
      "30分钟",
      "30毫秒",
      "30小时"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章选择第2题"
  },
  {
    "id": 110,
    "cat": "第4章 会话及会话技术",
    "type": "single",
    "q": "下面选项中，用于强制使Session对象无效的方法是（）",
    "options": [
      "request. invalidate ();",
      "session. validate ();",
      "response. invalidate ();",
      "session. invalidate ();"
    ],
    "answer": 3,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章选择第3题"
  },
  {
    "id": 111,
    "cat": "第4章 会话及会话技术",
    "type": "single",
    "q": "下面选项中，当存在Session对象直接返回，否则返回null的方法是（）",
    "options": [
      "request.getSession();",
      "request.getSession(true);",
      "request.getSession(false);",
      "response.getSession();"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章选择第4题"
  },
  {
    "id": 112,
    "cat": "第4章 会话及会话技术",
    "type": "single",
    "q": "下列选项中，能够用于获取客户端所有cookie对象的方法是（）",
    "options": [
      "List cookies = request.getCookies();",
      "Cookie[] cookies = request.getCookies();",
      "List cookies = response.getCookies();",
      "Cookie[] cookies = response.getCookies();"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章选择第5题"
  },
  {
    "id": 113,
    "cat": "第4章 会话及会话技术",
    "type": "single",
    "q": "下列关于 Cookie 的说法，正确的是（）",
    "options": [
      "Cookie 数据保存在服务器端内存中",
      "Cookie 只能保存字符串，单个 Cookie 的大小通常不超过 4KB",
      "setMaxAge(0) 表示关闭浏览器后 Cookie 才失效",
      "浏览器不会自动发送 Cookie，需要前端每次都手动添加请求头"
    ],
    "answer": 1,
    "explain": "Cookie 保存在浏览器端，只能保存字符串，单个大小通常不超过 4KB。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第10题"
  },
  {
    "id": 114,
    "cat": "第4章 会话及会话技术",
    "type": "single",
    "q": "下列关于 Session 的说法，正确的是（）",
    "options": [
      "Session 数据保存在浏览器中，服务器不保存会话数据",
      "request.getSession(false) 在没有当前会话时会自动创建一个新会话",
      "调用 session.invalidate() 后，该会话及其保存的属性失效",
      "Session 超时时间只能在 web.xml 中配置，不能在代码中设置"
    ],
    "answer": 2,
    "explain": "invalidate() 使当前会话失效并清除属性；getSession(false) 无会话时返回 null。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第11题"
  },
  {
    "id": 115,
    "cat": "第4章 会话及会话技术",
    "type": "judge",
    "q": "Tomcat容器中如果将元素中的时间值设置成0或一个负数，则表示会话永不超时。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章判断第1题"
  },
  {
    "id": 116,
    "cat": "第4章 会话及会话技术",
    "type": "judge",
    "q": "Session是一种将会话数据保存到服务器端的技术，需要借助Cookie技术来实现。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章判断第2题"
  },
  {
    "id": 117,
    "cat": "第4章 会话及会话技术",
    "type": "judge",
    "q": "Cookie的domain属性是用来指定浏览器访问的域，设置domain属性时严格区分大小写。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章判断第3题"
  },
  {
    "id": 118,
    "cat": "第4章 会话及会话技术",
    "type": "judge",
    "q": "Cookie的path属性设置后，只对当前访问路径所属的目录有效。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章判断第4题"
  },
  {
    "id": 119,
    "cat": "第4章 会话及会话技术",
    "type": "judge",
    "q": "一次会话过程中，只允许客户端与服务器进行一次请求与响应过程。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章判断第5题"
  },
  {
    "id": 120,
    "cat": "第4章 会话及会话技术",
    "type": "judge",
    "q": "Cookie 数据保存在服务器端，Session 数据保存在客户端浏览器中。",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "Cookie 保存在客户端，Session 的数据保存在服务器端，陈述说反了。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(8)题"
  },
  {
    "id": 121,
    "cat": "第4章 会话及会话技术",
    "type": "fill",
    "q": "服务器向客户端发送Cookie时，会在HTTP响应头字段中增加____响应头字段。",
    "answer": "Set-Cookie",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章填空第1题"
  },
  {
    "id": 122,
    "cat": "第4章 会话及会话技术",
    "type": "fill",
    "q": "Web应用中的会话指的是一个客户端（浏览器）与____之间连续发生的一系列请求和响应过程。",
    "answer": "服务器",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章填空第2题"
  },
  {
    "id": 123,
    "cat": "第4章 会话及会话技术",
    "type": "fill",
    "q": "Session相对于Cookie具有更高的安全性，它将关键数据保存在____端。",
    "answer": "服务器",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章填空第3题"
  },
  {
    "id": 124,
    "cat": "第4章 会话及会话技术",
    "type": "fill",
    "q": "在Servlet技术中，提供了两个用于保存会话数据的对象，分别是____和Session。",
    "answer": "Cookie",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章填空第4题"
  },
  {
    "id": 125,
    "cat": "第4章 会话及会话技术",
    "type": "fill",
    "q": "Tomcat容器中会话的有效时间可以在____文件中设置，默认会话过期时间为30分钟。",
    "answer": "web.xml",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章填空第5题"
  },
  {
    "id": 126,
    "cat": "第4章 会话及会话技术",
    "type": "fill",
    "q": "Cookie 调用____方法设置最大存活时间；将其设置为 0 时，浏览器会立即删除该 Cookie。",
    "answer": "setMaxAge",
    "accept": [
      "setMaxAge()",
      "setMaxAge(int)"
    ],
    "explain": "Cookie.setMaxAge() 用于设置 Cookie 的存活时间。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第20题（第1空）"
  },
  {
    "id": 127,
    "cat": "第4章 会话及会话技术",
    "type": "short",
    "q": "简述什么是会话技术？",
    "answer": "会话过程类似于生活中的打电话过程，它指的是一个客户端（浏览器）与Web服务器\n之间连续发生的一系列请求和响应过程。在 Servlet技术中，提供了两个用于保存会话\n数据的对象，分别是 Cookie和 Session。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章简答第1题"
  },
  {
    "id": 128,
    "cat": "第4章 会话及会话技术",
    "type": "short",
    "q": "简述Cookie与Session的区别。（至少写出3点）",
    "answer": "1. Cookie和HttpSession是保存会话相关数据的技术，其中Cookie将信息存储\n在浏览器端是客户端技术，Session将数据保存在服务器端是服务器端技术。\n2. Cookie是基于HTTP协议中的Set-Cookie响应头和Cookie请求头进行工作的。\n3. 默认情况下HttpSession是基于一个名称为JSESSIONID 的特殊Cookie工作\n的。\n4. 浏览器对 Cookie具有严格的限制，一个网站能在浏览器中保存多少Cookie\n是有限制的。\n5. HttpSession默认是基于Cookie运作的。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章简答第2题"
  },
  {
    "id": 129,
    "cat": "第4章 会话及会话技术",
    "type": "short",
    "q": "从存储位置、安全性、数据量与类型、生命周期四个方面比较 Cookie 与 Session，并说明登录状态为什么通常保存在 Session 中而不是直接保存在 Cookie 中。",
    "answer": "Cookie：数据保存在浏览器端；随请求的 Cookie 请求头发送，客户端可见、可被修改，安全性较低；只能保存字符串，单个 Cookie 通常不超过约 4KB，数量和大小有限；可以设置 Max-Age 持久保存，未设置时通常在关闭浏览器后失效。\nSession：数据保存在服务器端；浏览器通常只保存 JSESSIONID 会话标识（默认借助 Cookie 传递），敏感数据不直接暴露给客户端，相对更安全；可以保存对象及复杂、较大的数据，受服务器内存等资源限制；随会话创建，可设置超时时间，调用 invalidate() 可立即失效。\n登录状态通常保存在 Session：用户名、角色等身份信息敏感而且可能较复杂，直接放进 Cookie 容易被查看、篡改或伪造；Session 只把随机会话 ID 交给浏览器，真正的状态保存在服务器端，更容易控制有效期、注销和权限校验。",
    "explain": "评分要点：从四个指定方面比较 Cookie 与 Session，并说明 Session 只暴露会话标识、服务端可控制身份数据的安全性优势。",
    "source": "《第1～5章、第9章阶段综合练习》简答题第26题"
  },
  {
    "id": 130,
    "cat": "第4章 会话及会话技术",
    "type": "code",
    "q": "请按照以下要求设计一个购物车的类PurchaseServlet。\n书籍数据如下：\npublic class Book {\nprivate static final long serialVersionUID = 1L;\nprivate String id;\nprivate String name;\n// getter/setter方法省略\npublic Book(String id, String name) {\nthis.id = id;\nthis.name = name;\n}\n}\npublic class BookDB {\nprivate static Map<String, Book> books = new LinkedHashMap<String, Book>();\nstatic {\nbooks.put(\"1\", new Book(\"1\", \"javaweb开发\"));\nbooks.put(\"2\", new Book(\"2\", \"jdbc开发\"));\nbooks.put(\"3\", new Book(\"3\", \"java基础\"));\nbooks.put(\"4\", new Book(\"4\", \"struts开发\"));\nbooks.put(\"5\", new Book(\"5\", \"spring开发\"));\n}\n// 获得所有的图书\npublic static Collection<Book> getAll() {\nreturn books.values();\n}\n// 根据指定的id获得图书\npublic static Book getBook(String id) {\nreturn books.get(id);\n}\n}\nListBookServlet.java代码：\n@WebServlet(name = \"ListBookServlet\", urlPatterns = \"/ListBookServlet\")\npublic class ListBookServlet extends HttpServlet {\nprivate static final long serialVersionUID = 1L;\npublic void doGet(HttpServletRequest req, HttpServletResponse resp)\nthrows ServletException, IOException {\nresp.setContentType(\"text/html;charset=utf-8\");\nPrintWriter out = resp.getWriter();\nCollection<Book> books = BookDB.getAll();\nout.write(\"本站提供的书籍有：<br>\");\nfor (Book book : books) {\nString url = \"PurchaseServlet?id=\" + book.getId();\nout.write(book.getName() + \"<a href='\" + url\n+ \"'>点击购买</a><br>\");\n}\n}\n}\nBookServlet.java代码：\n@WebServlet(name = \"BookServlet\", urlPatterns = \"/BookServlet\")\npublic class BookServlet extends HttpServlet {\npublic void doGet(HttpServletRequest req, HttpServletResponse resp)\nthrows ServletException, IOException {\nresp.setContentType(\"text/html;charset=utf-8\");\nPrintWriter out = resp.getWriter();\n// 变量cart引用用户的购物车\nList<Book> cart = null;\n// 变量purFlag标记用户是否买过商品\nboolean purFlag = true;\n// 获得用户的session\nHttpSession session = req.getSession(false);\n// 如果session为null，purFlag置为false\nif (session == null) {\npurFlag = false;\n} else {\n// 获得用户购物车\ncart = (List) session.getAttribute(\"cart\");\n// 如果用的购物车为null，purFlag置为false\nif (cart == null) {\npurFlag = false;\n}\n}\n/*\n* 如果purFlag为false，表明用户没有购买蛋糕 重定向到ListServlet页面\n*/\nif (!purFlag) {\nout.write(\"对不起！您还没有购买任何商品！<br>\");\n} else {\n// 否则显示用户购买蛋糕的信息\nout.write(\"您购买的书籍有：<br>\");\ndouble price = 0;\nfor (Book book : cart) {\nout.write(book.getName() + \"<br>\");\n}\n}\n}\n}\n要求如下：\n1) 创建一个PurchaseServlet类， 使其继承HttpServlet类并重写该类的doGet()方法；\n2) 在doGet()方法中，使用request.getSession()实现购物车；\n3) 将session的id保存到cookie中；\n4) 重定向到BookServlet。",
    "answer": "public class PurchaseServlet extends HttpServlet {\npublic void doGet(HttpServletRequest req, HttpServletResponse resp)\nthrows ServletException, IOException {\n// 获得用户购买的商品\nString id = req.getParameter(\"id\");\nif (id == null) {\n// 如果id为null，重定向到ListBookServlet页面\nString url = \"/ListBookServlet\";\nresp.sendRedirect(url);\nreturn;\n}\nBook book = BookDB.getBook(id);\n// 创建或者获得用户的Session对象\nHttpSession session = req.getSession();\n// 从Session对象中获得用户的购物车\nList<Book> cart = (List)session.getAttribute(\"cart\");\nif (cart == null) {\n// 首次购买，为用户创建一个购物车(List集合模拟购物车)\ncart = new ArrayList<Book>();\n// 将购物城存入Session对象\nsession.setAttribute(\"cart\", cart);\n}\n// 将商品放入购物车\ncart.add(book);\n// 创建Cookie存放Session的标识号\nCookie cookie = new Cookie(\"JSESSIONID\", session.getId());\ncookie.setMaxAge(60 * 30);\ncookie.setPath(\"/chapter06\");\nresp.addCookie(cookie);\n// 重定向到购物车页面\nString url = \"BookServlet\";\nresp.sendRedirect(url);\n}\n}",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章编程第1题"
  },
  {
    "id": 131,
    "cat": "第4章 会话及会话技术",
    "type": "code",
    "q": "设计一个类，使用Cookie技术实现显示用户上次访问时间的功能。\n（1）创建一个LastAccessServlet类， 使其继承HttpServlet类并重写该类的doGet()方法。\n（2）在doGet()方法中，使用request.getCookies()得到所有cookie形成的cookie数组，\n并进行遍历。\n（3）如果遍历过程中找到cookie信息中存在lastAccess属性则输出，否则创建cookie\n对象设置值为当前时间并发送给客户端。\n（4）cookie的存活时间为1小时，访问当前应用中的所有资源客户端都回送cookie信\n息。",
    "answer": "LastAccessServlet类的实现代码如下：\npublic class LastAccessServlet extends HttpServlet {\nprivate static final long serialVersionUID = 1L;\npublic void doGet(HttpServletRequest request, HttpServletResponse\nresponse) throws ServletException, IOException {\nresponse.setContentType(\"text/html;charset=utf-8\");\n/*\n* 设定一个 cookie 的name : lastAccessTime 读取客户端发送cookie\n* 获得用户上次的访问时间显示\n*/\nString lastAccessTime = null;\n// 获取所有的cookie，并将这些cookie存放在数组中\nCookie[] cookies = request.getCookies();\nfor (int i = 0; cookies != null && i < cookies.length; i++) {\nif (\"lastAccess\".equals(cookies[i].getName())) {\n// 如果cookie的名称为lastAccess,则获取该cookie的值\nlastAccessTime = cookies[i].getValue();\nbreak;\n}\n}\n// 判断是否存在名称为lastAccess的cookie\nif (lastAccessTime == null) {\nresponse.getWriter().print(\"您是首次访问本站！！！\");\n} else {\nresponse.getWriter().print(\"您上次的访问时间\" + lastAccessTime);\n}\n// 创建cookie,将当前时间作为cookie的值发送给客户端\nCookie cookie = new Cookie(\"lastAccess\", new Date().toLocaleString());\ncookie.setMaxAge(60 * 60);// 保存1小时\n// 访问chapter05下资源时回送cookie\ncookie.setPath(\"/chapter05\");\n// 发送 cookie\nresponse.addCookie(cookie);\n}\n}",
    "explain": "",
    "source": "《JavaWeb_章节习题》第5章编程第2题"
  },
  {
    "id": 132,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "阅读下面代码片段：\n<% out.println(\"first line \"); response.getWriter().write(\"second line \"); %> 当使用浏览器\n访问该jsp页面时会什么结果（）",
    "options": [
      "将上述代码原样输出",
      "first line",
      "先输出first line，再输出second line",
      "先输出second line，再输出first line"
    ],
    "answer": 3,
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章选择第1题"
  },
  {
    "id": 133,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "下面关于 JSP 转发动作的语法格式，书写正确的是（ ）",
    "options": [
      "<jsp:forward file=”relativeURL” />",
      "<jsp:forward path=”relativeURL” />",
      "<jsp:forward page=”relativeURL” />",
      "<%@include file=”relativeURL” />"
    ],
    "answer": 2,
    "explain": "原题干写“动态包含”，但四个选项均为 JSP 转发/指令语法，且所给答案为 C。<jsp:forward page=\"...\"> 是转发动作的语法；动态包含通常写作 <jsp:include page=\"...\">。",
    "source": "《JavaWeb_章节习题》第6章选择第2题"
  },
  {
    "id": 134,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "在JSP中，exception隐式对象所对应的类是（）",
    "options": [
      "java.lang.Exception",
      "java.lang.Throwable",
      "java.lang.ExceptionThrowable",
      "java.lang. ThrowableException"
    ],
    "answer": 1,
    "explain": "JSP 的 exception 隐式对象对应 java.lang.Throwable。所给答案汇编误作 A（java.lang.Exception），这里按 JSP 规范更正为 B。",
    "source": "《JavaWeb_章节习题》第6章选择第3题"
  },
  {
    "id": 135,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "下列是 page指令中的一些属性，其中，用于告知客户端浏览器采用什么文档类型\n的属性是（）",
    "options": [
      "session",
      "contentType",
      "content",
      "isThreadSafe"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章选择第4题"
  },
  {
    "id": 136,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "阅读下列JSP代码片断：\n<% int x=5; %>\n<%! private int m(int a){ return a+1;} %>\n<% x=3; %>\nx=<%=x%>,<%=m(x)%>\n其运行结果是（）",
    "options": [
      "x=3,6",
      "x=3,4",
      "x=5,4",
      "编译错误"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章选择第5题"
  },
  {
    "id": 137,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "阅读下面的类：\npublic class Book {\nprivate double price;\npublic double getPrice() {\nreturn price;\n}\npublic void setPrice(double price) {\nthis.price = price;\n}\n}\n针对以上类，下列说法正确的是（）",
    "options": [
      "符合 JavaBean 规范",
      "方法名命名不对，所以不符合 JavaBean 规范",
      "没有构造方法，所以不符合 JavaBean 规范",
      "以上说法都不对"
    ],
    "answer": 0,
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第09题"
  },
  {
    "id": 138,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "下列对象中，哪一个不是 JSP的内置对象（）.",
    "options": [
      "request",
      "response",
      "session",
      "cookie"
    ],
    "answer": 3,
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第10题"
  },
  {
    "id": 139,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "下列关于 JSP 指令与动作的说法，正确的是（）",
    "options": [
      "include 指令是在请求处理阶段动态包含目标页面",
      "<jsp:forward> 转发后浏览器地址栏会变为目标页面地址",
      "page 指令的 pageEncoding 属性用于指定 JSP 源文件本身的编码",
      "taglib 指令用于导入 Java 类，相当于 Java 的 import 语句"
    ],
    "answer": 2,
    "explain": "pageEncoding 指定 JSP 源文件编码；include 指令是翻译期静态包含，转发不改变地址栏。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第12题"
  },
  {
    "id": 140,
    "cat": "第5章 JSP",
    "type": "single",
    "q": "已知 request 中属性 models 是一个空的 List（不是 null），要判断它是否为空，下列 EL 写法正确的是（）",
    "options": [
      "${empty models}",
      "${models == null}",
      "${models[0] != null}",
      "${models.size > 0}"
    ],
    "answer": 0,
    "explain": "empty 运算符对 null、空集合、空字符串等返回 true。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第13题"
  },
  {
    "id": 141,
    "cat": "第5章 JSP",
    "type": "multi",
    "q": "下列选项中，哪些是 JSP 的内置对象____。",
    "options": [
      "out",
      "application",
      "session",
      "params"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第22题"
  },
  {
    "id": 142,
    "cat": "第5章 JSP",
    "type": "multi",
    "q": "下列选项中，哪些是 page 指令的属性____。",
    "options": [
      "import",
      "contentType",
      "errorPage",
      "isErrorPage"
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第23题"
  },
  {
    "id": 143,
    "cat": "第5章 JSP",
    "type": "judge",
    "q": "JSP隐式对象out可以通过response.getWriter()方式获取，然后再通过println()或者write()方法向页面发送文本内容。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章判断第1题"
  },
  {
    "id": 144,
    "cat": "第5章 JSP",
    "type": "judge",
    "q": "include指令的file属性值必须使用相对路径，这里的相对路径是相对于文件 （file），而不是相对于页面（page）。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章判断第2题"
  },
  {
    "id": 145,
    "cat": "第5章 JSP",
    "type": "judge",
    "q": "include指令用于静态包含一个文件，它的file属性只能取相对路径。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章判断第3题"
  },
  {
    "id": 146,
    "cat": "第5章 JSP",
    "type": "judge",
    "q": "page指令的属性中，所有的属性都只能出现一次，否则会编译失败。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章判断第4题"
  },
  {
    "id": 147,
    "cat": "第5章 JSP",
    "type": "judge",
    "q": "JSP文件与html文件有所不同，它不可以直接在浏览器中运行。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章判断第5题"
  },
  {
    "id": 148,
    "cat": "第5章 JSP",
    "type": "judge",
    "q": "JSP 页面中的 <%-- 注释内容 --%> 属于 JSP 注释，翻译后不会发送到浏览器，查看网页源代码时看不到。",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "JSP 注释 <%-- --%> 不会翻译到 Servlet 输出，也不会出现在网页源代码中。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(9)题"
  },
  {
    "id": 149,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "JSP页面中out对象是用来向____发送文本形式的实体内容。",
    "answer": "客户端",
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章填空第1题"
  },
  {
    "id": 150,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "在JSP页面中，经常需要处理一些异常信息，这时，可以通过____对象来实现。",
    "answer": "exception",
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章填空第2题"
  },
  {
    "id": 151,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "除了RequestDispatcher接口的forward()方法可以实现转发外，还可以通过JSP的____标签来实现转发。",
    "answer": "<jsp:forward>",
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章填空第3题"
  },
  {
    "id": 152,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "JSP脚本元素主要包含三种类型，分别是JSP Scriptlets、声明标识和____。",
    "answer": "JSP表达式",
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章填空第4题"
  },
  {
    "id": 153,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "当用户第一次访问JSP页面时， 该页面都会被JspServlet翻译成一个Servlet源文件，然后将源文件编译为后缀名为____的文件。",
    "answer": ".class",
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章填空第5题"
  },
  {
    "id": 154,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "在 HTML 页面中加入 Java 程序片和____就构成了JSP 页面。",
    "answer": "JSP标签",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第15题"
  },
  {
    "id": 155,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "在“<%”和“%>”之间声明的变量是____变量。",
    "answer": "局部",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第16题"
  },
  {
    "id": 156,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "在 JSP 中，内置对象____封装了用户提交到服务器端的数据。",
    "answer": "request",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第17题"
  },
  {
    "id": 157,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "____动作标记用于在 JSP 页面中加载 JavaBean。",
    "answer": "<jsp:useBean>",
    "explain": "",
    "source": "《Web系统和技术-作业1与答案》第19题"
  },
  {
    "id": 158,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "JSP 的 9 个内置对象中，代表整个 Web 应用、可保存全局共享数据的对象是____。",
    "answer": "application",
    "accept": [
      "application对象",
      "applicationScope"
    ],
    "explain": "application 对应 ServletContext，可在整个 Web 应用内共享数据。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第21题（第1空）"
  },
  {
    "id": 159,
    "cat": "第5章 JSP",
    "type": "fill",
    "q": "EL 中用于判断集合、字符串等是否为空的运算符是____。",
    "answer": "empty",
    "accept": [
      "${empty}",
      "empty运算符"
    ],
    "explain": "empty 运算符可判断 null、空集合、空字符串等。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第21题（第2空）"
  },
  {
    "id": 160,
    "cat": "第5章 JSP",
    "type": "short",
    "q": "简述 JSP的九个隐式对象及它们的作用。",
    "answer": "(1) out：用于页面输出\n(2) request ：得到用户请求信息，\n(3) response ：服务器向客户端回应信息\n(4) config：服务器配置，可以取得初始化参数\n(5) session ：用来保存用户的信息\n(6) application ：所有用户的共享信息\n(7) page ：指当前页面转换后的Servlet类的实例\n(8) pageContext ：JSP的页面容器\n(9) exception ：表示JSP页面所发生的异常，在错误页中才起作用",
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章简答第1题"
  },
  {
    "id": 161,
    "cat": "第5章 JSP",
    "type": "short",
    "q": "回答关于 JSP 的问题：\n（1）简述 JSP 的运行原理。\n（2）说明 JSP 三种脚本元素 <% %>、<%= %>、<%! %> 的作用与区别。\n（3）说明 include 指令与 <jsp:include> 动作的两点区别。",
    "answer": "（1）首次访问 JSP 时，容器中的 JSP 引擎（JspServlet）先把 JSP 翻译为 Servlet 源文件（.java），再编译为 .class 文件并加载、实例化、初始化；之后由生成的 Servlet 的 _jspService() 方法处理请求并输出 HTML 响应。JSP 源文件修改后会重新翻译和编译。\n（2）<% Java 代码 %> 是脚本片段，代码进入生成的 Servlet 的 _jspService() 方法，在每次请求时执行；<%= 表达式 %> 是表达式，计算表达式的值并输出到响应，不能以分号结尾；<%! Java 声明 %> 是声明，用来定义生成的 Servlet 类的成员变量或方法，属于类级别，不会在每次请求时重新声明。\n（3）include 指令 <%@ include file=\"...\" %> 是静态包含，在翻译阶段把目标页面的源码并入当前 JSP，二者一起翻译、编译成一个 Servlet，且不能传参；<jsp:include page=\"...\" /> 是动态包含（动作），在请求处理阶段由容器分别处理并包含目标页面的响应结果，可以向被包含页面传递 <jsp:param> 参数。",
    "explain": "评分要点：JSP 的翻译与编译过程；三种脚本元素的作用、所在位置和执行时机；静态包含与动态包含的区别。",
    "source": "《第1～5章、第9章阶段综合练习》简答题第27题"
  },
  {
    "id": 162,
    "cat": "第5章 JSP",
    "type": "code",
    "q": "已知存在一个time.jsp文件能够显示当前系统时间。请设计一个jsp文件，该文件\n名称为b.jsp，将time.jsp包含在b.jsp文件中，在浏览器访问b.jsp页面时，显示“欢\n迎访问，现在的时间是：+当前时间” 。",
    "answer": "time.jsp代码：\n<%@ page contentType=\"text/html;charset=UTF-8\"%>\n<%@ page import=\"java.util.Date\" %>\n<%@ page import=\"java.text.SimpleDateFormat\" %>\n欢迎访问，现在的时间是：\n<%\nSimpleDateFormat sdf = new SimpleDateFormat(\"yyyy-MM-dd HH:mm:ss\");\nString str = sdf.format(new Date());\n%>\n<%=str%>\nb.jsp代码：\n<%@ page contentType=\"text/html;charset=UTF-8\"%>\n<jsp:include page=\"time.jsp\" flush=\"true\" />",
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章编程第1题"
  },
  {
    "id": 163,
    "cat": "第5章 JSP",
    "type": "code",
    "q": "请使用include标签编写两个JSP页面a.jsp和b.jsp。要求：使用浏览器访问b.jsp，\n在浏览器输出b.jsp页面的内容，等待5秒，再输出a.jsp页面。",
    "answer": "a.jsp代码：\n<%@ page contentType=\"text/html;charset=UTF-8\"%>\n<%Thread.sleep(5000);%>\na.jsp内的中文<br>\nb.jsp代码：\n<%@ page contentType=\"text/html;charset=UTF-8\"%>\nb.jsp内的中文<br>\n<jsp:include page=\"a.jsp\" flush=\"true\" />",
    "explain": "",
    "source": "《JavaWeb_章节习题》第6章编程第2题"
  },
  {
    "id": 164,
    "cat": "第5章 JSP",
    "type": "code",
    "q": "阅读下面的 JSP 页面片段，回答问题。\n\n<%@ page contentType=\"text/html;charset=UTF-8\" pageEncoding=\"UTF-8\" %>\n<%@ taglib prefix=\"c\" uri=\"jakarta.tags.core\" %>\n<%\n  request.setAttribute(\"score\", 92);\n  session.setAttribute(\"score\", 88);\n  application.setAttribute(\"score\", 80);\n  java.util.List<String> list =\n      java.util.Arrays.asList(\"cv\", \"nlp\", \"asr\");\n  request.setAttribute(\"list\", list);\n%>\n<p id=\"p1\">${score}</p>\n<p id=\"p2\">${sessionScope.score}</p>\n<p id=\"p3\">${empty list ? \"空\" : list[1]}</p>\n<c:set var=\"level\" value=\"${score >= 90 ? 'A' : 'B'}\" />\n<c:choose>\n  <c:when test=\"${level == 'A'}\"><span>优秀</span></c:when>\n  <c:otherwise><span>继续加油</span></c:otherwise>\n</c:choose>\n<c:forEach var=\"x\" items=\"${list}\" varStatus=\"st\" begin=\"1\" end=\"2\">\n  ${st.count}-${x};\n</c:forEach>\n\n（1）写出 #p1、#p2、#p3 三个 p 元素的输出结果，并说明 ${score} 的查找顺序。\n（2）<c:choose> 部分输出什么？level 变量保存在哪个作用域？如果删除 request 中的 score 属性，${score} 与 <c:choose> 的输出分别变成什么？\n（3）<c:forEach> 部分的输出结果是什么？如果去掉 items=\"${list}\"，只保留 begin=\"1\" end=\"2\"，输出会变成什么？",
    "answer": "（1）#p1 输出 92，#p2 输出 88，#p3 输出 nlp。EL 中 ${score} 按 pageScope → requestScope → sessionScope → applicationScope 的顺序查找，找到 request 域中的 92 就返回。\n（2）<c:choose> 输出“优秀”（外层是 <span>优秀</span>）。<c:set> 未指定 scope 时 var 属性默认保存在 page 作用域（pageScope）。\n如果删除 request 中的 score 属性，${score} 会继续查找 session，p1 输出 88；此时 score>=90 为 false，level 为 B，<c:choose> 输出“继续加油”。\n（3）原循环从索引 1 到 2，取到 nlp 和 asr；varStatus.count 从 1 开始计数，所以输出：\n1-nlp;\n2-asr;\n去掉 items 后，<c:forEach> 用整数范围迭代 begin=1 到 end=2，x 依次为 1、2，输出：\n1-1;\n2-2;",
    "explain": "评分要点：EL 作用域查找顺序及 empty 对非空 List 的结果；JSTL set 默认 page 作用域；forEach 带 items 时 begin/end 是索引，不带 items 时是整数范围；varStatus.count 从 1 开始。",
    "source": "《第1～5章、第9章阶段综合练习》代码阅读与分析题第31题"
  },
  {
    "id": 165,
    "cat": "第9章 数据库编程",
    "type": "single",
    "q": "下列选项，可用于存储结果集的对象是（ ）",
    "options": [
      "ResultSet",
      "Connection",
      "Statement",
      "PreparedStatement"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章选择第1题"
  },
  {
    "id": 166,
    "cat": "第9章 数据库编程",
    "type": "single",
    "q": "下面选项中，能够将游标从当前位置向下移一行的方法是（ ）",
    "options": [
      "next()",
      "absolute(introw)",
      "previous()",
      "last()"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章选择第2题"
  },
  {
    "id": 167,
    "cat": "第9章 数据库编程",
    "type": "single",
    "q": "下面关于executeQuery(String sql)方法，说法正确的是（ ）",
    "options": [
      "可以执行insert语句",
      "可以执行update语句",
      "可以执行select语句",
      "可以执行delete语句"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章选择第3题"
  },
  {
    "id": 168,
    "cat": "第9章 数据库编程",
    "type": "single",
    "q": "下面Statement接口的方法中，用于执行各种SQL语句的是（ ）",
    "options": [
      "executeUpdate(Stringsql)",
      "executeQuery(Stringsql)",
      "execute(Stringsql)",
      "executeDelete(Stringsql)"
    ],
    "answer": 2,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章选择第4题"
  },
  {
    "id": 169,
    "cat": "第9章 数据库编程",
    "type": "single",
    "q": "下面选项中，用于将参数化的SQL语句发送到数据库的方法是（ ）",
    "options": [
      "prepareCall(Stringsql)",
      "prepareStatement(Stringsql)",
      "registerDriver(Driverdriver)",
      "createStatement()"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章选择第5题"
  },
  {
    "id": 170,
    "cat": "第9章 数据库编程",
    "type": "single",
    "q": "下列关于 JDBC 事务控制的说法，正确的是（）",
    "options": [
      "Connection 对象默认 autoCommit 为 false，需要手动提交",
      "开启事务后，多条 SQL 要么通过 commit() 全部生效，要么通过 rollback() 全部回滚",
      "rollback() 之后事务仍会自动提交其余已执行的语句",
      "查询语句不需要 commit，因此更新语句也不需要 commit"
    ],
    "answer": 1,
    "explain": "开启事务需 setAutoCommit(false)；commit() 提交，rollback() 回滚。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第14题"
  },
  {
    "id": 171,
    "cat": "第9章 数据库编程",
    "type": "single",
    "q": "使用 DbUtils 查询“模型总数”（SELECT COUNT(*) FROM t_model）并返回 Long，应选择的 ResultSetHandler 是（）",
    "options": [
      "BeanHandler",
      "BeanListHandler",
      "ScalarHandler",
      "ColumnListHandler"
    ],
    "answer": 2,
    "explain": "ScalarHandler 用于返回单个值，例如 COUNT(*) 的结果。",
    "source": "《第1～5章、第9章阶段综合练习》单项选择题第15题"
  },
  {
    "id": 172,
    "cat": "第9章 数据库编程",
    "type": "judge",
    "q": "对于相同的SQL语句，Statement对象只会对其编译执行一次。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章判断第1题"
  },
  {
    "id": 173,
    "cat": "第9章 数据库编程",
    "type": "judge",
    "q": "使用DriverManager.registerDriver进行驱动注册时，数据库驱动会被注册2次。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章判断第2题"
  },
  {
    "id": 174,
    "cat": "第9章 数据库编程",
    "type": "judge",
    "q": "ResultSet接口表示select查询语句得到的结果集， 该结果集封装在一个逻辑表格中。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章判断第3题"
  },
  {
    "id": 175,
    "cat": "第9章 数据库编程",
    "type": "judge",
    "q": "Statement接口的executeUpdate(String sql)返回值是int，它表示数据库中受该SQL语句影响的记录的数目。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章判断第4题"
  },
  {
    "id": 176,
    "cat": "第9章 数据库编程",
    "type": "judge",
    "q": "JDBC的全称是Java数据库连接，它是一套用于执行HTML语句的Java API。（ ）",
    "options": [
      "对",
      "错"
    ],
    "answer": 1,
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章判断第5题"
  },
  {
    "id": 177,
    "cat": "第9章 数据库编程",
    "type": "judge",
    "q": "使用 Druid 连接池时，通常会通过 druid.properties 配置驱动类、URL、用户名、密码等参数，再使用 DruidDataSourceFactory.createDataSource() 创建数据源。",
    "options": [
      "对",
      "错"
    ],
    "answer": 0,
    "explain": "Druid 通常读取 druid.properties，再通过 DruidDataSourceFactory.createDataSource() 创建数据源。",
    "source": "《第1～5章、第9章阶段综合练习》判断题第23(10)题"
  },
  {
    "id": 178,
    "cat": "第9章 数据库编程",
    "type": "fill",
    "q": "____接口表示Java程序和数据库的连接，只有获得该连接对象后才能访问数据库，并操作数据表。",
    "answer": "Connection",
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章填空第1题"
  },
  {
    "id": 179,
    "cat": "第9章 数据库编程",
    "type": "fill",
    "q": "ResultSet接口中，能将游标移动到此 ResultSet 对象的最后一行的方法是____。",
    "answer": "last()",
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章填空第2题"
  },
  {
    "id": 180,
    "cat": "第9章 数据库编程",
    "type": "fill",
    "q": "PreparedStatement是Statement的子接口，用于执行____的SQL语句。",
    "answer": "预编译",
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章填空第3题"
  },
  {
    "id": 181,
    "cat": "第9章 数据库编程",
    "type": "fill",
    "q": "Statement接口的executeUpdate(String sql)方法用于执行SQL中的insert、____和delete语句。",
    "answer": "update",
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章填空第4题"
  },
  {
    "id": 182,
    "cat": "第9章 数据库编程",
    "type": "fill",
    "q": "JDBC常用API 中，____类用于加载JDBC驱动并且创建与数据库的连接。",
    "answer": "DriverManager",
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章填空第5题"
  },
  {
    "id": 183,
    "cat": "第9章 数据库编程",
    "type": "fill",
    "q": "使用 DbUtils 查询单个统计值（如 SELECT COUNT(*)）时，应使用的 ResultSetHandler 实现类是____。",
    "answer": "ScalarHandler",
    "accept": [
      "ScalarHandler()"
    ],
    "explain": "ScalarHandler 用于将单行单列结果转换成单个值。",
    "source": "《第1～5章、第9章阶段综合练习》填空题第22题（第1空）"
  },
  {
    "id": 184,
    "cat": "第9章 数据库编程",
    "type": "short",
    "q": "简述 JDBC编程的 6个开发步骤。",
    "answer": "JDBC编程的步骤如下：\n（1）加载并注册数据库驱动。\n（2）通过 DriverManager获取数据库连接。\n（3）通过 Connection对象获取 Statement对象。\n（4）使用 Statement对象执行 SQL语句。\n（5）操作 ResultSet结果集。\n（6）关闭连接，释放资源。",
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章简答第1题"
  },
  {
    "id": 185,
    "cat": "第9章 数据库编程",
    "type": "code",
    "q": "请编写一个用于读取数据库中users表信息的 JDBC程序， 要求分别获取字段id、name、\npassword和 email字段的值。",
    "answer": "该程序代码如下所示：\nimport java.sql.*;\npublic class Example01 {\npublic static void main(String[] args) throws SQLException {\n// 1. 注册数据库的驱动\nDriverManager.registerDriver(new com.mysql.jdbc.Driver());\n// 2.通过DriverManager获取数据库连接\nString url = \"jdbc:mysql://localhost:3306/jdbc\";\nString username = \"root\";\nString password = \"itcast\";\nConnection conn = DriverManager.getConnection(url, username, password);\n// 3.通过Connection对象获取Statement对象\nStatement stmt = conn.createStatement();\n// 4.使用Statement执行SQL语句。\nString sql = \"select * from users\";\nResultSet rs = stmt.executeQuery(sql);\n// 5. 操作ResultSet结果集\nSystem.out.println(\"id | name | password | email |\");\nwhile (rs.next()) {\nint id = rs.getInt(\"id\"); // 通过列名获取指定字段的值\nString name = rs.getString(\"name\");\nString psw = rs.getString(\"password\");\nString email = rs.getString(\"email\");\nSystem.out.println(id + \" | \" + name + \" | \" + psw + \" | \" + email);\n}\n// 6.回收数据库资源\nrs.close();\nstmt.close();\nconn.close();\n}\n}",
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章编程第1题"
  },
  {
    "id": 186,
    "cat": "第9章 数据库编程",
    "type": "code",
    "q": "请按照以下要求设计实现 PreparedStatement对象的相关批处理操作。要求如下。\n1）指定所要执行的 SQL语句如下：\nString sql = \"INSERT INTO users(name,password) VALUES(?,?)\";\n2) 编写 JDBCUtils工具类，类中要包含获取连接和释放资源的方法。\n3）编写 Example02类，要求在类中使用 JDBCUtils工具类获取连接和释放资源，并使\n用 PreparedStatement对象批量添加 5条记录。",
    "answer": "该功能的实现步骤如下：\n（1）JDBCUtils工具类的代码如下所示：\nimport java.sql.*;\npublic class JDBCUtils {\n// 加载驱动，并建立数据库连接\npublic static Connection getConnection() throws SQLException,\nClassNotFoundException {\nDriverManager.registerDriver(new com.mysql.jdbc.Driver());\nString url = \"jdbc:mysql://localhost:3306/jdbc\";\nString username = \"root\";\nString password = \"itcast\";\nConnection conn = DriverManager.getConnection(url, username,\npassword);\nreturn conn;\n}\n// 关闭数据库连接，释放资源\npublic static void release(Statement stmt, Connection conn) {\nif (stmt != null) {\ntry {\nstmt.close();\n} catch (SQLException e) {\ne.printStackTrace();\n}\nstmt = null;\n}\nif (conn != null) {\ntry {\nconn.close();\n} catch (SQLException e) {\ne.printStackTrace();\n}\nconn = null;\n}\n}\npublic static void release(ResultSet rs, Statement stmt,\nConnection conn){\nif (rs != null) {\ntry {\nrs.close();\n} catch (SQLException e) {\ne.printStackTrace();\n}\nrs = null;\n}\nrelease(stmt, conn);\n}\n}\n（2）Example02的代码如下所示：\nimport java.sql.Connection;\nimport java.sql.PreparedStatement;\npublic class Example02 {\npublic static void main(String[] args) {\nConnection conn = null;\nPreparedStatement preStmt = null;\ntry {\n// 加载并注册数据库驱动\nconn=JDBCUtils.getConnection();\nString sql = \"INSERT INTO users(name,password)VALUES(?,?)\";\npreStmt = conn.prepareStatement(sql);\nfor (int i = 0; i < 5; i++) {\npreStmt.setString(1, \"name2\" + i);\npreStmt.setString(2, \"password2\" + i);\npreStmt.addBatch();\n}\npreStmt.executeBatch();\n} catch (Exception e) {\ne.printStackTrace();\n} finally { // 释放资源\nJDBCUtils.release(null, preStmt, conn);\n}\n}\n}",
    "explain": "",
    "source": "《JavaWeb_章节习题》第10章编程第2题"
  },
  {
    "id": 187,
    "cat": "第9章 数据库编程",
    "type": "code",
    "q": "某系统使用 MySQL 数据库 aiclub，模型表 t_model 包含字段：id（INT，主键自增）、name（VARCHAR(50)）、task_type（VARCHAR(10)）、framework（VARCHAR(50)）、accuracy（DECIMAL(5,2)）、params（DECIMAL(8,1)）、description（VARCHAR(255)）、author_id（INT）、create_time（DATETIME）；评测表 t_eval 包含字段：id（INT，主键自增）、model_id（INT）、evaluator（VARCHAR(20)）、score（DECIMAL(5,2)）、comment（VARCHAR(255)）、eval_time（DATETIME）。\n实体类 AiModel 的属性为 id、name、taskType、framework、accuracy、params、description、authorId、createTime；项目已提供 Druid 工具类 DruidUtil.getDataSource() 返回 DataSource。请完成下列要求：\n（1）（5 分）使用 DbUtils 的 QueryRunner，在 ModelDao 中编写方法 public List<AiModel> findTop(int limit, String taskType)：按准确率从高到低查询指定任务类型的模型并取前 limit 条；要求使用 BeanListHandler 完成结果映射，正确处理 task_type→taskType、author_id→authorId、create_time→createTime 的映射；当 taskType 为 null 或空字符串时查询全部任务类型。\n（2）（5 分）使用 JDBC，在 EvalDao 中编写方法 public void addEval(int modelId, String evaluator, double score, String comment)：在同一个事务中向 t_eval 插入一条评测记录；若本次 score 大于该模型当前 accuracy，则把 t_model.accuracy 更新为 score。要求正确开启事务、提交、回滚并关闭连接（使用 DruidUtil.getDataSource().getConnection() 获取连接）。\n（3）（4 分）使用 JSP + EL + JSTL 编写页面片段：遍历 request 中的 models 展示“排名（从 1 开始）、模型名称、准确率、等级”，等级规则为 accuracy ≥ 95 显示“S 级”，≥ 90 显示“A 级”，其余显示“B 级”；当 models 为空或不存在时显示“暂无模型数据”。只需写出必要的指令、循环、判断与表格片段。",
    "answer": "（1）ModelDao.findTop 参考实现：\npublic List<AiModel> findTop(int limit, String taskType) throws SQLException {\n    StringBuilder sql = new StringBuilder(\n        \"SELECT id, name, task_type, framework, accuracy, params, \" +\n        \"description, author_id, create_time FROM t_model\");\n    List<Object> args = new ArrayList<>();\n    if (taskType != null && !taskType.isEmpty()) {\n        sql.append(\" WHERE task_type = ?\");\n        args.add(taskType);\n    }\n    sql.append(\" ORDER BY accuracy DESC LIMIT ?\");\n    args.add(limit);\n    // GenerousBeanProcessor 忽略大小写并把下划线列名映射为驼峰属性名\n    RowProcessor convert = new BasicRowProcessor(new GenerousBeanProcessor());\n    BeanListHandler<AiModel> handler =\n        new BeanListHandler<>(AiModel.class, convert);\n    QueryRunner runner = new QueryRunner(DruidUtil.getDataSource());\n    return runner.query(sql.toString(), handler, args.toArray());\n}\n\n（2）EvalDao.addEval 参考实现：\npublic void addEval(int modelId, String evaluator, double score, String comment) {\n    String insertSql = \"INSERT INTO t_eval(model_id, evaluator, score, comment, eval_time) \" +\n                       \"VALUES (?, ?, ?, ?, NOW())\";\n    String updateSql = \"UPDATE t_model SET accuracy = ? WHERE id = ? AND accuracy < ?\";\n    Connection conn = null;\n    try {\n        conn = DruidUtil.getDataSource().getConnection();\n        conn.setAutoCommit(false); // 开启事务\n        try (PreparedStatement insert = conn.prepareStatement(insertSql);\n             PreparedStatement update = conn.prepareStatement(updateSql)) {\n            insert.setInt(1, modelId);\n            insert.setString(2, evaluator);\n            insert.setDouble(3, score);\n            insert.setString(4, comment);\n            insert.executeUpdate();\n\n            update.setDouble(1, score);\n            update.setInt(2, modelId);\n            update.setDouble(3, score);\n            update.executeUpdate();\n            conn.commit();\n        } catch (SQLException e) {\n            try {\n                conn.rollback();\n            } catch (SQLException rollbackError) {\n                e.addSuppressed(rollbackError);\n            }\n            throw e;\n        }\n    } catch (SQLException e) {\n        throw new RuntimeException(\"新增评测失败\", e);\n    } finally {\n        if (conn != null) {\n            try { conn.setAutoCommit(true); } catch (SQLException ignored) {}\n            try { conn.close(); } catch (SQLException ignored) {}\n        }\n    }\n}\n\n（3）JSP + EL + JSTL 页面片段：\n<%@ page contentType=\"text/html;charset=UTF-8\" pageEncoding=\"UTF-8\" %>\n<%@ taglib prefix=\"c\" uri=\"jakarta.tags.core\" %>\n<c:choose>\n  <c:when test=\"${empty models}\">\n    <p>暂无模型数据</p>\n  </c:when>\n  <c:otherwise>\n    <table>\n      <thead>\n        <tr><th>排名</th><th>模型名称</th><th>准确率</th><th>等级</th></tr>\n      </thead>\n      <tbody>\n        <c:forEach var=\"m\" items=\"${models}\" varStatus=\"st\">\n          <tr>\n            <td>${st.count}</td>\n            <td><c:out value=\"${m.name}\" /></td>\n            <td>${m.accuracy}</td>\n            <td>\n              <c:choose>\n                <c:when test=\"${m.accuracy >= 95}\">S 级</c:when>\n                <c:when test=\"${m.accuracy >= 90}\">A 级</c:when>\n                <c:otherwise>B 级</c:otherwise>\n              </c:choose>\n            </td>\n          </tr>\n        </c:forEach>\n      </tbody>\n    </table>\n  </c:otherwise>\n</c:choose>",
    "explain": "评分要点：findTop 的动态 WHERE、ORDER BY accuracy DESC、LIMIT 参数以及下划线列到驼峰属性的映射；addEval 在同一 Connection 上 setAutoCommit(false)、插入与条件更新、commit、异常 rollback 并关闭资源；JSP 使用 empty 判断、st.count 排名、嵌套 choose 分级。参考答案中的 SQL 异常可按方法签名声明或转换为运行时异常。",
    "source": "《第1～5章、第9章阶段综合练习》编程与综合应用题第32题"
  }
];
