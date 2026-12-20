(function () {
  'use strict';
  window.EA_CURRICULUM = [
    {
      id: 'computer-client-server', area: 'foundations', level: 'beginner',
      title: ['كيف يتواصل العميل والخادم', 'How clients and servers communicate'],
      goal: ['ارسم رحلة طلب بسيط من المتصفح إلى الخادم وعودة الاستجابة.', 'Diagram a simple request from browser to server and back.'],
      lesson: ['العميل يطلب مورداً، والخادم يعالج الطلب ثم يعيد استجابة. قد تمر الرحلة عبر DNS وموجّه وشبكة وسيطة، وقد تتدخل ذاكرة التخزين المؤقت. فصل هذه الأدوار يساعدك على تحديد مكان المشكلة بدلاً من افتراض أن كل خطأ من الموقع نفسه.', 'A client requests a resource; a server processes the request and returns a response. DNS, routers, intermediaries and caches may participate. Separating these roles helps locate faults instead of assuming every error comes from the website.'],
      example: ['عند فتح صفحة، ينشئ المتصفح طلباً، ويعيد الخادم حالة HTTP ومحتوى أو سبب فشل.', 'When opening a page, the browser sends a request and the server returns an HTTP status and content, or a reason for failure.'],
      practice: ['ارسم ست خطوات لفتح صفحة تملكها: إدخال العنوان، حل الاسم، الاتصال، الطلب، المعالجة، والاستجابة.', 'Draw six steps for opening a page you own: enter address, resolve name, connect, request, process and response.'],
      mastery: ['اشرح دور العميل والخادم وحدد خطوتين يمكن أن تتعطلا.', 'Explain client and server roles and name two steps that could fail.'],
      pitfalls: ['لا تخلط بين عنوان الموقع واسم النطاق والخادم، ولا تفترض أن نجاح الاتصال يعني نجاح التطبيق.', 'Do not confuse a URL, a domain name and a server; a successful connection does not guarantee a healthy application.'],
      source: ['MDN: Overview of HTTP', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview']
    },
    {
      id: 'dns-resolution', area: 'networking', level: 'beginner',
      title: ['حل أسماء DNS', 'DNS name resolution'],
      goal: ['فسّر كيف يتحول اسم النطاق إلى عنوان يمكن للشبكة استخدامه.', 'Explain how a domain name becomes an address the network can use.'],
      lesson: ['DNS نظام موزع للاستعلام عن سجلات مثل A وAAAA وCNAME. قد يعيد المحلّل إجابة مخزنة حتى تنتهي مدة TTL. تغيير سجل لا يظهر فوراً لكل المستخدمين بسبب التخزين المؤقت واختلاف المحلّلات.', 'DNS is a distributed system for querying records such as A, AAAA and CNAME. A resolver may return a cached answer until its TTL expires. Record changes are not instantly visible everywhere because caches and resolvers differ.'],
      example: ['سجل CNAME قد يشير اسماً إلى اسم آخر، ثم يحل المحلّل الاسم النهائي إلى عنوان.', 'A CNAME can point one name to another, which the resolver then resolves to an address.'],
      practice: ['على نطاق تملكه، اكتب نوع سجلين ومعنى كل منهما من لوحة مزود DNS دون تغييرهما.', 'For a domain you own, record two DNS record types and their meaning from your provider dashboard without changing them.'],
      mastery: ['ميّز بين وظيفة المحلّل والسجل، واشرح أثر TTL على التحديث.', 'Distinguish a resolver from a record and explain how TTL affects updates.'],
      pitfalls: ['DNS ليس قاعدة بيانات واحدة، ومسح ذاكرة متصفحك لا يمسح بالضرورة ذاكرة المحلّل.', 'DNS is not one database, and clearing a browser cache does not necessarily clear a resolver cache.'],
      source: ['Cloudflare Learning: What is DNS?', 'https://www.cloudflare.com/learning/dns/what-is-dns/']
    },
    {
      id: 'tcp-udp-basics', area: 'networking', level: 'beginner',
      title: ['متى نستخدم TCP أو UDP', 'When TCP or UDP is used'],
      goal: ['قارن النقل الموثوق منخفض التعقيد مع النقل الذي يترك التعافي للتطبيق.', 'Compare reliable transport with transport that leaves recovery to the application.'],
      lesson: ['TCP يوفر تدفقاً مرتباً وموثوقاً مع إعادة إرسال وإدارة ازدحام. UDP يرسل مخططات بيانات دون ضمان وصول أو ترتيب من طبقة النقل؛ قد يضيف التطبيق نفسه آليات مناسبة. الاختيار يعتمد على متطلبات الخدمة وليس على أن أحدهما آمن والآخر غير آمن.', 'TCP provides an ordered, reliable byte stream with retransmission and congestion control. UDP sends datagrams without transport-level delivery or ordering guarantees; an application may add its own mechanisms. Choose based on service requirements, not on one being inherently secure.'],
      example: ['نقل ملف يحتاج عادةً اكتمال البيانات، بينما قد تفضّل مكالمة حية تقليل التأخير على إعادة كل حزمة متأخرة.', 'A file transfer usually needs complete data, while a live call may prefer low delay over retransmitting every late packet.'],
      practice: ['أنشئ جدولاً يقارن الترتيب والموثوقية والتأخير وحالة استخدام مناسبة لكل بروتوكول.', 'Create a table comparing ordering, reliability, latency and a suitable use case for each protocol.'],
      mastery: ['اشرح لماذا لا يعني UDP وحده أن التطبيق أسرع أو أقل أماناً.', 'Explain why UDP alone does not mean an application is faster or less secure.'],
      pitfalls: ['TCP لا يضمن أن محتوى التطبيق صحيح، وUDP ليس مرادفاً للبث غير الآمن.', 'TCP does not guarantee application data is correct, and UDP is not synonymous with insecure broadcasting.'],
      source: ['MDN: Transport layer', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview']
    },
    {
      id: 'http-methods-status', area: 'networking', level: 'beginner',
      title: ['طرق HTTP وحالات الاستجابة', 'HTTP methods and response statuses'],
      goal: ['اقرأ طريقة الطلب ورمز الحالة لتفهم نية العملية ونتيجتها.', 'Read a request method and status code to understand intent and outcome.'],
      lesson: ['الطريقة تصف نية الطلب مثل GET للقراءة وPOST لإرسال بيانات. الحالة تصف النتيجة: 2xx نجاح، 3xx تحويل أو تخزين مؤقت، 4xx مشكلة في الطلب أو الصلاحية، و5xx فشل من جهة الخادم أو وسيط. التفاصيل تتبع عقد API، فلا تعتمد على الرقم وحده.', 'A method describes intent, such as GET for retrieval and POST for submission. A status describes the outcome: 2xx success, 3xx redirection or caching, 4xx request or permission issues, and 5xx server or intermediary failure. Interpret details using the API contract, not the number alone.'],
      example: ['قد يرجع POST الحالة 201 عند إنشاء سجل، بينما قد يشير 401 إلى الحاجة للمصادقة.', 'A POST may return 201 after creating a record, while 401 may indicate authentication is required.'],
      practice: ['استخدم أدوات المطور في متصفحك على موقع تملكه، وسجل طريقة طلب واحد وحالته دون مشاركة بيانات خاصة.', 'Use browser developer tools on a site you own; record one request method and status without sharing private data.'],
      mastery: ['فرّق بين 401 و403، وبين 404 و500 في سياق مناسب.', 'Distinguish 401 from 403 and 404 from 500 in a suitable context.'],
      pitfalls: ['لا تعرض رسائل داخلية أو أسراراً في استجابات الخطأ، ولا تعتبر كل 200 دليلاً على صحة البيانات.', 'Do not expose internal messages or secrets in error responses, and do not treat every 200 as proof the data is correct.'],
      source: ['MDN: HTTP response status codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status']
    },
    {
      id: 'tls-certificates', area: 'networking', level: 'beginner',
      title: ['ماذا يثبت TLS فعلياً', 'What TLS actually proves'],
      goal: ['اشرح التشفير أثناء النقل ودور الشهادة وحدود الثقة.', 'Explain encryption in transit, the certificate’s role and trust limits.'],
      lesson: ['TLS ينشئ قناة مشفرة ويتحقق العميل عادة من شهادة مرتبطة باسم المضيف وسلسلة ثقة صالحة. هذا يقلل التنصت والتلاعب أثناء النقل، لكنه لا يثبت أن الموقع صادق أو أن جهاز المستخدم خالٍ من البرمجيات الضارة. HTTPS يحمي القناة، وليس كل ما يحدث داخلها.', 'TLS establishes an encrypted channel; clients usually validate a certificate associated with the hostname and a trusted chain. This reduces eavesdropping and tampering in transit, but does not prove a site is honest or a device is malware-free. HTTPS protects the channel, not everything inside it.'],
      example: ['شهادة صحيحة لموقع تصيّد تعني أن الاتصال بالموقع مشفر، لا أن الموقع تابع للعلامة التي يقلدها.', 'A valid certificate for a phishing site means the connection is encrypted, not that the site belongs to the brand it imitates.'],
      practice: ['افتح تفاصيل شهادة موقع تملكه أو موقعاً تعليمياً موثوقاً، وسجل اسم المضيف وتاريخ الانتهاء والجهة المصدرة.', 'Inspect a certificate for a site you own or a trusted learning site; note hostname, expiry and issuer.'],
      mastery: ['اذكر شيئاً يحميه HTTPS وشيئاً لا يضمنه.', 'Name one thing HTTPS protects and one thing it does not guarantee.'],
      pitfalls: ['لا تتجاوز تحذير الشهادة في موقع حقيقي ولا تدخل بياناتك لمجرد ظهور رمز القفل.', 'Do not bypass certificate warnings on real sites or enter data merely because a lock icon appears.'],
      source: ['MDN: Transport Layer Security (TLS)', 'https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security']
    },
    {
      id: 'linux-filesystem', area: 'linux', level: 'beginner',
      title: ['التنقل الآمن في نظام الملفات', 'Navigating the filesystem safely'],
      goal: ['استخدم المسارات والقراءة فقط لفهم بنية نظام Linux.', 'Use paths and read-only commands to understand a Linux filesystem.'],
      lesson: ['Linux يعرض الملفات والأجهزة والخدمات ضمن شجرة تبدأ من /. المسار المطلق يبدأ من الجذر؛ والنسبي يبدأ من مجلدك الحالي. أوامر pwd وls وcd وfind تساعد على الاستكشاف. ابدأ بأوامر القراءة وتحقق من المسار قبل أي عملية تعديل أو حذف.', 'Linux presents files, devices and services in a tree rooted at /. Absolute paths start at the root; relative paths start in the current directory. pwd, ls, cd and find help explore. Start with read-only commands and verify the path before modifying or deleting anything.'],
      example: ['pwd يوضح موقعك، وls -la يعرض الملفات المخفية والتفاصيل في المجلد الحالي.', 'pwd shows your location; ls -la lists hidden files and details in the current directory.'],
      practice: ['داخل مجلد تجريبي تملكه، أنشئ شجرة من ثلاثة مجلدات واستعرضها بأوامر القراءة فقط.', 'In a test directory you own, create a three-folder tree and inspect it with read-only commands.'],
      mastery: ['اشرح الفرق بين /home/user/file و./file، وحدد طريقة للتحقق من المسار الحالي.', 'Explain the difference between /home/user/file and ./file, and name how to check the current path.'],
      pitfalls: ['لا تنفذ أوامر حذف بصلاحيات مرتفعة قبل مراجعة المسار والهدف، ولا تنسخ أوامر مجهولة.', 'Do not run privileged deletion commands before checking the path and target; do not copy unknown commands.'],
      source: ['Linux man-pages: Filesystem Hierarchy Standard', 'https://man7.org/linux/man-pages/man7/hier.7.html']
    },
    {
      id: 'linux-permissions', area: 'linux', level: 'beginner',
      title: ['ملكية الملفات وأقل صلاحية', 'File ownership and least privilege'],
      goal: ['اقرأ صلاحيات المالك والمجموعة والآخرين واختر وصولاً محدوداً.', 'Read owner, group and other permissions and choose limited access.'],
      lesson: ['لكل ملف مالك ومجموعة وبتات قراءة وكتابة وتنفيذ. الرقم 640 مثلاً يرمز إلى صلاحيات المالك 6، المجموعة 4، والآخرين 0. صلاحية التنفيذ على مجلد تعني القدرة على اجتيازه. امنح أقل وصول يحقق الحاجة، وراجع أثر التغيير قبل تطبيقه.', 'Each file has an owner, group and read/write/execute bits. For example, 640 gives the owner 6, group 4 and others 0. Execute permission on a directory allows traversal. Grant only what is needed and review the impact before changing permissions.'],
      example: ['ملف إعدادات خاص قد يحتاج قراءة وكتابة للمالك فقط، لا وصولاً عاماً لكل مستخدمي الجهاز.', 'A private configuration file may need owner-only read/write access, not access for every local user.'],
      practice: ['على ملف تجريبي، استخدم ls -l لقراءة الصلاحيات ثم اكتب وصفاً لها دون تعديل ملفات النظام.', 'On a test file, use ls -l to read permissions and describe them without changing system files.'],
      mastery: ['فسّر rwxr-x--- وحدد من يستطيع القراءة والكتابة والتنفيذ.', 'Interpret rwxr-x--- and identify who can read, write and execute.'],
      pitfalls: ['chmod 777 ليس حلاً عاماً؛ قد يكشف أسراراً أو يسمح بتعديل غير مقصود.', 'chmod 777 is not a general fix; it may expose secrets or allow unintended changes.'],
      source: ['GNU Coreutils: File permissions', 'https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html']
    },
    {
      id: 'linux-processes-logs', area: 'linux', level: 'intermediate',
      title: ['العمليات والسجلات للتشخيص', 'Processes and logs for troubleshooting'],
      goal: ['اجمع مؤشرات تشخيصية آمنة قبل تغيير خدمة أو إيقافها.', 'Collect safe diagnostic evidence before changing or stopping a service.'],
      lesson: ['العملية برنامج قيد التنفيذ لها معرف وموارد. أدوات مثل ps وtop تعرض حالة العمليات؛ وsystemctl status قد يشرح حالة خدمة على الأنظمة التي تستخدم systemd. السجلات تضيف سياقاً زمنياً. اقرأها ضمن صلاحياتك، واحجب بيانات شخصية أو رموزاً قبل مشاركة مقتطفات.', 'A process is a running program with an identifier and resources. ps and top show process state; systemctl status can explain a service on systems using systemd. Logs provide time context. Read them within your permissions and redact personal data or tokens before sharing excerpts.'],
      example: ['إذا لم تبدأ خدمة محلية، قارن وقت الفشل برسالة السجل وحالة الاعتماديات بدلاً من إعادة تشغيل النظام عشوائياً.', 'If a local service will not start, compare the failure time with its log message and dependency status instead of restarting the whole system blindly.'],
      practice: ['في جهازك أو مختبر محلي، سجل اسم عملية عادية وحالتها، ثم اقرأ سجل خدمة غير حساسة تملكها.', 'On your own device or local lab, record a normal process name and state, then inspect a non-sensitive service you own.'],
      mastery: ['اذكر معلومتين تسجلهما قبل إجراء تغيير، ومعلومة يجب تنقيحها قبل مشاركة سجل.', 'Name two facts to capture before a change and one item to redact before sharing a log.'],
      pitfalls: ['لا تقتل عملية مجهولة أو خدمة إنتاجية لمجرد أنها تستهلك موارد؛ تحقق من المالك والأثر أولاً.', 'Do not kill an unknown process or production service just because it uses resources; identify ownership and impact first.'],
      source: ['systemd: systemctl manual', 'https://www.freedesktop.org/software/systemd/man/latest/systemctl.html']
    },
    {
      id: 'git-review-safe', area: 'programming', level: 'beginner',
      title: ['مراجعة التغييرات قبل Git commit', 'Reviewing changes before a Git commit'],
      goal: ['افحص التغييرات وتجنب تضمين أسرار أو ملفات غير مقصودة.', 'Inspect changes and avoid committing secrets or unintended files.'],
      lesson: ['Git يسجل لقطات من الملفات المضافة إلى الفهرس. راجع git status وgit diff قبل الإضافة، ثم افحص ما سيُسجل بعد git add. ملفات .env والمفاتيح الخاصة والبيانات الشخصية لا ينبغي أن تدخل المستودع. إذا تسرب سر، ألغِه وبدّله؛ حذف الملف لاحقاً لا يبطل السر.', 'Git records snapshots of staged files. Review git status and git diff before staging, then inspect what will be committed after git add. .env files, private keys and personal data should not enter a repository. If a secret leaks, revoke and rotate it; deleting the file later does not invalidate it.'],
      example: ['git diff --cached يتيح مراجعة المحتوى الذي سيذهب إلى الالتزام بعد الإضافة.', 'git diff --cached lets you review the content that will enter the commit after staging.'],
      practice: ['في مشروع تجريبي، عدّل سطراً، افحص الفرق قبل وبعد الإضافة، ثم ألغ التغيير غير المرغوب.', 'In a test project, edit one line, inspect the diff before and after staging, then unstage an unwanted change.'],
      mastery: ['اشرح لماذا لا يكفي git status لاكتشاف قيمة سرية أضيفت لملف.', 'Explain why git status alone cannot reveal a secret value added to a file.'],
      pitfalls: ['لا ترفع ملفات إعدادات محلية لمجرد أن التطبيق يحتاجها؛ استخدم أمثلة خالية من الأسرار.', 'Do not commit local configuration just because the app needs it; use secret-free examples.'],
      source: ['Git documentation: git diff', 'https://git-scm.com/docs/git-diff']
    },
    {
      id: 'python-types-validation', area: 'programming', level: 'beginner',
      title: ['أنواع بيانات Python والتحقق', 'Python data types and validation'],
      goal: ['اختر نوعاً واضحاً للبيانات وتحقق من المدخلات قبل استخدامها.', 'Choose clear data types and validate input before using it.'],
      lesson: ['السلاسل والأعداد والقوائم والقواميس تمثل أشكال بيانات مختلفة. لا تحول نص المستخدم إلى رقم أو مسار دون التحقق من صيغته وحدوده. تحقق من الحالة غير الصالحة برسالة مفهومة، وافصل التحقق عن منطق العمل. نوع البيانات يساعد على الوضوح لكنه لا يجعل القيمة موثوقة تلقائياً.', 'Strings, numbers, lists and dictionaries represent different data. Do not convert user text into a number or path without checking its format and bounds. Handle invalid cases with a clear message and separate validation from business logic. A data type improves clarity but does not make a value trustworthy.'],
      example: ['تحقق أن عدد الصفحات عدد صحيح موجب ضمن حد معقول قبل استخدامه في استعلام.', 'Validate that a page count is a positive integer within a reasonable limit before using it in a query.'],
      practice: ['اكتب دالة تقبل عمراً بين 0 و120 وترفض النص والأعداد خارج المجال، دون حفظ بيانات شخصية.', 'Write a function accepting an age from 0 to 120 and rejecting text or out-of-range values; do not store personal data.'],
      mastery: ['اختبر الدالة بقيمة صحيحة وحدّين وقيمة بنوع خاطئ.', 'Test the function with a valid value, both boundaries and a value of the wrong type.'],
      pitfalls: ['لا تستخدم eval لمعالجة مدخل المستخدم، ولا تعتبر التحويل الناجح دليلاً كافياً على صلاحية المعنى.', 'Never use eval on user input; successful conversion alone does not prove a value is semantically valid.'],
      source: ['Python: Built-in Types', 'https://docs.python.org/3/library/stdtypes.html']
    },
    {
      id: 'javascript-dom-text', area: 'programming', level: 'beginner',
      title: ['عرض نص المستخدم بأمان في JavaScript', 'Safely rendering user text in JavaScript'],
      goal: ['اعرض نصاً غير موثوق دون تفسيره على أنه HTML.', 'Display untrusted text without interpreting it as HTML.'],
      lesson: ['النص الذي يأتي من مستخدم أو API يجب اعتباره غير موثوق. استخدم textContent عند إدراجه في عنصر DOM حتى يعرض المتصفح العلامات كنص. تجنب بناء HTML بدمج مدخلات المستخدم في innerHTML. إذا كانت هناك حاجة لتنسيق غني، استخدم تنقية موثوقة ومحددة، وقلل العناصر والسمات المسموحة.', 'Text from a user or API is untrusted. Use textContent when inserting it into the DOM so markup is displayed as text. Avoid concatenating user input into innerHTML. If rich formatting is required, use a well-maintained sanitizer with a narrow allowlist.'],
      example: ['إذا كانت القيمة تحتوي على رموز زاوية، فـ textContent يعرضها حرفياً ولا ينشئ عناصر جديدة.', 'If a value contains angle brackets, textContent displays them literally instead of creating new elements.'],
      practice: ['في صفحة محلية، اعرض النص الحرفي `"<b>test</b>"` عبر textContent وتحقق أنه لا ينشئ عنصر b.', 'On a local page, render the literal string `"<b>test</b>"` via textContent and verify it does not create a b element.'],
      mastery: ['وضح الفرق بين textContent وinnerHTML عند عرض بيانات خارجية.', 'Explain the difference between textContent and innerHTML when rendering external data.'],
      pitfalls: ['ترميز النص في مكان واحد لا يعوض التحقق من الصلاحيات أو حماية الخادم.', 'Encoding text in one place does not replace authorization checks or server-side protection.'],
      source: ['MDN: Node.textContent', 'https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent']
    },
    {
      id: 'sql-relational-model', area: 'databases', level: 'beginner',
      title: ['الجداول والمفاتيح في قواعد البيانات', 'Tables and keys in relational databases'],
      goal: ['صمم جدولين بعلاقة واضحة ومفتاح فريد لكل سجل.', 'Design two related tables with a clear relationship and unique row keys.'],
      lesson: ['الجدول يمثل نوعاً من الكيانات، والصف سجل، والعمود خاصية. المفتاح الأساسي يميز كل صف، والمفتاح الخارجي يشير إلى سجل في جدول آخر. التطبيع يقلل تكرار البيانات، لكن يجب أيضاً اختيار قيود وفهارس تخدم الاستعلامات الفعلية.', 'A table represents an entity type, a row is a record and a column is an attribute. A primary key identifies each row; a foreign key references a row elsewhere. Normalization reduces duplication, while constraints and indexes should still serve real queries.'],
      example: ['جدول orders يحمل user_id كمفتاح خارجي بدلاً من نسخ اسم المستخدم وعنوانه داخل كل طلب.', 'An orders table can hold user_id as a foreign key rather than copying a user’s name and address into every order.'],
      practice: ['ارسم users وorders وحدد المفتاح الأساسي والخارجي، ثم اكتب قاعدة تمنع طلباً بلا مالك.', 'Sketch users and orders, identify primary and foreign keys, then state a rule preventing an order without an owner.'],
      mastery: ['اشرح كيف يمنع المفتاح الخارجي سجلاً يتيماً.', 'Explain how a foreign key prevents an orphaned record.'],
      pitfalls: ['الفهرس ليس بديلاً عن قيد صحة البيانات، والإفراط في الفهارس يزيد تكلفة الكتابة.', 'An index is not a data-integrity constraint, and excess indexes increase write costs.'],
      source: ['PostgreSQL: Constraints', 'https://www.postgresql.org/docs/current/ddl-constraints.html']
    },
    {
      id: 'sql-parameterized', area: 'databases', level: 'intermediate',
      title: ['الاستعلامات المهيأة', 'Parameterized queries'],
      goal: ['افصل نص الاستعلام عن قيم المستخدم في قاعدة البيانات.', 'Separate query structure from user values in database access.'],
      lesson: ['في الاستعلام المهيأ، يرسل التطبيق بنية SQL والقيم كمعاملات منفصلة. يتولى برنامج التشغيل تمرير القيم وفق البروتوكول المناسب بدلاً من تفسيرها كجزء من بناء الاستعلام. هذا يقلل خطر حقن SQL، لكنه لا يحمي من صلاحيات خاطئة أو منطق تطبيق غير آمن.', 'With a parameterized query, the application sends SQL structure and values separately. The driver binds values instead of treating them as query syntax. This reduces SQL injection risk, but does not fix incorrect permissions or unsafe application logic.'],
      example: ['استخدم WHERE id = $1 مع تمرير المعرّف كمعامل، لا بدمجه داخل سلسلة SQL.', 'Use WHERE id = $1 and pass the identifier as a parameter instead of concatenating it into SQL.'],
      practice: ['اكتب استعلام قراءة تجريبياً بمعامل placeholder في لغة تختارها، ثم تحقق من توثيق مكتبة قاعدة البيانات.', 'Write a sample read-only query with a placeholder in your chosen language, then verify the database library documentation.'],
      mastery: ['حدد الجزء الثابت من الاستعلام والجزء الذي يجب تمريره كمعامل.', 'Identify the fixed query structure and the value that must be bound as a parameter.'],
      pitfalls: ['أسماء الأعمدة واتجاه الترتيب لا تقبل دائماً كقيم معاملات؛ استخدم قائمة سماح ثابتة لها.', 'Column names and sort direction are not always bindable values; use a fixed allowlist for them.'],
      source: ['OWASP: SQL Injection Prevention Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html']
    },
    {
      id: 'authn-authz', area: 'appsec', level: 'beginner',
      title: ['المصادقة مقابل التفويض', 'Authentication versus authorization'],
      goal: ['فرّق بين إثبات الهوية والتحقق من الإذن لعملية أو مورد.', 'Distinguish identity verification from permission to perform an action.'],
      lesson: ['المصادقة تجيب: من المستخدم؟ والتفويض يجيب: ما الذي يسمح له فعله؟ نجاح تسجيل الدخول لا يعني امتلاك حق قراءة كل سجل أو تغيير دور. يجب فرض التفويض عند كل طلب على جهة موثوقة، مع التحقق من ملكية المورد ومن الدور والنطاق المطلوبين.', 'Authentication answers who a user is; authorization answers what they may do. Successful login does not grant access to every record or role change. Enforce authorization at every request in a trusted layer, checking resource ownership, role and requested scope.'],
      example: ['قد يكون المستخدم مسجلاً، لكنه لا يستطيع قراءة طلب خدمة يخص مستخدماً آخر.', 'A user may be signed in but still be unable to read another user’s service request.'],
      practice: ['اكتب جدولاً من ثلاث أدوار وعملية لكل دور، وحدد نقطة فرض الإذن في الخادم أو قاعدة البيانات.', 'Create a table of three roles and one action per role; identify where the server or database enforces each permission.'],
      mastery: ['اشرح لماذا إخفاء زر الإدارة في الواجهة ليس تفويضاً كافياً.', 'Explain why hiding an admin button in the UI is not sufficient authorization.'],
      pitfalls: ['لا تثق بدور يرسله المتصفح ولا تفترض أن معرفاً عشوائياً يمنع الوصول غير المصرح.', 'Do not trust a role sent by the browser or assume a random identifier prevents unauthorized access.'],
      source: ['OWASP: Authorization Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html']
    },
    {
      id: 'password-storage', area: 'appsec', level: 'intermediate',
      title: ['تخزين كلمات المرور', 'Password storage'],
      goal: ['اختر تخزيناً يقلل أثر تسرب قاعدة بيانات حسابات.', 'Choose storage that reduces the impact of an account-database leak.'],
      lesson: ['كلمة المرور لا تُخزن كنص مكشوف ولا تُشفّر بتشفير قابل للعكس لأغراض تسجيل الدخول المعتاد. تستخدم الأنظمة تجزئة مخصصة لكلمات المرور بطيئة ومكلفة مثل Argon2id أو scrypt أو bcrypt مع salt فريد، وتضبط الكلفة وفق البيئة. خدمة مصادقة موثوقة قد تدير هذه التفاصيل.', 'Passwords should not be stored in plaintext or reversibly encrypted for ordinary login. Systems use purpose-built, intentionally expensive password hashes such as Argon2id, scrypt or bcrypt with a unique salt and tuned work factor. A reputable identity service may manage these details.'],
      example: ['يُخزن النظام ناتج التجزئة والمعاملات اللازمة للتحقق، لا كلمة المرور الأصلية.', 'The system stores the hash and verification parameters, not the original password.'],
      practice: ['ارسم تدفق تسجيل مبسطاً يوضح إدخال كلمة المرور ثم التجزئة والتحقق، من دون استخدام كلمة مرور حقيقية.', 'Diagram a simplified signup and verification flow without using a real password.'],
      mastery: ['اشرح فائدة salt ولماذا لا تكفي SHA-256 العامة وحدها لتخزين كلمات المرور.', 'Explain the purpose of a salt and why plain SHA-256 alone is not suitable for password storage.'],
      pitfalls: ['لا تخترع خوارزمية تشفير أو تخزين كلمات مرور بنفسك، ولا تسجل كلمة المرور في السجلات.', 'Do not invent your own password hashing scheme or log passwords.'],
      source: ['OWASP: Password Storage Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html']
    },
    {
      id: 'xss-output-encoding', area: 'appsec', level: 'intermediate',
      title: ['ترميز المخرجات ومنع XSS', 'Output encoding and XSS prevention'],
      goal: ['اختَر طريقة عرض تتناسب مع سياق النص ولا تشغّل محتوى غير موثوق.', 'Choose context-appropriate rendering and never execute untrusted content.'],
      lesson: ['XSS يحدث عندما يصل محتوى غير موثوق إلى سياق ينفذه المتصفح كتعليمات. استخدم واجهات نصية آمنة، وشفّر المخرجات بحسب سياق HTML أو السمة أو JavaScript أو URL. CSP طبقة دفاع إضافية وليست بديلاً عن الترميز أو إصلاح مصدر المشكلة.', 'XSS occurs when untrusted content reaches a context where the browser executes it as instructions. Use safe text APIs and encode output for its HTML, attribute, JavaScript or URL context. CSP is an additional defense, not a replacement for encoding or fixing the source.'],
      example: ['قيمة مستخدم في نص عنصر HTML تحتاج ترميزاً مناسباً للسياق؛ لا تضعها داخل مقطع script.', 'A user value in HTML text needs context-appropriate encoding; do not interpolate it into a script block.'],
      practice: ['راجع قالباً محلياً تجريبياً وابحث عن إدراج بيانات خارجية في HTML، ثم استبدله بواجهة آمنة لعرض النص.', 'Review a local training template for external data inserted into HTML, then replace it with a safe text-rendering API.'],
      mastery: ['اذكر طبقتين دفاعيتين مستقلتين وحدود إحداهما.', 'Name two independent defensive layers and one limitation of either.'],
      pitfalls: ['الترميز المزدوج أو الترميز لسياق خاطئ قد يفشل؛ لا تستخدم تعبيرات regex كبديل عن مكتبة موثوقة.', 'Double encoding or encoding for the wrong context can fail; do not replace a trusted encoder with ad hoc regex.'],
      source: ['OWASP: Cross Site Scripting Prevention Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html']
    },
    {
      id: 'csrf-cookies', area: 'appsec', level: 'intermediate',
      title: ['الجلسات وخصائص ملفات الارتباط', 'Sessions and cookie attributes'],
      goal: ['قلل مخاطر سرقة الجلسة والطلبات غير المقصودة بإعدادات مناسبة.', 'Reduce session theft and unintended request risks with appropriate settings.'],
      lesson: ['ملف الارتباط يحمل معرّف جلسة أو بيانات يحددها التطبيق. خصائص Secure تقصر الإرسال على HTTPS، وHttpOnly تمنع قراءة الملف من JavaScript، وSameSite تقلل بعض الطلبات العابرة للمواقع. هذه الخصائص لا تحل كل مخاطر CSRF أو XSS؛ صمم آليات CSRF بحسب نموذج المصادقة والطلبات.', 'A cookie may carry a session identifier or application-defined data. Secure limits transmission to HTTPS, HttpOnly prevents JavaScript access, and SameSite reduces some cross-site requests. These attributes do not solve every CSRF or XSS risk; design CSRF defenses for the authentication and request model.'],
      example: ['جلسة دخول حساسة تستخدم معرّفاً عشوائياً قصير العمر وخصائص cookie المناسبة للمنصة.', 'A sensitive login session uses a random, short-lived identifier and cookie attributes appropriate to the platform.'],
      practice: ['افحص خصائص cookie لمشروع محلي تملكه عبر أدوات المطور، واكتب ما هو مفعّل وما يحتاج مراجعة.', 'Inspect cookie attributes for a local project you own using developer tools and note what is enabled or needs review.'],
      mastery: ['اشرح وظيفة Secure وHttpOnly وSameSite دون اعتبارها بدائل متبادلة.', 'Explain Secure, HttpOnly and SameSite without treating them as interchangeable.'],
      pitfalls: ['لا تخزن رموز الجلسات في localStorage لمجرد سهولة الوصول إليها، وراجع تصميم CSRF كاملاً.', 'Do not put session tokens in localStorage merely for convenience; review the full CSRF design.'],
      source: ['OWASP: Session Management Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html']
    },
    {
      id: 'rls-data-boundaries', area: 'databases', level: 'intermediate',
      title: ['حدود البيانات باستخدام RLS', 'Data boundaries with RLS'],
      goal: ['صمم سياسة صفوف تسمح للمستخدم ببياناته فقط وتختبر الرفض أيضاً.', 'Design a row policy that permits only a user’s own data and test denial too.'],
      lesson: ['أمن مستوى الصف يطبق شروط الوصول داخل قاعدة البيانات لكل صف، وهو مفيد عندما تتصل التطبيقات بالبيانات مباشرة عبر API. السياسة الآمنة تكون مغلقة افتراضياً وتحدد بوضوح هوية المستخدم والعملية. اختبر حالات السماح والمنع، ولا تعتمد على إخفاء الصفوف في الواجهة.', 'Row-level security applies access rules to each database row and is useful when apps access data through an API. A safe policy is closed by default and explicitly defines user identity and operation. Test both allowed and denied cases; do not rely on hiding rows in the UI.'],
      example: ['سياسة قراءة جدول ملاحظات تتحقق أن owner_id يطابق هوية الجلسة الحالية.', 'A read policy for a notes table checks that owner_id matches the current session identity.'],
      practice: ['على مشروع تجريبي، اكتب مصفوفة اختبار: مستخدم يقرأ صفه، مستخدم آخر يرفض، وزائر بلا جلسة يرفض.', 'In a test project, write a test matrix: owner can read, another user is denied, and an anonymous visitor is denied.'],
      mastery: ['اشرح لماذا تحتاج اختبار UPDATE وDELETE مستقلاً عن SELECT.', 'Explain why UPDATE and DELETE require tests separate from SELECT.'],
      pitfalls: ['سياسة permissive عامة قد تفتح الجدول؛ راجع كل السياسات والأدوار وواجهات الكتابة.', 'A broad permissive policy can expose a table; review every policy, role and write path.'],
      source: ['PostgreSQL: Row Security Policies', 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html']
    },
    {
      id: 'logging-privacy', area: 'blue-team', level: 'intermediate',
      title: ['سجلات مفيدة دون تسريب الخصوصية', 'Useful logs without leaking privacy'],
      goal: ['اختر حقولاً تساعد التحقيق وتستبعد الأسرار والبيانات غير اللازمة.', 'Choose investigation-useful fields while excluding secrets and unnecessary data.'],
      lesson: ['السجل الجيد يجيب منطقياً: متى حدثت العملية، ما نوعها، ما النتيجة، وما معرف الارتباط؟ اجمع الحد الأدنى اللازم، وحدد مدة الاحتفاظ ومن يقرأ السجل. لا تسجل كلمات مرور أو رموز جلسات أو محتوى شخصياً غير مطلوب. احم السجلات من التعديل وراقب الوصول إليها.', 'Useful logs answer when an action occurred, its type and outcome, and a correlation identifier. Collect the minimum needed, set retention and restrict readership. Never log passwords, session tokens or unnecessary personal content. Protect logs from tampering and monitor access.'],
      example: ['سجل دخول قد يحفظ وقتاً ونتيجة ومعرف حدث، لا كلمة المرور أو رمز الجلسة.', 'A sign-in log may record time, outcome and event ID, never the password or session token.'],
      practice: ['راجع نموذج سجل تجريبي واستبدل البريد الكامل بمعرف داخلي، واحذف أي رمز أو نص خاص.', 'Review a sample log, replace a full email with an internal identifier and remove any token or private text.'],
      mastery: ['حدد 3 حقول تشغيلية مفيدة و3 فئات بيانات لا ينبغي تسجيلها.', 'Name three useful operational fields and three data categories that should not be logged.'],
      pitfalls: ['السجلات غير المحمية تصبح قاعدة بيانات حساسة؛ طبّق صلاحيات واحتفاظاً وحذفاً آمناً.', 'Unprotected logs become a sensitive database; apply access controls, retention and safe deletion.'],
      source: ['OWASP: Logging Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html']
    },
    {
      id: 'incident-triage', area: 'blue-team', level: 'intermediate',
      title: ['فرز التنبيهات والاستجابة الأولية', 'Alert triage and initial response'],
      goal: ['رتب التنبيه بحسب الأثر والأدلة والسياق قبل اتخاذ إجراء.', 'Prioritize an alert by impact, evidence and context before acting.'],
      lesson: ['التنبيه إشارة تحتاج تحققاً، وليس حكماً نهائياً بحدوث اختراق. اجمع التوقيت ومصدر الإشارة والأصول المتأثرة، قارنها بالنشاط المتوقع، ثم وثق قرار التصعيد أو الإغلاق. عند وجود خطر مستمر، اتبع خطة المؤسسة للتصعيد والاحتواء مع الحفاظ على الأدلة.', 'An alert is a signal to investigate, not proof of compromise. Collect timing, source and affected assets, compare with expected activity, then document escalation or closure. For ongoing risk, follow the organization’s escalation and containment plan while preserving evidence.'],
      example: ['تنبيه تسجيل دخول جديد يصبح أولوية أعلى إذا صاحبه تغيير بريد الاسترداد أو إنشاء جلسة غير معروفة.', 'A new sign-in alert becomes higher priority if followed by a recovery-email change or an unknown session.'],
      practice: ['حلل سيناريو ورقي بثلاثة أحداث زمنية، واكتب ما تعرفه وما لا تعرفه وأول إجراء آمن.', 'Analyze a paper scenario with three timed events and write what is known, unknown and the first safe action.'],
      mastery: ['افصل بين الملاحظة والفرضية والنتيجة في تقرير قصير.', 'Separate observation, hypothesis and conclusion in a short report.'],
      pitfalls: ['لا تحذف الأدلة أو تواجه شخصاً اعتماداً على تنبيه منفرد؛ اتبع إجراءات المؤسسة.', 'Do not delete evidence or confront anyone based on one alert; follow organizational procedures.'],
      source: ['CISA: Incident Response', 'https://www.cisa.gov/topics/cyber-threats-and-advisories/incident-response']
    },
    {
      id: 'backups-recovery', area: 'blue-team', level: 'beginner',
      title: ['النسخ الاحتياطي والاستعادة', 'Backups and recovery'],
      goal: ['خطط لاستعادة بيانات اختبارية وحدد كيف ستتحقق من نجاحها.', 'Plan a restore of test data and define how to verify it succeeded.'],
      lesson: ['وجود نسخة احتياطية لا يثبت إمكانية الاستعادة. حدد البيانات والأولوية ونقطة الاستعادة المطلوبة، وخزن نسخة منفصلة عن النظام الأساسي مع صلاحيات محدودة. اختبر الاستعادة دورياً في بيئة معزولة، وسجل زمنها والبيانات التي لم تستعد.', 'Having a backup does not prove it can be restored. Define data, priority and recovery point; store a copy separate from the primary system with restricted access. Test restores periodically in an isolated environment and record duration and gaps.'],
      example: ['قبل تحديث قاعدة بيانات تجريبية، خذ نسخة واستعدها في قاعدة منفصلة للتحقق من سلامتها.', 'Before updating a test database, back it up and restore it into a separate database to verify integrity.'],
      practice: ['اكتب خطة استعادة لمجلد تجريبي: موقع النسخة، المسؤول، خطوات التحقق، والحد الأقصى للوقت.', 'Write a restore plan for a test folder: backup location, owner, verification steps and maximum duration.'],
      mastery: ['عرّف RPO وRTO بمثال واقعي لمشروع تدريبي.', 'Define RPO and RTO with a realistic training-project example.'],
      pitfalls: ['النسخة المتصلة دائماً بصلاحيات كاملة قد تتأثر بنفس الحادث؛ افصلها واختبرها.', 'A permanently connected full-access backup may be affected by the same incident; isolate and test it.'],
      source: ['CISA: Secure Our World - Backups', 'https://www.cisa.gov/secure-our-world']
    },
    {
      id: 'threat-modeling', area: 'appsec', level: 'intermediate',
      title: ['نمذجة التهديدات للمبتدئين', 'Threat modeling fundamentals'],
      goal: ['سجل الأصول وحدود الثقة والتهديدات وإجراءات تخفيف قابلة للتحقق.', 'Record assets, trust boundaries, threats and verifiable mitigations.'],
      lesson: ['نمذجة التهديدات طريقة منظمة للتفكير في ما تحميه، من يتفاعل معه، وأين تعبر البيانات حدود الثقة. ابدأ برسم النظام وتدفقات البيانات، ثم حدد ما قد يسوء وأثره، واختر تخفيفات واختبارات. النموذج يتغير مع التصميم ولا يثبت أن النظام آمن بالكامل.', 'Threat modeling is a structured way to reason about assets, actors and trust boundaries. Start with a system and data-flow diagram, identify what could go wrong and its impact, then choose mitigations and tests. The model changes with design and does not prove a system is fully secure.'],
      example: ['نموذج صفحة دخول يتضمن المتصفح وخدمة الهوية وقاعدة البيانات وحدود الثقة بينهما.', 'A login-page model includes the browser, identity service, database and trust boundaries between them.'],
      practice: ['ارسم تدفق تسجيل دخول لتطبيق تجريبي وحدد أصلين وحدي ثقة وخطرين وإجراءين دفاعيين.', 'Diagram sign-in for a training app and identify two assets, two trust boundaries, two threats and two mitigations.'],
      mastery: ['اربط كل خطر بتخفيف واختبار يثبت السلوك المتوقع.', 'Connect each threat to a mitigation and a test that verifies expected behavior.'],
      pitfalls: ['لا تحصر التفكير في أداة واحدة أو قائمة ثابتة؛ ابدأ من النظام والأصول وسياق الاستخدام.', 'Do not reduce the work to one tool or static checklist; start with system, assets and context.'],
      source: ['OWASP: Threat Modeling Process', 'https://owasp.org/www-community/Threat_Modeling_Process']
    },
    {
      id: 'secure-api-errors', area: 'appsec', level: 'intermediate',
      title: ['تصميم أخطاء API الآمنة', 'Designing safe API errors'],
      goal: ['قدم خطأ مفيداً للمستخدم دون كشف تفاصيل داخلية أو أسرار.', 'Give users useful errors without exposing internal details or secrets.'],
      lesson: ['استجابة الخطأ يجب أن تعطي العميل حالة مناسبة ورسالة عامة ومعرفاً يمكن لفريق الدعم تتبعه. التفاصيل التقنية توضع في سجل داخلي محدود الصلاحية بعد تنقيح الأسرار. تحقق من المدخلات والصلاحيات قبل العمل، ولا تجعل اختلاف الرسائل يكشف وجود حساب خاص.', 'An error response should give clients an appropriate status, a general message and a correlation ID for support. Technical details belong in restricted internal logs after secret redaction. Validate inputs and permissions before acting, and avoid messages that reveal whether a private account exists.'],
      example: ['أعد "تعذر إكمال الطلب" مع request ID، وسجل سبباً داخلياً لا يحتوي رمز جلسة أو كلمة مرور.', 'Return “Unable to complete request” with a request ID, and log an internal reason without a session token or password.'],
      practice: ['صمم استجابة فشل تحقق واستجابة فشل داخليتين، وحدد ما يظهر للمستخدم وما يبقى في السجل.', 'Design a validation failure and an internal failure response; specify what users see and what stays in logs.'],
      mastery: ['راجع كل استجابة وتأكد أنها لا تتضمن stack trace أو سرّاً أو بيانات مستخدم آخر.', 'Review each response for stack traces, secrets or another user’s data.'],
      pitfalls: ['إخفاء كل الأخطاء برسالة 200 يجعل التكامل والمراقبة أصعب وقد يخفي فشلاً حقيقياً.', 'Returning 200 for every error makes integrations and monitoring harder and may hide real failures.'],
      source: ['OWASP: Error Handling Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html']
    },
    {
      id: 'authorization-scope-reporting', area: 'ethics', level: 'beginner',
      title: ['النطاق والتفويض والإفصاح المسؤول', 'Scope, authorization and responsible disclosure'],
      goal: ['حدد الأنظمة المصرح بها وحدود الاختبار وطريقة الإبلاغ قبل البدء.', 'Define authorized systems, test boundaries and reporting path before starting.'],
      lesson: ['الإذن يجب أن يحدد الأصول والنطاق والزمن والأساليب المسموحة وجهة التواصل. امتلاك حساب أو معرفة عنوان موقع لا يعني الإذن باختباره. أوقف العمل إذا ظهر نظام خارج النطاق أو بيانات أشخاص آخرين، وسجل أقل دليل لازم ثم أبلغ الجهة عبر قناة خاصة مسؤولة.', 'Authorization should define assets, scope, timeframe, permitted methods and contact. Having an account or knowing a site address is not permission to test it. Stop if an out-of-scope system or another person’s data appears; preserve minimal evidence and report privately through the responsible channel.'],
      example: ['تفويض مكتوب على بيئة staging لا يمتد تلقائياً إلى الإنتاج أو نطاق فرعي آخر.', 'Written authorization for a staging environment does not automatically extend to production or another subdomain.'],
      practice: ['اكتب قائمة نطاق لمختبر تملكه: الأصول المشمولة، المستثناة، المدة، جهة اتصال، وقاعدة توقف.', 'Write a scope sheet for a lab you own: included assets, exclusions, timeframe, contact and stop condition.'],
      mastery: ['حدد ما ستفعله إذا وصلت بالخطأ إلى بيانات حقيقية أو هدف خارج النطاق.', 'State what you would do if you accidentally encounter real data or an out-of-scope target.'],
      pitfalls: ['لا تنشر إثباتاً يكشف بيانات أو خطوات قابلة لإساءة الاستخدام؛ اتبع سياسة الإفصاح واتفاق الجهة.', 'Do not publish proof that exposes data or enables misuse; follow the disclosure policy and the organization’s agreement.'],
      source: ['CISA: Vulnerability Disclosure Policy', 'https://www.cisa.gov/vulnerability-disclosure-policy']
    },
    {
      id: 'service-scope-estimation', area: 'professional-practice', level: 'beginner',
      title: ['تقدير نطاق خدمة تقنية', 'Estimating a technical service scope'],
      goal: ['حوّل طلباً عاماً إلى نطاق ومخرجات وحدود قبول مكتوبة.', 'Turn a vague request into written scope, deliverables and acceptance criteria.'],
      lesson: ['التقدير المهني يبدأ بالأسئلة عن الهدف والمستخدمين والقيود والاعتماديات والمحتوى والتسليم. اقسم العمل إلى مهام، اذكر ما هو خارج النطاق، وضع افتراضات ومراجعات ووقت اختبار. السعر والمدة تقديران يتغيران إذا تغير النطاق، ولا تَعِد بنتائج لا تملك السيطرة عليها.', 'Professional estimation starts with goals, users, constraints, dependencies, content and delivery. Break work into tasks, state exclusions, assumptions, reviews and testing time. Price and duration are estimates that change with scope; do not promise outcomes outside your control.'],
      example: ['بدلاً من "موقع كامل"، حدد عدد الصفحات والنماذج واللغات والتكاملات ومن يوفر المحتوى.', 'Instead of “a full website,” define page count, forms, languages, integrations and who supplies content.'],
      practice: ['اكتب موجزاً من صفحة لمشروع تجريبي يضم الهدف وثلاثة مخرجات وثلاثة استثناءات ومعيار قبول.', 'Write a one-page brief for a sample project with its goal, three deliverables, three exclusions and acceptance criteria.'],
      mastery: ['استخرج خمسة أسئلة توضيح قبل إعطاء تقدير أولي.', 'List five clarification questions to ask before giving an initial estimate.'],
      pitfalls: ['لا تستخدم أسعاراً تعليمية كعرض ملزم أو تضمن الربح؛ تحقق من التكاليف والمتطلبات المحلية.', 'Do not treat learning-example prices as a binding quote or guarantee profit; verify costs and local requirements.'],
      source: ['Atlassian: Project planning', 'https://www.atlassian.com/work-management/project-management/project-planning']
    }
  ];
})();
