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
    "q": "阅读下面的 HTML 与 JavaScript 代码，回答问题。\n<p id=\"msg\">欢迎</p>\n<button id=\"btn\">开始</button>\n<script>\n  var total = 0;\n  for (let i = 1; i <= 5; i++) {\n    if (i % 2 === 0) continue;\n    total += i;\n  }\n  function join(a, b) {\n    return a + \"：\" + (b * 2);\n  }\n  document.getElementById(\"btn\").onclick = function () {\n    document.getElementById(\"msg\").innerHTML = join(\"结果\", total);\n    window.setTimeout(function () {\n      document.getElementById(\"msg\").innerHTML += \"（完成）\";\n    }, 500);\n  };\n  var arr = [\"cv\", \"nlp\", \"asr\"];\n  console.log(arr.indexOf(\"nlp\"));\n  console.log(\"Java Web\".substring(0, 4));\n  console.log(typeof total);\n</script>\n\n（1）点击“开始”按钮后，#msg 元素立即显示什么？500 毫秒后显示什么？\n（2）控制台依次输出哪三行内容？\n（3）代码中用到了哪些 DOM 操作、BOM 对象与事件绑定方式？\n（4）循环结束后，在循环外访问变量 i 会怎样？若把 let i 改为 var i，循环结束后 i 的值是多少？",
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
  },
  {
    "id": 188,
    "cat": "第1章 网页开发基础",
    "type": "code",
    "q": "做一张自己的课表，做一个注册表单，保存成.html文件，并展示结果。详见PPT网页开发基础3-4课时29页。",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《网页开发基础知识点1-6练习》第1题",
    "score": 10.0,
    "referenceUnavailable": true
  },
  {
    "id": 189,
    "cat": "第1章 网页开发基础",
    "type": "code",
    "q": "用html写一份自我介绍，含h1，h2，ul，strong，hr，存成.html文件，并展示结果。详见第一章网页基础1-2课时第34页ppt。\n【整理备注】平台原文此处有 1 个 src 为空的图片占位符。",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《网页开发基础知识点1-6练习》第2题",
    "score": 10.0,
    "referenceUnavailable": true
  },
  {
    "id": 190,
    "cat": "第1章 网页开发基础",
    "type": "code",
    "q": "为作业1的注册表单和作业2的自我介绍页面设计显示样式，样式不限。",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《CSS练习》第1题",
    "score": 20.0,
    "referenceUnavailable": true
  },
  {
    "id": 191,
    "cat": "第3章 Servlet",
    "type": "code",
    "q": "作业说明：\n本次作业是一个贯穿项目的第一版。你要为学院做一个「校园二手书」小站，这一版还没有数据库、没有页面模板，只要求把 Servlet 的骨架搭起来：能响应请求、能读配置、能在全站范围内共享一点数据。\n提交内容：\n源码+截图。（存成一个word文件）\n任务 1　Servlet 入门与注册\n本任务要求你写出第一个能跑的 Servlet，并体会「注解」与「web.xml」两种注册方式的差别。两段代码都要能独立访问，不要只写其中一种。\n1.1编写 WelcomeServlet，继承 HttpServlet，只处理 GET 请求，用注解 @WebServlet 映射到 /book/welcome。访问该地址时返回一段 HTML，内容依次为：一级标题「校园二手书」、一行「欢迎，本页由 Servlet 生成」、一行「当前时间：」加服务器当前时间。要求浏览器显示中文正常，不得出现乱码。\n1.2编写 InfoServlet，映射到 /book/info，但必须用 web.xml 注册，不许用 @WebServlet。页面先输出一行「应用信息（web.xml 注册）」。并在 README 里用三行说明：注解方式与 web.xml 方式各自的优点和缺点。\n1.3回答：写 Servlet 时通常继承 HttpServlet 而不是直接实现 Servlet 接口，原因是什么？要求答出「按请求方法分派」这一点，并说明继承之后我们通常只需要重写哪两个方法。\n任务 2　ServletConfig\n2.1给 InfoServlet 配两个初始化参数：appName 的值为「校园二手书」，version 的值为「1.0」。参数写在 web.xml 的 <init-param> 里。在 doGet 中读取这两个参数，输出成两行「应用名：xxx」「版本：xxx」。\n2.2写出 ServletConfig 的四个常用方法名，每个用一句话说明作用（提示：取名称、按名字取一个参数、取所有参数名、取上下文）。\n任务 3　ServletContext\n本任务是全站范围的配置与共享，重点体会「一份配置、所有 Servlet 都能读到」。\n3.1在 web.xml 里配置两个全局参数：company 为「太原理工大学人工智能学院」，contact 为「xxx@example.com」。在 InfoServlet 中读取并输出成两行。要求通过 ServletContext 读取。\n3.2在 src/main/webapp/WEB-INF/books.txt 中写入三行书名（每行一本）。编写代码读出这个文件并输出全部内容，要求用 ServletContext 的 getResourceAsStream 获取输入流，按 UTF-8 读取，输出到页面的 <pre> 中。\n3.3编写 CountServlet，映射到 /book/count，用 ServletContext 的 setAttribute 与 getAttribute 实现「全站访问计数」：第一次访问显示 1，之后每访问一次加 1。\n任务 4　综合辨析\n用一张表格对比 ServletConfig 与 ServletContext，至少包含五行：作用范围、配置位置、获取方式、能配几个参数、典型用途。",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《第三章 servlet知识点练习》第1题",
    "score": 100.0,
    "referenceUnavailable": true
  },
  {
    "id": 192,
    "cat": "第3章 Servlet",
    "type": "code",
    "q": "作业说明\n上一版已经把「校园二手书」的骨架搭好：能响应请求、能读配置、能在全站共享数据。这一版要让它真正能用——做检索、详情、表单回显、封面图和书单导出。建议直接在 v1 的工程上改，包名仍用 com.campus.book。新写的类放在同一个包下。\n     提交内容\n源码+截图（保存成一个word）\n任务 1　请求行与路径\n本任务要求亲手把一条 URL 拆成七个值。\n编写 DetailServlet，映射到 /book/detail，只处理 GET。在页面中输出一张两列的 HTML 表格，左列写方法名，右列写该方法的返回值，共七行：请求方法、协议版本、完整 URL、URI、项目名、Servlet 路径、查询串。要求每个值都来自 HttpServletRequest 的对应方法。\n任务 2　请求头\n在 DetailServlet 中读取 User-Agent，判断当前是手机还是电脑访问，在页面上输出「你正在用手机访问」或「你正在用电脑访问」。要求先判断读到的值是否为 null，为 null 时输出「未知设备」，不得让页面报错。\n任务 3　请求参数\n3.1编写 SearchServlet，映射到 /book/search，接收两个参数：keyword（关键字）与 type（类别）。页面上输出「搜索：xxx，类别：yyy」；任一参数为空或没传时，对应位置显示「全部」。\n3.2在检索页加一个复选框组 tag。用 getParameterValues 取出全部选中值并输出；再用 getParameterMap 遍历输出所有参数的键和值。\n五、任务 4　编码\n编写 EchoServlet，映射到 /book/echo，配一个 POST 表单，提交中文书名后原样回显。要求：请求体编码、响应内容类型与字符集都设对；若还要支持 GET 提交中文，说明需要在哪里额外配置。指出 setCharacterEncoding 必须写在哪一步之前。\n六、任务 5　响应状态行与响应头\n5.1编写 StatusServlet，映射到 /book/status，接收 code 参数：传 404 时用 sendError(404)；传 500 时用 sendError(500, \"服务器内部错误\")；传其他数字时用 setStatus 设置该状态码，并正常输出「状态码 = xxx」。最后用两句话说明 sendError 与 setStatus 的区别。\n5.2在 SearchServlet 中加响应头：用 setHeader 设置 X-App: campus-book 与 X-Version: 2.0；再用 addHeader 追加两次 X-Tag，值分别为 book 与 search。回答：X-Tag 在面板里是几个值？\n5.3编写 RefreshServlet，映射到 /book/refresh，让浏览器 3 秒后自动回到欢迎页，页面上先显示「3 秒后返回欢迎页……」。然后用 F12 观察并回答：这 3 秒内服务器收到第二次请求了吗？\n七、任务 6　响应体：两个流\n编写 CoverServlet，映射到 /book/cover，把 WEB-INF/cover.png 这张图片输出给浏览器，让 <img src=\".../book/cover\"> 能正常显示。要求内容类型设置正确，使用字节流输出。回答：这里为什么不能用 getWriter()？",
    "answer": "平台未提供官方参考答案。请先独立完成代码或项目，再对照题目要求、课件和运行结果自评。",
    "explain": "雨课堂主观作业：平台没有发布本题参考答案，请按要求完成后自评。",
    "source": "雨课堂作业《第三章 servlet知识点练习》第2题",
    "score": 100.0,
    "referenceUnavailable": true
  },
  {
    "id": 193,
    "cat": "第4章 会话及会话技术",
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
    "id": 194,
    "cat": "第4章 会话及会话技术",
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
    "id": 195,
    "cat": "第4章 会话及会话技术",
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
    "id": 196,
    "cat": "第4章 会话及会话技术",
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
    "id": 197,
    "cat": "第4章 会话及会话技术",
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
    "id": 198,
    "cat": "第4章 会话及会话技术",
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
    "id": 199,
    "cat": "第4章 会话及会话技术",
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
    "id": 200,
    "cat": "第4章 会话及会话技术",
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
    "id": 201,
    "cat": "第4章 会话及会话技术",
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
    "id": 202,
    "cat": "第4章 会话及会话技术",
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
    "id": 203,
    "cat": "第4章 会话及会话技术",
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
    "id": 204,
    "cat": "第4章 会话及会话技术",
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
    "id": 205,
    "cat": "第4章 会话及会话技术",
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
    "id": 206,
    "cat": "第4章 会话及会话技术",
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
    "id": 207,
    "cat": "第4章 会话及会话技术",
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
    "id": 208,
    "cat": "第4章 会话及会话技术",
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
    "id": 209,
    "cat": "第4章 会话及会话技术",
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
    "id": 210,
    "cat": "第4章 会话及会话技术",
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
    "id": 211,
    "cat": "第4章 会话及会话技术",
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
    "id": 212,
    "cat": "第4章 会话及会话技术",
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
    "id": 213,
    "cat": "第4章 会话及会话技术",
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
    "id": 214,
    "cat": "第4章 会话及会话技术",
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
    "id": 215,
    "cat": "第4章 会话及会话技术",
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
    "id": 216,
    "cat": "第4章 会话及会话技术",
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
    "id": 217,
    "cat": "第4章 会话及会话技术",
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
    "id": 218,
    "cat": "第4章 会话及会话技术",
    "type": "short",
    "q": "简述 Cookie 的工作流程。",
    "answer": "① 浏览器向服务器发送请求;② 服务器创建 Cookie 对象,并通过响应头 Set-Cookie 将其发送给浏览器;③ 浏览器按照域名和路径把 Cookie 保存在本地;④ 之后浏览器每次请求,都会通过请求头 Cookie 自动携带路径匹配的 Cookie;⑤ 服务器通过 request.getCookies() 取得 Cookie 数组,遍历后按名称读取所需的值。整个过程中服务器并不“记得”自己发过什么,它只认浏览器带回来的内容。",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第26题",
    "score": 14.0
  },
  {
    "id": 219,
    "cat": "第4章 会话及会话技术",
    "type": "short",
    "q": "简述 getSession() 与 getSession(false) 的区别,并说明在判断用户是否登录时应使用哪一个,为什么。",
    "answer": "getSession() 等价于 getSession(true),当前请求没有对应 Session 时会新建一个并返回;getSession(false) 在没有对应 Session 时返回 null,不会新建。判断是否登录应使用 getSession(false),并且还要继续判断 getAttribute(“user”) 是否为 null:因为若使用 getSession(),一个从未登录过的用户也会得到一个新建的空 Session,此时“session != null”恒成立,未登录用户就能直接进入受保护页面。",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第27题",
    "score": 14.0
  },
  {
    "id": 220,
    "cat": "第4章 会话及会话技术",
    "type": "code",
    "q": "某系统要求:登录成功后访问 /index 显示欢迎信息;未登录访问 /index 必须跳回登录页;点击退出后再访问 /index 仍应被拦截。请说明你会用什么技术保存登录状态、三个关键步骤分别怎么写,并解释为什么不用 Cookie 保存密码。",
    "answer": "使用 Session 保存登录状态,敏感数据不落在客户端。① 登录成功:调用 request.getSession() 取得会话,执行 session.setAttribute(“user”, username),然后用 response.sendRedirect 重定向到 /index;② 访问校验:HttpSession s = request.getSession(false),若 s == null 或 s.getAttribute(“user”) == null,则 response.sendRedirect(“login.html”) 并 return;③ 退出登录:调用 session.invalidate() 使整个会话作废,再重定向回登录页。之所以不用 Cookie 保存密码:Cookie 保存在用户自己的机器上,明文可见、可以被用户修改,也存在被窃取的风险;而 Session 数据保留在服务器端,客户端只有一个 JSESSIONID,安全性更高。",
    "explain": "",
    "source": "雨课堂作业《第4章 会话及会话技术 测试题》第28题",
    "score": 14.0
  },
  {
    "id": 221,
    "cat": "第9章 数据库编程",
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
    "id": 222,
    "cat": "第9章 数据库编程",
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
    "id": 223,
    "cat": "第9章 数据库编程",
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
    "id": 224,
    "cat": "第9章 数据库编程",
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
    "id": 225,
    "cat": "第9章 数据库编程",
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
    "id": 226,
    "cat": "第9章 数据库编程",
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
    "id": 227,
    "cat": "第9章 数据库编程",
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
    "id": 228,
    "cat": "第9章 数据库编程",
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
    "id": 229,
    "cat": "第9章 数据库编程",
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
    "id": 230,
    "cat": "第9章 数据库编程",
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
    "id": 231,
    "cat": "第9章 数据库编程",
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
    "id": 232,
    "cat": "第9章 数据库编程",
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
    "id": 233,
    "cat": "第9章 数据库编程",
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
    "id": 234,
    "cat": "第9章 数据库编程",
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
    "id": 235,
    "cat": "第9章 数据库编程",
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
    "id": 236,
    "cat": "第9章 数据库编程",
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
    "id": 237,
    "cat": "第9章 数据库编程",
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
    "id": 238,
    "cat": "第9章 数据库编程",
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
    "id": 239,
    "cat": "第9章 数据库编程",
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
    "id": 240,
    "cat": "第9章 数据库编程",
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
    "id": 241,
    "cat": "第9章 数据库编程",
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
    "id": 242,
    "cat": "第9章 数据库编程",
    "type": "code",
    "q": "已知查询语句为 SELECT * FROM clothes WHERE name = '输入',若用户输入为 ' OR '1'='1':(1)写出拼接后的 SQL,并说明为什么结果会变成整张表;(2)写出 PreparedStatement 的写法,并说明它为什么能防住注入。",
    "answer": "拼接后:SELECT * FROM clothes WHERE name = '' OR '1'='1'。输入里的单引号提前闭合了字符串,name = '' 为假但 OR '1'='1' 恒真,整个 WHERE 恒真,于是整张表的所有行都被返回。写法:String sql = \"SELECT * FROM clothes WHERE name = ?\"; PreparedStatement ps = conn.prepareStatement(sql); ps.setString(1, name); ResultSet rs = ps.executeQuery(); 原理:带 ? 的 SQL 在 prepareStatement 时已经编译、结构固定;setString 传入的内容只被当成一个字符串“值”填进占位符,不再被当作 SQL 语法解析。哪怕输入里带引号和 OR,也只是在找名字恰为该串的行(通常 0 行),注入失效。给分点:写出拼接结果并解释恒真 2 分;PreparedStatement 写法 1 分;原理 1 分(关键词:预编译/结构固定、只当值不当语法)。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第22题",
    "score": 8.0
  },
  {
    "id": 243,
    "cat": "第9章 数据库编程",
    "type": "short",
    "q": "在 finally 中关闭 rs / ps / conn 时,为什么每一处都要先判空,并且按 rs → ps → conn 的顺序?try-with-resources 相比这种写法有哪些改进?",
    "answer": "判空:如果前面某一步失败,后面的对象可能还是 null(例如 getConnection 抛异常时 ps、rs 都未创建);不判空直接 close 会抛 NullPointerException,还可能盖掉真正的异常。逆序:后创建的对象依赖前面的对象(rs 依赖 ps、ps 依赖 conn),所以先关 rs,再关 ps,最后关 conn——与打开顺序相反。每个 close 还要各自 try-catch,防止第一个 close 异常导致后面两个关不上。try-with-resources:在 try 的括号里声明资源,离开 try 时按声明逆序自动关闭,不需要 finally、判空和逐处 try-catch,也不会漏;关闭时的异常会挂在主异常上(suppressed),不吞异常。前提是资源实现 AutoCloseable(或 Closeable)。给分点:判空原因 1 分;逆序原因 1 分;try-with-resources 改进(自动关闭/逆序/不吞异常)2 分。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第23题",
    "score": 8.0
  },
  {
    "id": 244,
    "cat": "第9章 数据库编程",
    "type": "code",
    "q": "阅读下面的代码和表格,回答问题。\npublic List<Clothes> findExpensive(double minPrice) throws SQLException {\n    List<Clothes> list = new ArrayList<>();\n    String sql = \"SELECT id, name, style, price FROM clothes \"\n               + \"WHERE price > ? ORDER BY price DESC\";\n    try (Connection conn = JDBCUtils.getConnection();\n         PreparedStatement ps = conn.____①____(sql)) {\n        ps.____②____(1, minPrice);\n        try (ResultSet rs = ps.____③____()) {\n            while (rs.____④____()) {\n                Clothes c = new Clothes();\n                c.setId(rs.getInt(1));\n                c.setName(rs.getString(2));\n                c.setStyle(rs.getString(3));\n                c.setPrice(rs.getDouble(4));\n                list.add(c);\n            }\n        }\n    }\n    return list;\n}\n调用:List<Clothes> result = findExpensive(100.0);\n已知 clothes 表数据如下:id=1,name=冲锋衣,style=户外,price=199.0;id=2,name=短袖,style=休闲,price=89.0;id=3,name=登山裤,style=户外,price=159.0;id=4,name=羽绒服,style=冬季,price=300.0\n① 补全四处代码。(4 分)\n② 写出 result 中服装的先后顺序,写 name 即可。(2 分)\n③ 写出自动关闭的资源及关闭顺序。(1 分)\n④ 如果没有价格大于 100.0 的记录,第一次调用 rs.next() 返回什么?(1 分)",
    "answer": "① prepareStatement;setDouble;executeQuery;next(每空 1 分,共 4 分)。② 羽绒服 → 冲锋衣 → 登山裤(2 分)。③ rs → ps → conn(1 分)。④ false(1 分)。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第24题",
    "score": 8.0
  },
  {
    "id": 245,
    "cat": "第9章 数据库编程",
    "type": "code",
    "q": "用 DbUtils 补全下面的代码,每空填一种 ResultSetHandler 实现类。(8 分)\nQueryRunner qr = new QueryRunner(JDBCUtils.getDataSource());\n// (1) 按 id 查一条记录\nClothes c = qr.query(\"SELECT * FROM clothes WHERE id = ?\",\n        new ________<>(Clothes.class), id);\n// (2) 按风格查多条记录\nList<Clothes> list = qr.query(\"SELECT * FROM clothes WHERE style = ?\",\n        new ________<>(Clothes.class), style);\n// (3) 只要全部服装的名称这一列\nList\n【整理备注】平台接口返回的题面在末尾“List”处截断；此处照录，未自行补写。",
    "answer": "(1) BeanHandler(查不到返回 null)。(2) BeanListHandler(查不到返回空 List)。(3) ColumnListHandler(参数 \"name\" 是列名)。(4) ScalarHandler(取单值,返回 Long)。每空 2 分,共 8 分。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第25题",
    "score": 8.0
  },
  {
    "id": 246,
    "cat": "第9章 数据库编程",
    "type": "code",
    "q": "按 id 查询一条服装记录并返回 Clothes 对象,查不到返回 null。要求:使用 PreparedStatement、try-with-resources,按列名取值封装。(8 分)",
    "answer": "参考代码:public Clothes findById(int id) throws SQLException {\n    String sql = \"SELECT * FROM clothes WHERE id = ?\";\n    try (Connection conn = JDBCUtils.getConnection();\n         PreparedStatement ps = conn.prepareStatement(sql)) {\n        ps.setInt(1, id);\n        try (ResultSet rs = ps.executeQuery()) {\n            if (rs.next()) {\n                Clothes c = new Clothes();\n                c.setId(rs.getInt(\"id\"));\n                c.setName(rs.getString(\"name\"));\n                c.setStyle(rs.getString(\"style\"));\n                c.setPrice(rs.getDouble(\"price\"));\n                return c;\n            }\n        }\n    }\n    return null;\n}\n说明:用 if (rs.next()):按主键查询最多只有一行,if 表达“最多取一次”;while 虽然也能执行,但会让人误以为可能有多行。查不到时 if 不进入,走到 return null。\n评分要点:SQL 用 ? 占位(1 分);try-with-resources 取连接/创建 ps/执行查询(2 分);setInt(1, id)(1 分);if (rs.next()) 与按列名取 4 列并封装(3 分);查不到返回 null(1 分)。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第26题",
    "score": 8.0
  },
  {
    "id": 247,
    "cat": "第9章 数据库编程",
    "type": "code",
    "q": "用 DbUtils 的 QueryRunner 完成:(1)查询指定 style 的全部服装,返回 List<Clothes>;(2)按 id 删除一条记录并打印删除了几行。(8 分)",
    "answer": "参考代码:QueryRunner qr = new QueryRunner(JDBCUtils.getDataSource());\n// (1) 查指定风格的全部服装\nList<Clothes> list = qr.query(\n        \"SELECT * FROM clothes WHERE style = ?\",\n        new BeanListHandler<>(Clothes.class), style);\n// (2) 按 id 删除一条记录,并打印删除了几行\nint rows = qr.update(\"DELETE FROM clothes WHERE id = ?\", id);\nSystem.out.println(\"删除了 \" + rows + \" 行\");\n(1)(3 分)QueryRunner 用 JDBCUtils.getDataSource() 构造,顺序:?占位 → set 参数 → 选 BeanListHandler → 拿到 List。\n(2)(3 分)增删改用 update(sql, params),返回受影响行数 int;不需要自己关连接和 ResultSet。\n(3)(2 分)省掉:借连接/还连接、关闭资源、ResultSet 遍历与逐列 setXxx 的手工映射;没省:SQL 仍要自己写、列名/表名要写对、Handler 要按返回类型选、SQL 的性能和分页等方言仍由你负责。",
    "explain": "",
    "source": "雨课堂作业《数据库编程》第27题",
    "score": 8.0
  },
  {
    "id": 248,
    "cat": "第9章 数据库编程",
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
