/* EA knowledge content. Static, curated, bilingual. All links are official project sites. */
window.EA_CONTENT = {
  cats: {
    network: { ar: "الشبكات والمراقبة", en: "Network & Monitoring" },
    web: { ar: "أمان الويب", en: "Web Security" },
    analysis: { ar: "التحليل والهندسة العكسية", en: "Analysis & Reverse Engineering" },
    defense: { ar: "الدفاع والخصوصية", en: "Defense & Privacy" },
    os: { ar: "أنظمة", en: "Operating Systems" },
    dev: { ar: "أدوات المبرمجين", en: "Developer Tools" }
  },

  /* [id, cat, name, url, desc_ar, desc_en] */
  tools: [
    ["wireshark", "network", "Wireshark", "https://www.wireshark.org", "أشهر محلل لحزم الشبكة، يعرض ما يمر في شبكتك بالتفصيل. ممتاز لتعلم البروتوكولات.", "The most popular network protocol analyzer. Great for learning how protocols really work."],
    ["nmap", "network", "Nmap", "https://nmap.org", "اكتشاف الأجهزة والخدمات المفتوحة على الشبكة. استعمله على شبكتك أو بتفويض صريح فقط.", "Network discovery and security auditing. Use it only on your own network or with explicit authorization."],
    ["suricata", "network", "Suricata", "https://suricata.io", "نظام مفتوح المصدر لكشف ومنع التسلل ومراقبة أمن الشبكة.", "Open-source intrusion detection/prevention and network security monitoring engine."],
    ["wazuh", "network", "Wazuh", "https://wazuh.com", "منصة مفتوحة المصدر لمراقبة الأمن وكشف التهديدات وتجميع السجلات (SIEM/XDR).", "Open-source security monitoring platform for threat detection and log analysis (SIEM/XDR)."],
    ["burp", "web", "Burp Suite Community", "https://portswigger.net/burp/communitydownload", "وكيل (Proxy) لفحص تطبيقات الويب وفهم الطلبات والاستجابات. للأنظمة المصرح بها فقط.", "Intercepting proxy for inspecting web traffic and testing web apps. Authorized targets only."],
    ["zap", "web", "OWASP ZAP", "https://www.zaproxy.org", "أداة مجانية مفتوحة المصدر من OWASP لفحص أمان تطبيقات الويب.", "Free, open-source web application security scanner from OWASP."],
    ["ghidra", "analysis", "Ghidra", "https://ghidra-sre.org", "إطار هندسة عكسية مفتوح المصدر لتحليل البرامج المترجمة.", "Open-source reverse engineering framework for analyzing compiled software."],
    ["autopsy", "analysis", "Autopsy", "https://www.autopsy.com", "منصة للتحليل الجنائي الرقمي وفحص الأقراص والأدلة الرقمية.", "Digital forensics platform for examining disks and digital evidence."],
    ["volatility", "analysis", "Volatility Foundation", "https://www.volatilityfoundation.org", "إطار لتحليل ذاكرة الأجهزة (RAM) في التحقيق الرقمي والاستجابة للحوادث.", "Memory forensics framework for incident response and investigations."],
    ["virustotal", "analysis", "VirusTotal", "https://www.virustotal.com", "افحص ملفاً أو رابطاً مشبوهاً بعشرات المحركات. لا ترفع ملفات حساسة أو خاصة.", "Scan a suspicious file or URL with many engines. Never upload sensitive or private files."],
    ["cyberchef", "analysis", "CyberChef", "https://gchq.github.io/CyberChef/", "سكين سويسري لتحويل وتحليل البيانات: ترميز، تشفير، ضغط، وغيرها. يعمل بالمتصفح.", "The Cyber Swiss Army Knife for encoding, decoding, hashing and data analysis. Runs in your browser."],
    ["bitwarden", "defense", "Bitwarden", "https://bitwarden.com", "مدير كلمات مرور مفتوح المصدر. استعمل كلمة مرور فريدة وقوية لكل حساب.", "Open-source password manager. Use a unique, strong password for every account."],
    ["keepassxc", "defense", "KeePassXC", "https://keepassxc.org", "مدير كلمات مرور يعمل بدون إنترنت وتبقى قاعدة بياناتك عندك.", "Offline password manager. Your database stays with you."],
    ["hibp", "defense", "Have I Been Pwned", "https://haveibeenpwned.com", "تحقق هل ظهر بريدك في تسريبات بيانات معروفة، وغيّر كلمات المرور إذا ظهر.", "Check whether your email appeared in known data breaches, and rotate passwords if it did."],
    ["veracrypt", "defense", "VeraCrypt", "https://www.veracrypt.fr", "تشفير الأقراص والحاويات لحماية بياناتك إذا ضاع جهازك.", "Disk and container encryption to protect your data if a device is lost."],
    ["signal", "defense", "Signal", "https://signal.org", "تطبيق مراسلة مشفر من طرف إلى طرف ومفتوح المصدر.", "End-to-end encrypted, open-source messaging app."],
    ["kali", "os", "Kali Linux", "https://www.kali.org", "توزيعة لينكس لاختبار الاختراق المصرح به. تعلّم عليها في مختبر خاص بك فقط.", "Linux distribution for authorized penetration testing. Learn on your own lab only."],
    ["vscode", "dev", "Visual Studio Code", "https://code.visualstudio.com", "محرر أكواد مجاني وخفيف وفيه آلاف الإضافات لكل لغة.", "Free, lightweight code editor with thousands of extensions for every language."],
    ["git", "dev", "Git", "https://git-scm.com", "نظام التحكم بالنسخ. أساسي لأي مبرمج ولأي مشروع.", "Version control. Essential for every developer and every project."],
    ["docker", "dev", "Docker", "https://www.docker.com", "شغّل تطبيقاتك ومختبراتك داخل حاويات معزولة وبسهولة.", "Run apps and labs in isolated containers with ease."],
    ["regex101", "dev", "Regex101", "https://regex101.com", "جرّب التعابير النمطية (Regex) وافهمها خطوة بخطوة.", "Test and understand regular expressions step by step."],
    ["jwtio", "dev", "jwt.io", "https://jwt.io", "مرجع ومفكك لرموز JWT مع شرح للبنية والخوارزميات.", "JWT reference and debugger with an explanation of structure and algorithms."]
  ],

  /* [group, name, url, desc_ar, desc_en] */
  platforms: [
    ["practice", "PortSwigger Web Security Academy", "https://portswigger.net/web-security", "دورة ومختبرات مجانية ممتازة لأمان الويب، مبنية للتعلم القانوني.", "Excellent free web security training with hands-on labs."],
    ["practice", "TryHackMe", "https://tryhackme.com", "مسارات تعليمية تفاعلية للمبتدئين بمختبرات جاهزة داخل المتصفح.", "Beginner-friendly guided learning paths with ready-made browser labs."],
    ["practice", "Hack The Box", "https://www.hackthebox.com", "منصة تدريب وتحديات للمستوى المتوسط والمتقدم في بيئات قانونية.", "Training and challenges for intermediate to advanced learners in legal environments."],
    ["practice", "OverTheWire", "https://overthewire.org/wargames/", "ألعاب تعليمية تبدأ من أساسيات لينكس (سلسلة Bandit) وتتدرج للأصعب.", "Learning wargames starting with Linux basics (the Bandit series) and getting harder."],
    ["practice", "picoCTF", "https://picoctf.org", "مسابقة وتحديات CTF تعليمية مناسبة للمبتدئين.", "Beginner-friendly educational CTF competition and practice challenges."],
    ["reference", "OWASP Top 10", "https://owasp.org/www-project-top-ten/", "أهم عشر مخاطر أمنية لتطبيقات الويب. أول مرجع لازم تقرأه.", "The ten most critical web application security risks. The first reference to read."],
    ["reference", "MITRE ATT&CK", "https://attack.mitre.org", "قاعدة معرفة بأساليب المهاجمين الحقيقية، مفيدة جداً للمدافعين.", "A knowledge base of real attacker techniques, extremely useful for defenders."],
    ["reference", "NIST NVD", "https://nvd.nist.gov", "قاعدة بيانات الثغرات الوطنية الأمريكية للبحث عن ثغرات CVE.", "The US national vulnerability database for looking up CVEs."],
    ["reference", "CVE Program", "https://www.cve.org", "البرنامج الرسمي لترقيم وتوثيق الثغرات الأمنية المعروفة.", "The official program for identifying and cataloging known vulnerabilities."],
    ["reference", "roadmap.sh", "https://roadmap.sh", "خرائط طريق مرسومة للأمن السيبراني والويب والـ DevOps وغيرها.", "Visual roadmaps for cybersecurity, web, DevOps and more."],
    ["courses", "CS50 (Harvard)", "https://cs50.harvard.edu", "أفضل بداية لعلوم الحاسوب والبرمجة، مجاناً مع محاضرات وتمارين.", "The best start to computer science and programming, free with lectures and exercises."],
    ["courses", "freeCodeCamp", "https://www.freecodecamp.org", "تعلّم تطوير الويب والبيانات مجاناً بمشاريع عملية وشهادات.", "Learn web development and data skills for free with practical projects."],
    ["courses", "The Odin Project", "https://www.theodinproject.com", "منهج مجاني كامل لتصبح مطوّر ويب خطوة بخطوة.", "A complete free curriculum to become a web developer step by step."],
    ["courses", "MDN Web Docs", "https://developer.mozilla.org", "المرجع الأفضل لـ HTML وCSS وJavaScript وبروتوكولات الويب.", "The best reference for HTML, CSS, JavaScript and web protocols."],
    ["courses", "Linux Journey", "https://linuxjourney.com", "تعلّم لينكس من الصفر بدروس مبسطة ومرتبة.", "Learn Linux from scratch with simple, ordered lessons."],
    ["courses", "Professor Messer", "https://www.professormesser.com", "دروس فيديو مجانية لشهادات CompTIA مثل Security+.", "Free video lessons for CompTIA certifications such as Security+."]
  ],

  /* roadmaps: id, icon, title_ar, title_en, steps [ta, te, da, de] */
  roadmaps: [
    {
      id: "cyber", icon: "🛡️", ta: "خارطة طريق الأمن السيبراني", te: "Cybersecurity Roadmap",
      steps: [
        ["الأساسات", "Foundations", "افهم الشبكات (TCP/IP وDNS وHTTP) ونظام لينكس وسطر الأوامر. بدونها كل شي بعدها صعب.", "Understand networking (TCP/IP, DNS, HTTP), Linux and the command line. Everything else is harder without them."],
        ["البرمجة", "Programming", "تعلّم Python وBash لكتابة أدوات صغيرة وأتمتة المهام، ثم JavaScript لفهم الويب.", "Learn Python and Bash to automate tasks and build small tools, then JavaScript to understand the web."],
        ["مفاهيم الأمن", "Security Concepts", "ثلاثية CIA، أساسيات التشفير والتجزئة، المصادقة والتفويض، وقائمة OWASP Top 10.", "The CIA triad, basics of encryption and hashing, authentication vs authorization, and the OWASP Top 10."],
        ["التطبيق العملي القانوني", "Legal Hands-on Practice", "تدرّب في المنصات المخصصة للتعلم (TryHackMe, PortSwigger, picoCTF) وعلى مختبر خاص بك فقط. لا تختبر أنظمة لا تملكها.", "Practice on learning platforms (TryHackMe, PortSwigger, picoCTF) and on your own lab only. Never test systems you do not own."],
        ["التخصص", "Specialization", "اختر مساراً: أمان الويب، الفريق الأزرق (SOC)، التحقيق الرقمي والاستجابة للحوادث، تحليل البرمجيات الخبيثة، أو أمن السحابة.", "Pick a path: web security, blue team (SOC), digital forensics and incident response, malware analysis, or cloud security."],
        ["الشهادات والمجتمع", "Certifications & Community", "شهادات مثل Security+ وeJPT مفيدة للبداية. شارك بكتابة تحليلات وشروحات وساهم في مشاريع مفتوحة المصدر.", "Certifications like Security+ and eJPT help early on. Share by writing walkthroughs and contributing to open-source."]
      ]
    },
    {
      id: "web", icon: "🌐", ta: "خارطة طريق تطوير الويب", te: "Web Development Roadmap",
      steps: [
        ["HTML وCSS", "HTML & CSS", "هيكلة الصفحات والتنسيق والتصميم المتجاوب مع الهاتف.", "Page structure, styling and mobile-friendly responsive design."],
        ["JavaScript", "JavaScript", "اللغة الأساسية للويب: المتغيرات والدوال والـ DOM والطلبات (fetch).", "The core language of the web: variables, functions, the DOM and fetch requests."],
        ["Git وGitHub", "Git & GitHub", "تتبع تغييرات مشروعك وانشره والتعاون مع الآخرين.", "Track your project changes, publish them and collaborate with others."],
        ["الخلفية وقواعد البيانات", "Backend & Databases", "Node.js أو Python مع SQL وPostgreSQL، وفهم واجهات API.", "Node.js or Python with SQL and PostgreSQL, and understanding APIs."],
        ["أمان التطبيقات", "Application Security", "تحقق من المدخلات، استعلامات مهيأة، الحماية من XSS، إدارة الجلسات والصلاحيات.", "Input validation, parameterized queries, XSS protection, session and permission management."],
        ["النشر", "Deployment", "استضافة مجانية، HTTPS، متغيرات البيئة، ومراقبة الأخطاء.", "Free hosting, HTTPS, environment variables and error monitoring."]
      ]
    },
    {
      id: "linux", icon: "🐧", ta: "خارطة طريق لينكس والشبكات", te: "Linux & Networking Roadmap",
      steps: [
        ["سطر الأوامر", "The Command Line", "التنقل بين المجلدات، الملفات، الصلاحيات (chmod/chown)، وأوامر grep وfind.", "Navigation, files, permissions (chmod/chown), plus grep and find."],
        ["العمليات والخدمات", "Processes & Services", "أوامر ps وtop وsystemctl، وقراءة السجلات في /var/log.", "ps, top, systemctl, and reading logs in /var/log."],
        ["أساسيات الشبكات", "Networking Basics", "عناوين IP والأقنعة (CIDR) وDNS والمنافذ وكيف تنتقل الحزم.", "IP addresses, subnet masks (CIDR), DNS, ports and how packets travel."],
        ["بروتوكولات الويب", "Web Protocols", "HTTP/HTTPS وTLS وملفات تعريف الارتباط وكيف يعمل المتصفح.", "HTTP/HTTPS, TLS, cookies and how the browser works."],
        ["مراقبة وتحليل", "Monitoring & Analysis", "استعمل Wireshark لتحليل حركة شبكتك الخاصة وفهم ما يحدث فعلاً.", "Use Wireshark on your own network traffic to see what is really happening."]
      ]
    }
  ],

  /* [cat, title, author, level, desc_ar, desc_en, note_ar, note_en] */
  books: [
    ["security", "The Web Application Hacker's Handbook", "Dafydd Stuttard, Marcus Pinto", "intermediate", "مرجع كلاسيكي في أمان تطبيقات الويب وكيفية فهم الثغرات لحمايتها.", "A classic reference on web application security and understanding vulnerabilities in order to defend.", "", ""],
    ["security", "Hacking: The Art of Exploitation", "Jon Erickson", "advanced", "يشرح البرمجة بلغة C والذاكرة والشبكات لفهم كيف تعمل الثغرات من الداخل.", "Explains C programming, memory and networking to show how vulnerabilities work from the inside.", "", ""],
    ["security", "Practical Malware Analysis", "Michael Sikorski, Andrew Honig", "advanced", "الدليل العملي لتحليل البرمجيات الخبيثة بالطرق الثابتة والديناميكية.", "The hands-on guide to analyzing malware with static and dynamic techniques.", "", ""],
    ["security", "Security Engineering", "Ross Anderson", "intermediate", "كتاب شامل عن بناء أنظمة آمنة، من التشفير حتى هندسة الأنظمة الكبيرة.", "A comprehensive book on building secure systems, from cryptography to large-scale engineering.", "النسخة متاحة مجاناً من موقع المؤلف.", "A free edition is available on the author's website."],
    ["security", "The Tangled Web", "Michal Zalewski", "intermediate", "يشرح كيف يعمل أمان المتصفحات والويب ولماذا هو معقد.", "Explains how browser and web security works and why it is so complicated.", "", ""],
    ["security", "Serious Cryptography", "Jean-Philippe Aumasson", "intermediate", "مدخل عملي حديث للتشفير بدون تعقيد رياضي كبير.", "A modern, practical introduction to cryptography without heavy math.", "", ""],
    ["security", "Applied Network Security Monitoring", "Chris Sanders, Jason Smith", "intermediate", "كيف تراقب الشبكة وتكتشف الاختراقات وتحلل الحوادث (الفريق الأزرق).", "How to monitor networks, detect intrusions and investigate incidents (blue team).", "", ""],
    ["security", "The Practice of Network Security Monitoring", "Richard Bejtlich", "intermediate", "منهجية عملية لمراقبة أمن الشبكات بأدوات مفتوحة المصدر.", "A practical methodology for network security monitoring with open-source tools.", "", ""],
    ["dev", "Clean Code", "Robert C. Martin", "beginner", "كيف تكتب كوداً واضحاً وسهل الصيانة، وهذا أساس الكود الآمن أيضاً.", "How to write clear, maintainable code, which is also the base of secure code.", "", ""],
    ["dev", "The Pragmatic Programmer", "Andrew Hunt, David Thomas", "beginner", "عقلية وعادات المبرمج المحترف في العمل اليومي.", "The mindset and habits of a professional programmer in daily work.", "", ""],
    ["dev", "Eloquent JavaScript", "Marijn Haverbeke", "beginner", "تعلّم JavaScript بعمق مع تمارين ومشاريع.", "Learn JavaScript in depth with exercises and projects.", "نسخة مجانية على الإنترنت.", "A free online edition is available."],
    ["dev", "Python Crash Course", "Eric Matthes", "beginner", "أفضل كتاب للبدء ببايثون عبر مشاريع حقيقية.", "A great start to Python through real projects.", "", ""],
    ["dev", "Designing Data-Intensive Applications", "Martin Kleppmann", "advanced", "كيف تُبنى أنظمة البيانات الكبيرة: قواعد البيانات والتوزيع والموثوقية.", "How large data systems are built: databases, distribution and reliability.", "", ""],
    ["foundations", "The Linux Command Line", "William Shotts", "beginner", "من الصفر إلى كتابة سكربتات Bash، وهو أساس أي شخص في الأمن.", "From zero to writing Bash scripts; foundational for anyone in security.", "نسخة PDF مجانية من موقع المؤلف.", "A free PDF is available from the author's website."],
    ["foundations", "Computer Networking: A Top-Down Approach", "James Kurose, Keith Ross", "beginner", "أفضل شرح لكيف تعمل الشبكات والإنترنت من التطبيق نزولاً للحزم.", "The best explanation of how networks and the internet work, from the application layer down.", "", ""],
    ["foundations", "Code: The Hidden Language of Computer Hardware and Software", "Charles Petzold", "beginner", "رحلة ممتعة لفهم كيف يعمل الحاسوب فعلاً من الصفر والواحد.", "An enjoyable journey to understand how computers really work, from bits up.", "", ""]
  ],

  /* [icon, title_ar, title_en, desc_ar, desc_en] */
  tips: {
    security: [
      ["🔑", "كلمة مرور فريدة لكل حساب", "A unique password for every account", "لا تكرر كلمة المرور. استعمل مدير كلمات مرور ليولدها ويحفظها لك.", "Never reuse passwords. Use a password manager to generate and store them."],
      ["📱", "فعّل التحقق بخطوتين", "Turn on two-factor authentication", "فضّل تطبيق المصادقة أو مفتاح الأمان على الرسائل النصية قدر الإمكان.", "Prefer an authenticator app or security key over SMS whenever possible."],
      ["🎣", "انتبه من التصيّد", "Beware of phishing", "تأكد من عنوان الرابط والمرسل قبل الضغط، ولا تدخل بياناتك من رابط وصلك برسالة.", "Check the link and the sender before clicking, and never sign in through a link sent in a message."],
      ["🔄", "حدّث كل شي", "Keep everything updated", "تحديثات النظام والمتصفح والتطبيقات تسد ثغرات حقيقية يستغلها المهاجمون.", "System, browser and app updates close real holes that attackers exploit."],
      ["💾", "نسخ احتياطي 3-2-1", "Back up with 3-2-1", "ثلاث نسخ، على وسيطين مختلفين، ونسخة واحدة خارج المكان.", "Three copies, on two different media, with one copy off-site."],
      ["📶", "حذر من الواي فاي العام", "Be careful on public Wi-Fi", "تجنب الدخول لحسابات حساسة، وتأكد من HTTPS، وفكر باستعمال VPN موثوق.", "Avoid sensitive logins, make sure it is HTTPS, and consider a trusted VPN."],
      ["🧪", "تحقق من التنزيلات", "Verify your downloads", "قارن قيمة SHA-256 للملف مع القيمة الرسمية. جرّب أداة Hash بقسم الأدوات.", "Compare the file's SHA-256 with the official value. Try the Hash tool in our Tools section."],
      ["🔒", "شفّر أجهزتك", "Encrypt your devices", "فعّل تشفير القرص حتى لا تتسرب بياناتك إذا ضاع الجهاز.", "Turn on disk encryption so your data does not leak if a device is lost."],
      ["👁️", "قلّل ما تنشره", "Share less", "كل معلومة شخصية تنشرها تساعد المهاجم في الهندسة الاجتماعية وتخمين الأجوبة الأمنية.", "Every personal detail you share helps attackers with social engineering and guessing security answers."],
      ["🚨", "إذا انخرقت", "If you are breached", "غيّر كلمات المرور من جهاز نظيف، وأنهِ كل الجلسات النشطة، وفعّل التحقق بخطوتين، وراقب النشاط.", "Change passwords from a clean device, end all active sessions, enable two-factor and monitor activity."]
    ],
    dev: [
      ["🙈", "لا تضع الأسرار في الكود", "Never commit secrets", "مفاتيح API وكلمات المرور لا تدخل Git. استعمل متغيرات البيئة. وإذا تسربت بدّلها فوراً.", "API keys and passwords do not belong in Git. Use environment variables, and rotate immediately if leaked."],
      ["🧼", "تحقق من كل مدخل", "Validate all input", "اعتبر كل ما يأتي من المستخدم غير موثوق، وتحقق منه على الخادم لا الواجهة فقط.", "Treat all user input as untrusted and validate it on the server, not only in the UI."],
      ["🗃️", "استعلامات مهيأة", "Use parameterized queries", "هذا هو الدفاع الأساسي ضد حقن SQL. لا تبنِ الاستعلام بدمج النصوص.", "This is the primary defense against SQL injection. Never build queries by concatenating strings."],
      ["🧯", "رمّز المخرجات", "Escape output", "اعرض بيانات المستخدم كنص وليس HTML، لتتفادى هجمات XSS.", "Render user data as text, not HTML, to prevent XSS."],
      ["🛂", "أقل صلاحية ممكنة", "Least privilege", "أعطِ كل مستخدم وخدمة أقل صلاحيات لازمة، وافرض الصلاحيات من الخادم وقاعدة البيانات.", "Give every user and service the minimum privileges, enforced on the server and the database."],
      ["📦", "راقب الاعتماديات", "Watch your dependencies", "المكتبات القديمة فيها ثغرات. حدّثها وافحصها بأدوات مثل npm audit.", "Old libraries have vulnerabilities. Update and scan them with tools like npm audit."],
      ["🍪", "كوكيز وجلسات آمنة", "Secure cookies and sessions", "استعمل HTTPS دائماً وأعلام Secure وHttpOnly وSameSite.", "Always use HTTPS and the Secure, HttpOnly and SameSite flags."],
      ["⏱️", "حدّ المحاولات", "Rate limit", "ضع حداً لمحاولات الدخول والنماذج لتقلل التخمين والسبام.", "Limit login attempts and form submissions to reduce guessing and spam."],
      ["📝", "سجّل بدون أسرار", "Log without secrets", "سجّل الأحداث المهمة للتحقيق، لكن لا تسجل كلمات مرور أو رموز.", "Log important events for investigations, but never passwords or tokens."],
      ["👀", "مراجعة الكود", "Review code", "عين ثانية تكتشف أخطاء أمنية كثيرة قبل أن تصل للإنتاج.", "A second pair of eyes catches many security mistakes before production."]
    ],
    learn: [
      ["🧪", "تدرّب بشكل قانوني فقط", "Practice legally only", "استعمل المنصات المخصصة ومختبرك الخاص. لا تختبر أي نظام بدون تفويض مكتوب.", "Use dedicated platforms and your own lab. Never test any system without written authorization."],
      ["📓", "دوّن ملاحظاتك", "Take notes", "اكتب شرحاً لكل مختبر تحله. هذا يثبت المعلومة ويصير بورتفوليو لك.", "Write up every lab you solve. It cements the knowledge and becomes your portfolio."],
      ["🐧", "اتقن لينكس", "Master Linux", "أغلب أدوات الأمن والخوادم تعمل على لينكس. اقضِ وقتاً بسطر الأوامر يومياً.", "Most security tools and servers run on Linux. Spend time in the command line daily."],
      ["🛠️", "ابنِ مشاريع", "Build projects", "المشاريع الصغيرة تعلّمك أكثر من مشاهدة مئة فيديو. ابنِ أداة أو موقعاً وانشره.", "Small projects teach more than a hundred videos. Build a tool or a site and ship it."],
      ["📖", "اقرأ تقارير الآخرين", "Read other people's write-ups", "اقرأ شروحات CTF وتقارير الثغرات المنشورة لتفهم طريقة التفكير.", "Read CTF write-ups and published vulnerability reports to learn how others think."],
      ["🤝", "انضم لمجتمع", "Join a community", "اسأل وشارك. المجتمع يختصر عليك شهوراً، وبمجتمع EA تقدر تبدأ.", "Ask and share. A community saves you months, and you can start with the EA community."]
    ]
  },

  cheats: {
    ports: [
      ["20/21", "FTP"], ["22", "SSH"], ["23", "Telnet (insecure)"], ["25", "SMTP"], ["53", "DNS"], ["80", "HTTP"],
      ["110", "POP3"], ["123", "NTP"], ["143", "IMAP"], ["443", "HTTPS"], ["445", "SMB"], ["993", "IMAPS"],
      ["3306", "MySQL"], ["3389", "RDP"], ["5432", "PostgreSQL"], ["6379", "Redis"], ["8080", "HTTP alt"]
    ],
    http: [
      ["200", "OK", "ناجح"], ["201", "Created", "تم الإنشاء"], ["204", "No Content", "نجاح بدون محتوى"],
      ["301", "Moved Permanently", "نقل دائم"], ["302", "Found", "تحويل مؤقت"], ["304", "Not Modified", "لم يتغير"],
      ["400", "Bad Request", "طلب غير صحيح"], ["401", "Unauthorized", "غير مصادَق"], ["403", "Forbidden", "ممنوع"],
      ["404", "Not Found", "غير موجود"], ["409", "Conflict", "تعارض"], ["429", "Too Many Requests", "طلبات كثيرة"],
      ["500", "Internal Server Error", "خطأ بالخادم"], ["502", "Bad Gateway", "بوابة سيئة"], ["503", "Service Unavailable", "الخدمة غير متاحة"]
    ],
    linux: [
      ["ls -la", "عرض الملفات بالتفصيل والمخفية", "List all files with details"],
      ["cd /path", "الانتقال لمجلد", "Change directory"],
      ["pwd", "عرض المسار الحالي", "Print current directory"],
      ["cat file", "عرض محتوى ملف", "Show file contents"],
      ["grep -r \"text\" .", "بحث عن نص داخل الملفات", "Search for text in files"],
      ["find . -name \"*.log\"", "بحث عن ملفات بالاسم", "Find files by name"],
      ["chmod 640 file", "تغيير صلاحيات ملف", "Change file permissions"],
      ["chown user:group file", "تغيير مالك الملف", "Change file owner"],
      ["ps aux", "عرض العمليات الجارية", "List running processes"],
      ["tail -f file.log", "متابعة سجل مباشرة", "Follow a log live"],
      ["sha256sum file", "حساب بصمة الملف", "Compute a file hash"],
      ["ssh user@host", "اتصال آمن بجهاز بعيد", "Secure remote login"],
      ["man command", "دليل الأمر", "Manual for a command"]
    ],
    owasp: [
      ["A01", "Broken Access Control", "كسر التحكم بالصلاحيات"],
      ["A02", "Cryptographic Failures", "إخفاقات التشفير"],
      ["A03", "Injection", "الحقن"],
      ["A04", "Insecure Design", "تصميم غير آمن"],
      ["A05", "Security Misconfiguration", "إعدادات أمنية خاطئة"],
      ["A06", "Vulnerable and Outdated Components", "مكونات ضعيفة وقديمة"],
      ["A07", "Identification and Authentication Failures", "إخفاقات الهوية والمصادقة"],
      ["A08", "Software and Data Integrity Failures", "إخفاقات سلامة البرمجيات والبيانات"],
      ["A09", "Security Logging and Monitoring Failures", "إخفاقات التسجيل والمراقبة"],
      ["A10", "Server-Side Request Forgery", "تزوير الطلبات من جهة الخادم"]
    ]
  }
};
