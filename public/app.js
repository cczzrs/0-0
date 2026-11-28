const avatars = [
  { id: "wave", name: "蓝鲸", nickname: "波波鲸" },
  { id: "spark", name: "狐狸", nickname: "星星狐" },
  { id: "orbit", name: "猫头鹰", nickname: "圆圆鸮" },
  { id: "sprout", name: "兔子", nickname: "芽芽兔" },
  { id: "moon", name: "猫咪", nickname: "月月猫" },
  { id: "panda", name: "熊猫", nickname: "团团熊猫" },
  { id: "frog", name: "青蛙", nickname: "呱呱蛙" },
  { id: "robot", name: "机器人", nickname: "铁皮豆" },
  { id: "ghost", name: "幽灵", nickname: "软糖幽灵" },
  { id: "bear", name: "小熊", nickname: "蜂蜜熊" },
  { id: "mushroom", name: "蘑菇", nickname: "蘑菇仔" },
  { id: "alien", name: "外星人", nickname: "星星人" },
  { id: "shiba", name: "柴犬", nickname: "豆豆柴" },
];
const translations = {
  "zh-CN": {tagline:"CONG 的项目门户，收录 JK 节点网络、FPGA 结构和相机实验。",findMe:"找到我",contactLabel:"联系 CONG",languageLabel:"语言",projectsLabel:"项目导航",layoutLabel:"项目显示方式",list:"列表",tiles:"方块",openJkrd7:"打开 JKRD7",openCamera:"打开 OV9281 FPGA 相机",jkrd7Description:"JK 节点网络的第 7 版规则与运行实验。",cameraDescription:"围绕 OV9281 图像传感器的 FPGA 相机项目。",fabricDescription:"查看和探索 FPGA 器件内部结构。",modelDescription:"浏览和实验 JK 节点网络模型。",latestRelease:"最近发布",projectSite:"项目站点",guestbook:"留言板",refresh:"刷新",publicMessages:"公开留言",loading:"加载中…",messageProfile:"留言资料",removeLocation:"删除地点",message:"留言",send:"发送",deleteMessage:"删除留言",deleteOther:"这条留言来自其他 IP，请输入删除密钥。",key:"密钥",cancel:"取消",delete:"删除",night:"切换夜色模式",day:"切换日间模式",avatar:"头像",setAvatar:"设置头像",setName:"设置昵称",anonymous:"匿名访客",namePlaceholder:"昵称（选填）",upload:"上传图片",replace:"更换图片",remove:"移除",loadOlder:"加载更早的留言",noMessages:"还没有留言。",loadError:"留言加载失败，请重试。",avatarError:"浏览器无法处理头像。",avatarFileError:"请选择 5 MB 以内的 JPG、PNG 或 WebP 图片。",sendError:"发布失败，请重试。",published:"留言已公开。",deleteError:"删除失败，请重试。",greetings:["你好，很高兴来到这里！","路过留个言，祝你今天愉快！","这些项目很有意思，来打个招呼！","你好，期待看到更多新作品！","来这里逛逛，向大家问好！"],animalNames:["蓝鲸","狐狸","猫头鹰","兔子","猫咪",'熊猫','青蛙','机器人','幽灵','小熊','蘑菇','外星人','柴犬'],nicknames:["波波鲸","星星狐","圆圆鸮","芽芽兔","月月猫",'团团熊猫','呱呱蛙','铁皮豆','软糖幽灵','蜂蜜熊','蘑菇仔','星星人','豆豆柴']},
  en: {tagline:"CONG's project portal for JK node networks, FPGA architecture, and camera experiments.",findMe:"Find me",contactLabel:"Contact CONG",languageLabel:"Language",projectsLabel:"Projects",layoutLabel:"Project layout",list:"List",tiles:"Tiles",openJkrd7:"Open JKRD7",openCamera:"Open OV9281 FPGA Camera",jkrd7Description:"Rules and runtime experiments for version 7 of the JK node network.",cameraDescription:"An FPGA camera project built around the OV9281 image sensor.",fabricDescription:"Explore the internal architecture of FPGA devices.",modelDescription:"Browse and experiment with JK node network models.",latestRelease:"Latest release",projectSite:"Project site",guestbook:"Guestbook",refresh:"Refresh",publicMessages:"Public messages",loading:"Loading…",messageProfile:"Message profile",removeLocation:"Remove location",message:"Message",send:"Send",deleteMessage:"Delete message",deleteOther:"This message is from another IP. Enter the deletion key.",key:"Key",cancel:"Cancel",delete:"Delete",night:"Switch to dark mode",day:"Switch to light mode",avatar:"Avatar",setAvatar:"Set avatar",setName:"Set name",anonymous:"Guest",namePlaceholder:"Name (optional)",upload:"Upload image",replace:"Change image",remove:"Remove",loadOlder:"Load older messages",noMessages:"No messages yet.",loadError:"Could not load messages. Please try again.",avatarError:"Your browser could not process this image.",avatarFileError:"Choose a JPG, PNG, or WebP image under 5 MB.",sendError:"Could not post your message. Please try again.",published:"Message published.",deleteError:"Could not delete the message. Please try again.",greetings:["Hello, glad you stopped by!","Just passing through to say hi!","These projects look interesting. Hello!","Hi! Looking forward to seeing more.","Taking a look around. Greetings!"],animalNames:["Blue whale","Fox","Owl","Rabbit","Cat",'Panda','Frog','Robot','Ghost','Bear','Mushroom','Alien','Shiba'],nicknames:["Bubbles","Star Fox","Round Owl","Sprout Bunny","Moon Cat",'Pixel Panda','Puddle Frog','Tinny Bot','Sugar Ghost','Honey Bear','Mushroom Pal','Starling','Dumpling Shiba']},
  es: {tagline:"Portal de proyectos de CONG sobre redes JK, arquitectura FPGA y experimentos de cámara.",findMe:"Encuéntrame",contactLabel:"Contacto de CONG",languageLabel:"Idioma",projectsLabel:"Proyectos",layoutLabel:"Vista de proyectos",list:"Lista",tiles:"Cuadrícula",openJkrd7:"Abrir JKRD7",openCamera:"Abrir cámara FPGA OV9281",jkrd7Description:"Reglas y experimentos de ejecución de la red de nodos JK, versión 7.",cameraDescription:"Proyecto de cámara FPGA basado en el sensor de imagen OV9281.",fabricDescription:"Explora la arquitectura interna de dispositivos FPGA.",modelDescription:"Explora y prueba modelos de redes de nodos JK.",latestRelease:"Última versión",projectSite:"Sitio del proyecto",guestbook:"Libro de visitas",refresh:"Actualizar",publicMessages:"Mensajes públicos",loading:"Cargando…",messageProfile:"Perfil del mensaje",removeLocation:"Quitar ubicación",message:"Mensaje",send:"Enviar",deleteMessage:"Eliminar mensaje",deleteOther:"Este mensaje procede de otra IP. Introduce la clave de eliminación.",key:"Clave",cancel:"Cancelar",delete:"Eliminar",night:"Activar modo oscuro",day:"Activar modo claro",avatar:"Avatar",setAvatar:"Elegir avatar",setName:"Elegir nombre",anonymous:"Invitado",namePlaceholder:"Nombre (opcional)",upload:"Subir imagen",replace:"Cambiar imagen",remove:"Quitar",loadOlder:"Cargar mensajes anteriores",noMessages:"Aún no hay mensajes.",loadError:"No se pudieron cargar los mensajes.",avatarError:"El navegador no pudo procesar la imagen.",avatarFileError:"Elige una imagen JPG, PNG o WebP de menos de 5 MB.",sendError:"No se pudo publicar el mensaje.",published:"Mensaje publicado.",deleteError:"No se pudo eliminar el mensaje.",greetings:["¡Hola, me alegra que hayas pasado!","Solo pasaba para saludar.","¡Qué interesantes proyectos! Saludos.","¡Hola! Espero ver más proyectos pronto.","Dando una vuelta. ¡Un saludo!"],animalNames:["Ballena","Zorro","Búho","Conejo","Gato",'Panda','Rana','Robot','Fantasma','Oso','Seta','Alienígena','Shiba'],nicknames:["Ballena Burbujas","Zorro Estrella","Búho Redondo","Conejo Brote","Gato Luna",'Panda Pixel','Rana Charco','Robotín','Fantasma Dulce','Oso Miel','Setita','Estrellín','Shiba Mochi']},
  hi: {tagline:"JK नेटवर्क, FPGA संरचना और कैमरा प्रयोगों के लिए CONG का प्रोजेक्ट पोर्टल।",findMe:"मुझसे जुड़ें",contactLabel:"CONG से संपर्क",languageLabel:"भाषा",projectsLabel:"प्रोजेक्ट",layoutLabel:"प्रोजेक्ट दृश्य",list:"सूची",tiles:"टाइलें",openJkrd7:"JKRD7 खोलें",openCamera:"OV9281 FPGA कैमरा खोलें",jkrd7Description:"JK नोड नेटवर्क के संस्करण 7 के नियम और रनटाइम प्रयोग।",cameraDescription:"OV9281 इमेज सेंसर पर आधारित FPGA कैमरा प्रोजेक्ट।",fabricDescription:"FPGA उपकरणों की आंतरिक संरचना देखें।",modelDescription:"JK नोड नेटवर्क मॉडल देखें और आज़माएँ।",latestRelease:"नवीनतम रिलीज़",projectSite:"प्रोजेक्ट साइट",guestbook:"अतिथि-पुस्तिका",refresh:"रीफ़्रेश",publicMessages:"सार्वजनिक संदेश",loading:"लोड हो रहा है…",messageProfile:"संदेश प्रोफ़ाइल",removeLocation:"स्थान हटाएँ",message:"संदेश",send:"भेजें",deleteMessage:"संदेश हटाएँ",deleteOther:"यह संदेश किसी दूसरे IP से है। हटाने की कुंजी दर्ज करें।",key:"कुंजी",cancel:"रद्द करें",delete:"हटाएँ",night:"डार्क मोड चालू करें",day:"लाइट मोड चालू करें",avatar:"अवतार",setAvatar:"अवतार चुनें",setName:"नाम चुनें",anonymous:"अतिथि",namePlaceholder:"नाम (वैकल्पिक)",upload:"तस्वीर अपलोड करें",replace:"तस्वीर बदलें",remove:"हटाएँ",loadOlder:"पुराने संदेश लोड करें",noMessages:"अभी कोई संदेश नहीं है।",loadError:"संदेश लोड नहीं हुए। फिर कोशिश करें।",avatarError:"ब्राउज़र इस तस्वीर को संसाधित नहीं कर सका।",avatarFileError:"5 MB से कम की JPG, PNG या WebP तस्वीर चुनें।",sendError:"संदेश पोस्ट नहीं हुआ। फिर कोशिश करें।",published:"संदेश प्रकाशित हो गया।",deleteError:"संदेश हटाया नहीं जा सका।",greetings:["नमस्ते, यहाँ आकर अच्छा लगा!","बस नमस्ते कहने आया हूँ!","ये प्रोजेक्ट रोचक हैं। नमस्ते!","नमस्ते! और काम देखने की आशा है।","यहाँ घूमकर सभी को नमस्कार!"],animalNames:["नीली व्हेल","लोमड़ी","उल्लू","खरगोश","बिल्ली",'पांडा','मेंढक','रोबोट','भूत','भालू','मशरूम','एलियन','शीबा'],nicknames:["बुलबुला व्हेल","सितारा लोमड़ी","गोलू उल्लू","नन्हा खरगोश","चाँद बिल्ली",'पिक्सेल पांडा','टप्पू मेंढक','टिन रोबोट','मीठू भूत','शहद भालू','नन्हा मशरूम','तारा एलियन','मोची शीबा']},
  ar: {tagline:"بوابة مشاريع CONG لشبكات JK وبنية FPGA وتجارب الكاميرا.",findMe:"تواصل معي",contactLabel:"التواصل مع CONG",languageLabel:"اللغة",projectsLabel:"المشاريع",layoutLabel:"عرض المشاريع",list:"قائمة",tiles:"مربعات",openJkrd7:"فتح JKRD7",openCamera:"فتح كاميرا OV9281 FPGA",jkrd7Description:"قواعد وتجارب تشغيل الإصدار السابع من شبكة عقد JK.",cameraDescription:"مشروع كاميرا FPGA يعتمد على مستشعر الصور OV9281.",fabricDescription:"استكشف البنية الداخلية لأجهزة FPGA.",modelDescription:"تصفّح نماذج شبكة عقد JK وجرّبها.",latestRelease:"أحدث إصدار",projectSite:"موقع المشروع",guestbook:"دفتر الزوار",refresh:"تحديث",publicMessages:"الرسائل العامة",loading:"جارٍ التحميل…",messageProfile:"ملف الرسالة",removeLocation:"إزالة الموقع",message:"رسالة",send:"إرسال",deleteMessage:"حذف الرسالة",deleteOther:"هذه الرسالة من عنوان IP آخر. أدخل مفتاح الحذف.",key:"المفتاح",cancel:"إلغاء",delete:"حذف",night:"التبديل إلى الوضع الداكن",day:"التبديل إلى الوضع الفاتح",avatar:"الصورة الرمزية",setAvatar:"اختيار صورة رمزية",setName:"اختيار الاسم",anonymous:"زائر",namePlaceholder:"الاسم (اختياري)",upload:"رفع صورة",replace:"تغيير الصورة",remove:"إزالة",loadOlder:"تحميل رسائل أقدم",noMessages:"لا توجد رسائل بعد.",loadError:"تعذّر تحميل الرسائل. حاول مجددًا.",avatarError:"تعذّر على المتصفح معالجة الصورة.",avatarFileError:"اختر صورة JPG أو PNG أو WebP أصغر من 5 MB.",sendError:"تعذّر نشر الرسالة. حاول مجددًا.",published:"تم نشر الرسالة.",deleteError:"تعذّر حذف الرسالة.",greetings:["مرحبًا، يسعدني المرور هنا!","مررت فقط لألقي التحية!","مشاريع رائعة، تحياتي!","مرحبًا، أتطلع إلى رؤية المزيد.","أتجول هنا وأحيي الجميع!"],animalNames:["الحوت الأزرق","الثعلب","البومة","الأرنب","القطة",'باندا','ضفدع','روبوت','شبح','دب','فطر','فضائي','شيبا'],nicknames:["حوت الفقاعات","ثعلب النجوم","البومة المستديرة","أرنب الربيع","قطة القمر",'باندا بكسل','ضفدع بركة','روبوت صغير','شبح سكري','دب العسل','فطر صغير','نجمة فضائية','شيبا موتشي']},
  pt: {tagline:"Portal de projetos de CONG sobre redes JK, arquitetura FPGA e experiências com câmeras.",findMe:"Encontre-me",contactLabel:"Contato de CONG",languageLabel:"Idioma",projectsLabel:"Projetos",layoutLabel:"Visualização dos projetos",list:"Lista",tiles:"Blocos",openJkrd7:"Abrir JKRD7",openCamera:"Abrir câmera FPGA OV9281",jkrd7Description:"Regras e experiências de execução da rede de nós JK versão 7.",cameraDescription:"Projeto de câmera FPGA com o sensor de imagem OV9281.",fabricDescription:"Explore a estrutura interna de dispositivos FPGA.",modelDescription:"Explore e experimente modelos de rede de nós JK.",latestRelease:"Lançamento recente",projectSite:"Site do projeto",guestbook:"Mural de recados",refresh:"Atualizar",publicMessages:"Recados públicos",loading:"Carregando…",messageProfile:"Perfil do recado",removeLocation:"Remover local",message:"Recado",send:"Enviar",deleteMessage:"Excluir recado",deleteOther:"Este recado veio de outro IP. Digite a chave de exclusão.",key:"Chave",cancel:"Cancelar",delete:"Excluir",night:"Ativar modo escuro",day:"Ativar modo claro",avatar:"Avatar",setAvatar:"Escolher avatar",setName:"Escolher nome",anonymous:"Visitante",namePlaceholder:"Nome (opcional)",upload:"Enviar imagem",replace:"Trocar imagem",remove:"Remover",loadOlder:"Carregar recados anteriores",noMessages:"Ainda não há recados.",loadError:"Não foi possível carregar os recados.",avatarError:"O navegador não conseguiu processar a imagem.",avatarFileError:"Escolha uma imagem JPG, PNG ou WebP com menos de 5 MB.",sendError:"Não foi possível publicar o recado.",published:"Recado publicado.",deleteError:"Não foi possível excluir o recado.",greetings:["Olá, que bom ter você por aqui!","Passei só para dar um oi!","Projetos interessantes, olá!","Olá! Espero ver mais novidades.","Passeando por aqui. Um abraço!"],animalNames:["Baleia azul","Raposa","Coruja","Coelho","Gato",'Panda','Sapo','Robô','Fantasma','Urso','Cogumelo','Alienígena','Shiba'],nicknames:["Baleia Bolhas","Raposa Estrela","Coruja Redonda","Coelho Broto","Gato Lua",'Panda Pixel','Sapo Pingo','Robô Tico','Fantasma Doce','Urso Mel','Cogumelinho','Estrelinha','Shiba Mochi']},
  fr: {tagline:"Le portail de CONG consacré aux réseaux JK, à l’architecture FPGA et aux expériences de caméra.",findMe:"Me contacter",contactLabel:"Contacter CONG",languageLabel:"Langue",projectsLabel:"Projets",layoutLabel:"Affichage des projets",list:"Liste",tiles:"Mosaïque",openJkrd7:"Ouvrir JKRD7",openCamera:"Ouvrir la caméra FPGA OV9281",jkrd7Description:"Règles et expériences d’exécution de la version 7 du réseau JK.",cameraDescription:"Projet de caméra FPGA autour du capteur d’image OV9281.",fabricDescription:"Explorez l’architecture interne des appareils FPGA.",modelDescription:"Parcourez et testez des modèles de réseau JK.",latestRelease:"Dernière version",projectSite:"Site du projet",guestbook:"Livre d’or",refresh:"Actualiser",publicMessages:"Messages publics",loading:"Chargement…",messageProfile:"Profil du message",removeLocation:"Supprimer le lieu",message:"Message",send:"Envoyer",deleteMessage:"Supprimer le message",deleteOther:"Ce message vient d’une autre adresse IP. Saisissez la clé de suppression.",key:"Clé",cancel:"Annuler",delete:"Supprimer",night:"Activer le mode sombre",day:"Activer le mode clair",avatar:"Avatar",setAvatar:"Choisir un avatar",setName:"Choisir un nom",anonymous:"Visiteur",namePlaceholder:"Nom (facultatif)",upload:"Importer une image",replace:"Changer l’image",remove:"Retirer",loadOlder:"Charger les anciens messages",noMessages:"Aucun message pour le moment.",loadError:"Impossible de charger les messages.",avatarError:"Le navigateur n’a pas pu traiter l’image.",avatarFileError:"Choisissez une image JPG, PNG ou WebP de moins de 5 Mo.",sendError:"Impossible de publier le message.",published:"Message publié.",deleteError:"Impossible de supprimer le message.",greetings:["Bonjour, ravi de votre visite !","Je passais simplement dire bonjour !","Ces projets sont intéressants. Salut !","Bonjour, hâte de découvrir la suite.","Je visite le site. Salutations !"],animalNames:["Baleine bleue","Renard","Hibou","Lapin","Chat",'Panda','Grenouille','Robot','Fantôme','Ours','Champignon','Alien','Shiba'],nicknames:["Bulle la baleine","Renard étoilé","Hibou rond","Lapin pousse","Chat lune",'Panda Pixel','Grenouille Plouf','Robot Ticot','Fantôme Sucré','Ours Miel','Petit Champi','Étoilin','Shiba Mochi']},
  ja: {tagline:"JKノードネットワーク、FPGA構造、カメラ実験を紹介するCONGのプロジェクトポータル。",findMe:"連絡先",contactLabel:"CONGへの連絡",languageLabel:"言語",projectsLabel:"プロジェクト",layoutLabel:"表示形式",list:"リスト",tiles:"タイル",openJkrd7:"JKRD7を開く",openCamera:"OV9281 FPGAカメラを開く",jkrd7Description:"JKノードネットワーク第7版のルールと実行実験。",cameraDescription:"OV9281イメージセンサーを使ったFPGAカメラプロジェクト。",fabricDescription:"FPGAデバイスの内部構造を探索できます。",modelDescription:"JKノードネットワークのモデルを閲覧・実験できます。",latestRelease:"最新リリース",projectSite:"プロジェクトサイト",guestbook:"ゲストブック",refresh:"更新",publicMessages:"公開メッセージ",loading:"読み込み中…",messageProfile:"投稿者情報",removeLocation:"場所を削除",message:"メッセージ",send:"送信",deleteMessage:"メッセージを削除",deleteOther:"別のIPからの投稿です。削除キーを入力してください。",key:"キー",cancel:"キャンセル",delete:"削除",night:"ダークモードに切替",day:"ライトモードに切替",avatar:"アバター",setAvatar:"アバターを選択",setName:"名前を設定",anonymous:"ゲスト",namePlaceholder:"名前（任意）",upload:"画像をアップロード",replace:"画像を変更",remove:"削除",loadOlder:"過去のメッセージを読み込む",noMessages:"まだメッセージはありません。",loadError:"メッセージを読み込めませんでした。",avatarError:"画像を処理できませんでした。",avatarFileError:"5 MB未満のJPG、PNG、WebP画像を選択してください。",sendError:"投稿できませんでした。",published:"投稿しました。",deleteError:"削除できませんでした。",greetings:["こんにちは、立ち寄ってくれてうれしいです！","通りがかりにご挨拶！","面白いプロジェクトですね。こんにちは！","こんにちは！新しい作品も楽しみです。","サイトを見ています。みなさんこんにちは！"],animalNames:["クジラ","キツネ","フクロウ","ウサギ","ネコ",'パンダ','カエル','ロボット','おばけ','クマ','キノコ','宇宙人','柴犬'],nicknames:["ぷかぷかクジラ","星キツネ","まるフクロウ","芽うさぎ","月ねこ",'ドットパンダ','ぴょこカエル','ブリキロボ','わたあめおばけ','はちみつクマ','きのこちゃん','ほしのこ','もち柴']},
  ru: {tagline:"Портал проектов CONG о сетях узлов JK, архитектуре FPGA и экспериментах с камерами.",findMe:"Связаться",contactLabel:"Контакты CONG",languageLabel:"Язык",projectsLabel:"Проекты",layoutLabel:"Вид проектов",list:"Список",tiles:"Плитки",openJkrd7:"Открыть JKRD7",openCamera:"Открыть FPGA-камеру OV9281",jkrd7Description:"Правила и эксперименты седьмой версии сети узлов JK.",cameraDescription:"Проект FPGA-камеры на сенсоре изображения OV9281.",fabricDescription:"Изучите внутреннее устройство FPGA.",modelDescription:"Изучайте и тестируйте модели сети узлов JK.",latestRelease:"Последний выпуск",projectSite:"Сайт проекта",guestbook:"Гостевая книга",refresh:"Обновить",publicMessages:"Публичные сообщения",loading:"Загрузка…",messageProfile:"Профиль сообщения",removeLocation:"Удалить место",message:"Сообщение",send:"Отправить",deleteMessage:"Удалить сообщение",deleteOther:"Сообщение отправлено с другого IP. Введите ключ удаления.",key:"Ключ",cancel:"Отмена",delete:"Удалить",night:"Включить тёмную тему",day:"Включить светлую тему",avatar:"Аватар",setAvatar:"Выбрать аватар",setName:"Задать имя",anonymous:"Гость",namePlaceholder:"Имя (необязательно)",upload:"Загрузить изображение",replace:"Заменить изображение",remove:"Убрать",loadOlder:"Загрузить более ранние сообщения",noMessages:"Сообщений пока нет.",loadError:"Не удалось загрузить сообщения.",avatarError:"Браузер не смог обработать изображение.",avatarFileError:"Выберите JPG, PNG или WebP меньше 5 МБ.",sendError:"Не удалось опубликовать сообщение.",published:"Сообщение опубликовано.",deleteError:"Не удалось удалить сообщение.",greetings:["Здравствуйте, рад вашему визиту!","Зашёл поздороваться!","Интересные проекты, привет!","Привет! Жду новых работ.","Осматриваюсь. Всем привет!"],animalNames:["Синий кит","Лиса","Сова","Кролик","Кот",'Панда','Лягушка','Робот','Призрак','Медведь','Гриб','Пришелец','Сиба'],nicknames:["Кит Пузырёк","Звёздная лиса","Круглая сова","Зайка росток","Лунный кот",'Пиксельная панда','Лягушонок','Жестяной бот','Сладкий призрак','Мишка Мёд','Грибочек','Звёздный гость','Сиба Моти']},
  de: {tagline:"Das Projektportal von CONG für JK-Netzwerke, FPGA-Architektur und Kameraexperimente.",findMe:"Kontakt",contactLabel:"CONG kontaktieren",languageLabel:"Sprache",projectsLabel:"Projekte",layoutLabel:"Projektansicht",list:"Liste",tiles:"Kacheln",openJkrd7:"JKRD7 öffnen",openCamera:"OV9281-FPGA-Kamera öffnen",jkrd7Description:"Regeln und Laufzeitexperimente für Version 7 des JK-Knotennetzwerks.",cameraDescription:"FPGA-Kameraprojekt mit dem OV9281-Bildsensor.",fabricDescription:"Entdecke den inneren Aufbau von FPGA-Bausteinen.",modelDescription:"JK-Knotennetzwerkmodelle ansehen und ausprobieren.",latestRelease:"Letzte Veröffentlichung",projectSite:"Projektseite",guestbook:"Gästebuch",refresh:"Aktualisieren",publicMessages:"Öffentliche Nachrichten",loading:"Wird geladen…",messageProfile:"Nachrichtenprofil",removeLocation:"Ort entfernen",message:"Nachricht",send:"Senden",deleteMessage:"Nachricht löschen",deleteOther:"Diese Nachricht stammt von einer anderen IP. Gib den Löschschlüssel ein.",key:"Schlüssel",cancel:"Abbrechen",delete:"Löschen",night:"Dunkelmodus aktivieren",day:"Hellmodus aktivieren",avatar:"Avatar",setAvatar:"Avatar wählen",setName:"Namen festlegen",anonymous:"Gast",namePlaceholder:"Name (optional)",upload:"Bild hochladen",replace:"Bild ändern",remove:"Entfernen",loadOlder:"Ältere Nachrichten laden",noMessages:"Noch keine Nachrichten.",loadError:"Nachrichten konnten nicht geladen werden.",avatarError:"Der Browser konnte das Bild nicht verarbeiten.",avatarFileError:"Wähle ein JPG-, PNG- oder WebP-Bild unter 5 MB.",sendError:"Nachricht konnte nicht veröffentlicht werden.",published:"Nachricht veröffentlicht.",deleteError:"Nachricht konnte nicht gelöscht werden.",greetings:["Hallo, schön, dass du vorbeischaust!","Ich wollte nur kurz Hallo sagen!","Interessante Projekte, hallo!","Hallo! Ich freue mich auf weitere Projekte.","Ich schaue mich um. Viele Grüße!"],animalNames:["Blauwal","Fuchs","Eule","Hase","Katze",'Panda','Frosch','Roboter','Geist','Bär','Pilz','Alien','Shiba'],nicknames:["Blubberwal","Sternfuchs","Rundeule","Sprossenhase","Mondkatze",'Pixel-Panda','Plitsch Frosch','Blech-Bot','Zucker-Geist','Honigbär','Pilzchen','Sternchen','Mochi-Shiba']},
  ko: {tagline:"JK 노드 네트워크, FPGA 구조 및 카메라 실험을 소개하는 CONG의 프로젝트 포털입니다.",findMe:"연락처",contactLabel:"CONG 연락처",languageLabel:"언어",projectsLabel:"프로젝트",layoutLabel:"프로젝트 보기 방식",list:"목록",tiles:"타일",openJkrd7:"JKRD7 열기",openCamera:"OV9281 FPGA 카메라 열기",jkrd7Description:"JK 노드 네트워크 7번째 버전의 규칙과 실행 실험입니다.",cameraDescription:"OV9281 이미지 센서를 기반으로 한 FPGA 카메라 프로젝트입니다.",fabricDescription:"FPGA 장치의 내부 구조를 살펴보세요.",modelDescription:"JK 노드 네트워크 모델을 둘러보고 실험해 보세요.",latestRelease:"최근 릴리스",projectSite:"프로젝트 사이트",guestbook:"방명록",refresh:"새로고침",publicMessages:"공개 메시지",loading:"불러오는 중…",messageProfile:"메시지 프로필",removeLocation:"위치 삭제",message:"메시지",send:"보내기",deleteMessage:"메시지 삭제",deleteOther:"다른 IP에서 작성된 메시지입니다. 삭제 키를 입력하세요.",key:"키",cancel:"취소",delete:"삭제",night:"다크 모드로 전환",day:"라이트 모드로 전환",avatar:"아바타",setAvatar:"아바타 선택",setName:"이름 설정",anonymous:"방문자",namePlaceholder:"이름 (선택 사항)",upload:"이미지 업로드",replace:"이미지 변경",remove:"삭제",loadOlder:"이전 메시지 불러오기",noMessages:"아직 메시지가 없습니다.",loadError:"메시지를 불러오지 못했습니다. 다시 시도해 주세요.",avatarError:"브라우저에서 이미지를 처리할 수 없습니다.",avatarFileError:"5MB 이하의 JPG, PNG 또는 WebP 이미지를 선택하세요.",sendError:"메시지를 게시하지 못했습니다. 다시 시도해 주세요.",published:"메시지가 공개되었습니다.",deleteError:"메시지를 삭제하지 못했습니다. 다시 시도해 주세요.",greetings:["안녕하세요, 방문해 주셔서 반가워요!","잠시 들러 인사 남깁니다!","흥미로운 프로젝트네요. 안녕하세요!","안녕하세요! 다음 작품도 기대할게요.","둘러보다가 인사드립니다!"],animalNames:["대왕고래","여우","부엉이","토끼","고양이",'판다','개구리','로봇','유령','곰','버섯','외계인','시바견'],nicknames:["방울고래","별여우","동그란 부엉이","새싹 토끼","달고양이",'픽셀 판다','폴짝 개구리','깡통 로봇','솜사탕 유령','꿀곰','버섯 친구','별별이','모찌 시바']},
  vi: {tagline:"Cổng dự án của CONG về mạng nút JK, kiến trúc FPGA và thử nghiệm camera.",findMe:"Liên hệ",contactLabel:"Liên hệ CONG",languageLabel:"Ngôn ngữ",projectsLabel:"Dự án",layoutLabel:"Kiểu hiển thị dự án",list:"Danh sách",tiles:"Ô lưới",openJkrd7:"Mở JKRD7",openCamera:"Mở camera FPGA OV9281",jkrd7Description:"Quy tắc và thử nghiệm vận hành phiên bản 7 của mạng nút JK.",cameraDescription:"Dự án camera FPGA sử dụng cảm biến hình ảnh OV9281.",fabricDescription:"Khám phá cấu trúc bên trong của các thiết bị FPGA.",modelDescription:"Xem và thử nghiệm các mô hình mạng nút JK.",latestRelease:"Bản phát hành gần nhất",projectSite:"Trang dự án",guestbook:"Sổ lưu bút",refresh:"Làm mới",publicMessages:"Lời nhắn công khai",loading:"Đang tải…",messageProfile:"Thông tin người gửi",removeLocation:"Xóa vị trí",message:"Lời nhắn",send:"Gửi",deleteMessage:"Xóa lời nhắn",deleteOther:"Lời nhắn này đến từ một IP khác. Hãy nhập khóa xóa.",key:"Khóa",cancel:"Hủy",delete:"Xóa",night:"Bật giao diện tối",day:"Bật giao diện sáng",avatar:"Ảnh đại diện",setAvatar:"Chọn ảnh đại diện",setName:"Đặt tên",anonymous:"Khách",namePlaceholder:"Tên (không bắt buộc)",upload:"Tải ảnh lên",replace:"Đổi ảnh",remove:"Gỡ bỏ",loadOlder:"Tải lời nhắn cũ hơn",noMessages:"Chưa có lời nhắn nào.",loadError:"Không thể tải lời nhắn. Vui lòng thử lại.",avatarError:"Trình duyệt không thể xử lý ảnh này.",avatarFileError:"Chọn ảnh JPG, PNG hoặc WebP nhỏ hơn 5 MB.",sendError:"Không thể đăng lời nhắn. Vui lòng thử lại.",published:"Đã đăng lời nhắn.",deleteError:"Không thể xóa lời nhắn. Vui lòng thử lại.",greetings:["Xin chào, rất vui vì bạn ghé thăm!","Mình ghé qua để chào mọi người!","Dự án thú vị quá, xin chào!","Chào bạn! Mong sớm thấy thêm dự án mới.","Mình đang xem trang. Xin chào mọi người!"],animalNames:["Cá voi xanh","Cáo","Cú mèo","Thỏ","Mèo",'Gấu trúc','Ếch','Rô-bốt','Ma','Gấu','Nấm','Người ngoài hành tinh','Shiba'],nicknames:["Cá voi Bong Bóng","Cáo Sao","Cú Tròn","Thỏ Mầm","Mèo Trăng",'Gấu trúc Pixel','Ếch Tí Tách','Rô-bốt Thiếc','Ma Kẹo Bông','Gấu Mật Ong','Nấm Nhỏ','Sao Bé','Shiba Mochi']},
  it: {tagline:"Il portale di CONG dedicato a reti di nodi JK, architettura FPGA ed esperimenti con fotocamere.",findMe:"Contatti",contactLabel:"Contatta CONG",languageLabel:"Lingua",projectsLabel:"Progetti",layoutLabel:"Visualizzazione progetti",list:"Elenco",tiles:"Griglia",openJkrd7:"Apri JKRD7",openCamera:"Apri la fotocamera FPGA OV9281",jkrd7Description:"Regole ed esperimenti di esecuzione per la versione 7 della rete di nodi JK.",cameraDescription:"Un progetto di fotocamera FPGA basato sul sensore OV9281.",fabricDescription:"Esplora l’architettura interna dei dispositivi FPGA.",modelDescription:"Esplora e prova i modelli della rete di nodi JK.",latestRelease:"Ultima pubblicazione",projectSite:"Sito del progetto",guestbook:"Libro degli ospiti",refresh:"Aggiorna",publicMessages:"Messaggi pubblici",loading:"Caricamento…",messageProfile:"Profilo del messaggio",removeLocation:"Rimuovi posizione",message:"Messaggio",send:"Invia",deleteMessage:"Elimina messaggio",deleteOther:"Questo messaggio proviene da un altro IP. Inserisci la chiave di eliminazione.",key:"Chiave",cancel:"Annulla",delete:"Elimina",night:"Attiva modalità scura",day:"Attiva modalità chiara",avatar:"Avatar",setAvatar:"Scegli avatar",setName:"Scegli nome",anonymous:"Ospite",namePlaceholder:"Nome (facoltativo)",upload:"Carica immagine",replace:"Cambia immagine",remove:"Rimuovi",loadOlder:"Carica i messaggi precedenti",noMessages:"Non ci sono ancora messaggi.",loadError:"Impossibile caricare i messaggi. Riprova.",avatarError:"Il browser non ha potuto elaborare l’immagine.",avatarFileError:"Scegli un’immagine JPG, PNG o WebP inferiore a 5 MB.",sendError:"Impossibile pubblicare il messaggio. Riprova.",published:"Messaggio pubblicato.",deleteError:"Impossibile eliminare il messaggio. Riprova.",greetings:["Ciao, grazie per essere passato!","Passavo solo per salutare!","Progetti interessanti, ciao!","Ciao! Non vedo l’ora di scoprire altro.","Sto dando un’occhiata. Un saluto a tutti!"],animalNames:["Balena azzurra","Volpe","Gufo","Coniglio","Gatto",'Panda','Rana','Robot','Fantasma','Orso','Fungo','Alieno','Shiba'],nicknames:["Balena Bolle","Volpe Stellina","Gufo Tondo","Coniglio Germoglio","Gatto Luna",'Panda Pixel','Rana Splash','Robot Tino','Fantasma Zucchero','Orso Miele','Funghetto','Stellino','Shiba Mochi']}
};
translations["zh-TW"] = {
  ...translations["zh-CN"],
  tagline:"CONG 的專案入口網站，收錄 JK 節點網路、FPGA 結構和相機實驗。",findMe:"找到我",contactLabel:"聯絡 CONG",languageLabel:"語言",projectsLabel:"專案導覽",layoutLabel:"專案顯示方式",list:"清單",tiles:"方塊",openJkrd7:"開啟 JKRD7",openCamera:"開啟 OV9281 FPGA 相機",jkrd7Description:"JK 節點網路第 7 版的規則與執行實驗。",cameraDescription:"以 OV9281 影像感測器為核心的 FPGA 相機專案。",fabricDescription:"探索 FPGA 元件的內部結構。",modelDescription:"瀏覽並實驗 JK 節點網路模型。",latestRelease:"最近發佈",projectSite:"專案網站",guestbook:"留言板",refresh:"重新整理",publicMessages:"公開留言",loading:"載入中…",messageProfile:"留言資料",removeLocation:"移除地點",message:"留言",send:"送出",deleteMessage:"刪除留言",deleteOther:"這則留言來自其他 IP，請輸入刪除密鑰。",key:"密鑰",cancel:"取消",delete:"刪除",night:"切換夜間模式",day:"切換日間模式",avatar:"頭像",setAvatar:"設定頭像",setName:"設定暱稱",anonymous:"訪客",namePlaceholder:"暱稱（選填）",upload:"上傳圖片",replace:"更換圖片",remove:"移除",loadOlder:"載入較早的留言",noMessages:"目前還沒有留言。",loadError:"留言載入失敗，請稍後再試。",avatarError:"瀏覽器無法處理這張圖片。",avatarFileError:"請選擇 5 MB 以下的 JPG、PNG 或 WebP 圖片。",sendError:"留言發佈失敗，請再試一次。",published:"留言已公開。",deleteError:"留言刪除失敗，請再試一次。",greetings:["你好，很高興你來到這裡！","路過留下問候，祝你今天愉快！","這些專案很有趣，來打聲招呼！","你好，期待看到更多新作品！","來這裡逛逛，向大家問好！"],animalNames:["藍鯨","狐狸","貓頭鷹","兔子","貓咪",'熊貓','青蛙','機器人','幽靈','小熊','蘑菇','外星人','柴犬'],nicknames:["泡泡鯨","星星狐","圓圓鴞","芽芽兔","月月貓",'團團熊貓','呱呱蛙','鐵皮豆','軟糖幽靈','蜂蜜熊','蘑菇仔','星星人','豆豆柴']
};
const localeAliases = {zh:"zh-CN",en:"en",es:"es",hi:"hi",ar:"ar",pt:"pt",fr:"fr",ja:"ja",ru:"ru",de:"de",ko:"ko",vi:"vi",it:"it"};
function detectLanguage() {
  for (const language of navigator.languages || [navigator.language]) {
    if (/^zh-(tw|hk|mo|hant)(-|$)/i.test(language || "")) return "zh-TW";
    const match = localeAliases[language?.split("-")[0]?.toLowerCase()];
    if (match) return match;
  }
  return "zh-CN";
}
let currentLanguage = "zh-CN";
function t(key) { return translations[currentLanguage][key] ?? translations["zh-CN"][key] ?? key; }
function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "zh-CN";
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  setNightMode(document.documentElement.dataset.theme === "night");
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = t(node.dataset.i18n);
  for (const node of document.querySelectorAll("[data-i18n-aria]")) node.setAttribute("aria-label", t(node.dataset.i18nAria));
  for (const node of document.querySelectorAll("[data-i18n-title]")) node.title = t(node.dataset.i18nTitle);
  $("#language-picker").value = currentLanguage;
  if (!state.nameCustomized) state.name = t("nicknames")[currentAvatarIndex()];
  drawProfile();
  state.greeting = t("greetings")[randomIndex(t("greetings").length)];
  messageInput.placeholder = state.greeting;
  renderMessages();
  loadReleases();
}
const faces = {
  wave: '<path d="M7 25c0-8 7-12 15-10 5 1 9 5 9 10l4-3 3 6-7 2c-3 6-18 7-22 1Z" fill="#8fb3bf"/><path d="m15 14 1-5m-1 2-4-2m5 2 4-2" fill="none" stroke="#4d7788" stroke-width="2" stroke-linecap="round"/><circle cx="25" cy="23" r="1.5" fill="#243e49"/><path d="M18 30q4 3 8-1" fill="none" stroke="#4d7788" stroke-width="1.5"/>',
  spark: '<path d="m9 8 10 6h6l10-6-2 19-11 10L11 27Z" fill="#c7885e"/><path d="m10 10 2 9 5-4m17-5-2 9-5-4" fill="#5b4239"/><path d="m11 24 11 5 11-5-11 12Z" fill="#fff7e9"/><circle cx="16" cy="23" r="1.5"/><circle cx="28" cy="23" r="1.5"/>',
  orbit: '<path d="m10 10 8 5h8l8-5v17c0 12-24 12-24 0Z" fill="#a9a5b7"/><ellipse cx="16" cy="24" rx="7" ry="8" fill="#f7f5f0"/><ellipse cx="28" cy="24" rx="7" ry="8" fill="#f7f5f0"/><circle cx="17" cy="24" r="2" fill="#373440"/><circle cx="27" cy="24" r="2" fill="#373440"/><path d="m19 29 3 5 3-5" fill="#c4a263"/>',
  sprout: '<ellipse cx="15" cy="14" rx="5" ry="11" transform="rotate(-14 15 14)" fill="#c6bcb6"/><ellipse cx="28" cy="14" rx="5" ry="11" transform="rotate(14 28 14)" fill="#c6bcb6"/><ellipse cx="15" cy="13" rx="2" ry="7" transform="rotate(-14 15 13)" fill="#ecd0cf"/><ellipse cx="28" cy="13" rx="2" ry="7" transform="rotate(14 28 13)" fill="#ecd0cf"/><ellipse cx="22" cy="29" rx="14" ry="11" fill="#d7cec8"/><circle cx="16" cy="28" r="1.5"/><circle cx="28" cy="28" r="1.5"/><path d="m20 32 2 2 2-2" fill="#9c7775"/>',
  moon: '<path d="m9 9 12 7h2l12-7-1 21c-4 10-20 10-24 0Z" fill="#8d939b"/><path d="m11 13 2 8 5-4m15-4-2 8-5-4" fill="#d9bdc0"/><circle cx="16" cy="26" r="1.5"/><circle cx="28" cy="26" r="1.5"/><path d="m20 31 2 2 2-2m-2 2v2m-8-4-7-2m7 6-7 1m23-5 7-2m-7 6 7 1" fill="none" stroke="#41464c" stroke-width="1.3" stroke-linecap="round"/>',
  panda: '<g shape-rendering="crispEdges"><rect x="8" y="8" width="12" height="12" fill="#27313a"/><rect x="24" y="8" width="12" height="12" fill="#27313a"/><rect x="8" y="16" width="28" height="20" fill="#f5f2e9"/><rect x="12" y="20" width="8" height="8" fill="#27313a"/><rect x="24" y="20" width="8" height="8" fill="#27313a"/><rect x="16" y="24" width="4" height="4" fill="#fff"/><rect x="24" y="24" width="4" height="4" fill="#fff"/><rect x="20" y="28" width="4" height="4" fill="#27313a"/><rect x="8" y="32" width="28" height="4" fill="#d7d3ca"/></g>',
  frog: '<g shape-rendering="crispEdges"><rect x="8" y="16" width="28" height="20" fill="#83c78c"/><rect x="8" y="12" width="8" height="8" fill="#83c78c"/><rect x="28" y="12" width="8" height="8" fill="#83c78c"/><rect x="12" y="12" width="4" height="4" fill="#f4f4dc"/><rect x="28" y="12" width="4" height="4" fill="#f4f4dc"/><rect x="12" y="20" width="8" height="8" fill="#f4f4dc"/><rect x="24" y="20" width="8" height="8" fill="#f4f4dc"/><rect x="16" y="20" width="4" height="4" fill="#253d32"/><rect x="24" y="20" width="4" height="4" fill="#253d32"/><rect x="20" y="28" width="8" height="4" fill="#427a4d"/><rect x="12" y="32" width="24" height="4" fill="#6eae75"/></g>',
  robot: '<g shape-rendering="crispEdges"><rect x="20" y="8" width="4" height="8" fill="#727d8d"/><rect x="16" y="8" width="12" height="4" fill="#ecaf60"/><rect x="8" y="16" width="28" height="20" fill="#98b8c8"/><rect x="12" y="20" width="8" height="8" fill="#e7f3ef"/><rect x="24" y="20" width="8" height="8" fill="#e7f3ef"/><rect x="16" y="24" width="4" height="4" fill="#31596b"/><rect x="24" y="24" width="4" height="4" fill="#31596b"/><rect x="16" y="32" width="16" height="4" fill="#557889"/><rect x="4" y="20" width="4" height="12" fill="#727d8d"/><rect x="36" y="20" width="4" height="12" fill="#727d8d"/></g>',
  ghost: '<g shape-rendering="crispEdges"><rect x="12" y="12" width="20" height="20" fill="#c9d3f4"/><rect x="8" y="20" width="28" height="12" fill="#c9d3f4"/><rect x="8" y="32" width="8" height="4" fill="#c9d3f4"/><rect x="20" y="32" width="8" height="4" fill="#c9d3f4"/><rect x="32" y="32" width="4" height="4" fill="#c9d3f4"/><rect x="16" y="20" width="4" height="8" fill="#4c5270"/><rect x="28" y="20" width="4" height="8" fill="#4c5270"/><rect x="20" y="28" width="8" height="4" fill="#fff"/></g>',
  bear: '<g shape-rendering="crispEdges"><rect x="8" y="12" width="8" height="8" fill="#a9784f"/><rect x="28" y="12" width="8" height="8" fill="#a9784f"/><rect x="12" y="12" width="20" height="24" fill="#c89160"/><rect x="12" y="8" width="8" height="8" fill="#c89160"/><rect x="24" y="8" width="8" height="8" fill="#c89160"/><rect x="16" y="20" width="4" height="4" fill="#352c2b"/><rect x="24" y="20" width="4" height="4" fill="#352c2b"/><rect x="16" y="28" width="12" height="8" fill="#f0d3a6"/><rect x="20" y="28" width="4" height="4" fill="#352c2b"/></g>',
  mushroom: '<g shape-rendering="crispEdges"><rect x="12" y="8" width="20" height="4" fill="#d98272"/><rect x="8" y="12" width="28" height="12" fill="#d98272"/><rect x="16" y="12" width="4" height="4" fill="#fff1d9"/><rect x="28" y="16" width="4" height="4" fill="#fff1d9"/><rect x="16" y="24" width="16" height="12" fill="#f0ddbd"/><rect x="12" y="20" width="24" height="4" fill="#c7a997"/><rect x="16" y="28" width="4" height="4" fill="#423736"/><rect x="28" y="28" width="4" height="4" fill="#423736"/></g>',
  alien: '<g shape-rendering="crispEdges"><rect x="16" y="8" width="12" height="4" fill="#8e88ca"/><rect x="12" y="12" width="20" height="24" fill="#9bcf9c"/><rect x="8" y="20" width="4" height="12" fill="#9bcf9c"/><rect x="32" y="20" width="4" height="12" fill="#9bcf9c"/><rect x="12" y="16" width="8" height="8" fill="#343954"/><rect x="24" y="16" width="8" height="8" fill="#343954"/><rect x="16" y="28" width="12" height="4" fill="#54855f"/><rect x="20" y="4" width="4" height="4" fill="#e5c66f"/></g>',
  shiba: '<g shape-rendering="crispEdges"><rect x="8" y="8" width="8" height="12" fill="#c9824e"/><rect x="28" y="8" width="8" height="12" fill="#c9824e"/><rect x="12" y="12" width="20" height="24" fill="#d9975e"/><rect x="12" y="20" width="20" height="12" fill="#f4e4c9"/><rect x="16" y="20" width="4" height="4" fill="#352d2a"/><rect x="24" y="20" width="4" height="4" fill="#352d2a"/><rect x="20" y="28" width="4" height="4" fill="#352d2a"/><rect x="8" y="16" width="4" height="8" fill="#c9824e"/><rect x="32" y="16" width="4" height="8" fill="#c9824e"/></g>',
};
const state = { items: [], next: null, name: "", avatar: "wave", image: null, location: "", greeting: "", detail: "", draftId: null, deleteTarget: null, deleteKey: "", loading: false, sending: false, locationRemoved: false, nameCustomized: false };
const $ = (selector) => document.querySelector(selector);
const feed = $("#guest-feed"), feedViewport = $("#guest-feed-viewport"), scrollTrack = $("#guest-scrollbar"), scrollThumb = $("#guest-scroll-thumb"), form = $("#guest-form"), messageInput = $("#guest-message"), popover = $("#composer-popover"), avatarToggle = $("#avatar-toggle"), nameToggle = $("#name-toggle"), locationBox = $("#profile-location"), sendButton = $("#send-button"), errorBox = $("#form-error"), liveStatus = $("#live-status"), themeToggle = $("#ico-time");

function randomIndex(length) { const value = new Uint32Array(1); crypto.getRandomValues(value); return value[0] % length; }
function avatarMarkup(kind, customImage) {
  if (customImage) return `<img class="avatar-badge" src="data:image/png;base64,${customImage}" alt="">`;
  const face = faces[kind] || '<circle cx="22" cy="22" r="8" fill="#a0a0a5"/>';
  const pixelClass = ["panda", "frog", "robot", "ghost", "bear", "mushroom", "alien", "shiba"].includes(kind) ? " avatar-pixel" : "";
  return `<svg class="avatar-badge${pixelClass}" viewBox="0 0 44 44" aria-hidden="true">${face}</svg>`;
}
function currentAvatarIndex() { return Math.max(0, avatars.findIndex((item) => item.id === state.avatar)); }
function drawProfile() {
  const index = currentAvatarIndex();
  avatarToggle.innerHTML = avatarMarkup(state.avatar, state.image);
  avatarToggle.title = state.image ? t("avatar") : t("animalNames")[index];
  avatarToggle.setAttribute("aria-label", `${t("avatar")}：${avatarToggle.title}`);
  nameToggle.textContent = state.name.trim() || t("anonymous");
  nameToggle.title = nameToggle.textContent;
  nameToggle.setAttribute("aria-label", `${t("setName")}：${nameToggle.textContent}`);
  locationBox.hidden = !state.location;
  locationBox.querySelector("span").textContent = state.location;
}
function setDetail(detail) {
  state.detail = state.detail === detail ? "" : detail;
  avatarToggle.setAttribute("aria-expanded", String(state.detail === "avatar"));
  nameToggle.setAttribute("aria-expanded", String(state.detail === "name"));
  popover.hidden = !state.detail;
  if (!state.detail) { popover.replaceChildren(); return; }
  popover.replaceChildren();
  if (state.detail === "name") {
    const input = document.createElement("input");
    input.className = "name-edit"; input.type = "text"; input.maxLength = 32; input.placeholder = t("namePlaceholder"); input.setAttribute("aria-label", t("setName")); input.value = state.name;
    input.addEventListener("input", () => { state.name = input.value; state.nameCustomized = Boolean(input.value.trim()); drawProfile(); });
    popover.append(input); input.focus(); input.setSelectionRange(input.value.length, input.value.length); return;
  }
  const choices = document.createElement("div"); choices.className = "avatar-options";
  for (const [index, option] of avatars.entries()) {
    const button = document.createElement("button"); button.className = "avatar-choice"; button.type = "button"; button.setAttribute("aria-label", t("animalNames")[index]); button.setAttribute("aria-pressed", String(state.avatar === option.id && !state.image)); button.innerHTML = avatarMarkup(option.id);
    button.addEventListener("click", () => { state.avatar = option.id; state.image = null; if (!state.nameCustomized) state.name = t("nicknames")[index]; drawProfile(); setDetail("avatar"); }); choices.append(button);
  }
  const label = document.createElement("label"); label.className = "upload-label"; label.htmlFor = "avatar-file"; label.textContent = state.image ? t("replace") : t("upload");
  const file = document.createElement("input"); file.className = "file-input"; file.id = "avatar-file"; file.type = "file"; file.accept = "image/jpeg,image/png,image/webp";
  file.addEventListener("change", () => uploadAvatar(file.files?.[0])); choices.append(label, file);
  if (state.image) { const remove = document.createElement("button"); remove.className = "text-button"; remove.type = "button"; remove.textContent = t("remove"); remove.addEventListener("click", () => { state.image = null; drawProfile(); setDetail("avatar"); }); choices.append(remove); }
  popover.append(choices);
}
function formatTime(value) { return new Intl.DateTimeFormat(currentLanguage, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(value)); }
function updateGuestScrollbar() {
  const maxScroll = feed.scrollHeight - feed.clientHeight;
  const trackHeight = scrollTrack.clientHeight;
  if (maxScroll <= 0 || trackHeight <= 0) {
    feedViewport.dataset.scrollable = "false";
    return;
  }
  const thumbHeight = Math.min(trackHeight, Math.max(18, trackHeight * feed.clientHeight / feed.scrollHeight));
  const thumbTop = (trackHeight - thumbHeight) * (feed.scrollTop / maxScroll);
  feedViewport.dataset.scrollable = "true";
  scrollThumb.style.height = `${thumbHeight}px`;
  scrollThumb.style.transform = `translateY(${thumbTop}px)`;
}
function renderMessages() {
  feed.replaceChildren();
  if (state.next) { const older = document.createElement("button"); older.className = "load-older"; older.type = "button"; older.textContent = t("loadOlder"); older.addEventListener("click", () => loadMessages(state.next, true)); feed.append(older); }
  if (!state.items.length && !state.loading) { const empty = document.createElement("p"); empty.className = "guest-empty"; empty.textContent = t("noMessages"); feed.append(empty); }
  if (state.loading && !state.items.length) { const loading = document.createElement("p"); loading.className = "empty-state"; loading.textContent = t("loading"); feed.append(loading); }
  const list = document.createElement("ul"); list.className = "message-list";
  for (const entry of state.items) {
    const row = document.createElement("li"); row.className = "message-entry";
    const avatar = entry.avatar?.startsWith("/api/avatar/") ? `<img class="avatar-badge" src="${entry.avatar}" alt="">` : avatarMarkup(entry.avatar);
    row.insertAdjacentHTML("afterbegin", avatar);
    const main = document.createElement("div"); main.className = "message-main";
    const meta = document.createElement("div"); meta.className = "message-meta";
    const name = document.createElement("strong"); name.textContent = entry.name || t("anonymous"); meta.append(name);
    if (entry.location) { const location = document.createElement("span"); location.className = "message-location"; location.textContent = entry.location; meta.append(location); }
    const remove = document.createElement("button"); remove.className = "text-button message-delete"; remove.type = "button"; remove.textContent = t("delete"); remove.addEventListener("click", () => deleteEntry(entry)); meta.append(remove);
    const secondary = document.createElement("div"); secondary.className = "message-secondary"; const time = document.createElement("time"); time.dateTime = entry.createdAt; time.textContent = formatTime(entry.createdAt); secondary.append(time);
    const text = document.createElement("p"); text.className = "message-text"; text.textContent = entry.message;
    main.append(meta, secondary); row.append(main, text); list.append(row);
  }
  feed.append(list);
  updateGuestScrollbar();
}
feed.addEventListener("scroll", updateGuestScrollbar, { passive: true });
new ResizeObserver(updateGuestScrollbar).observe(feed);
scrollTrack.addEventListener("pointerdown", (event) => {
  const maxScroll = feed.scrollHeight - feed.clientHeight;
  const trackRect = scrollTrack.getBoundingClientRect();
  const thumbHeight = scrollThumb.offsetHeight;
  const maxThumbTop = trackRect.height - thumbHeight;
  if (maxScroll <= 0 || maxThumbTop <= 0) return;
  event.preventDefault();
  if (event.target === scrollThumb) {
    const startY = event.clientY;
    const startScroll = feed.scrollTop;
    scrollTrack.setPointerCapture(event.pointerId);
    const move = (moveEvent) => {
      feed.scrollTop = startScroll + (moveEvent.clientY - startY) / maxThumbTop * maxScroll;
    };
    const stop = () => {
      scrollTrack.removeEventListener("pointermove", move);
      scrollTrack.removeEventListener("pointerup", stop);
      scrollTrack.removeEventListener("pointercancel", stop);
    };
    scrollTrack.addEventListener("pointermove", move);
    scrollTrack.addEventListener("pointerup", stop, { once: true });
    scrollTrack.addEventListener("pointercancel", stop, { once: true });
    return;
  }
  const nextTop = event.clientY - trackRect.top - thumbHeight / 2;
  feed.scrollTop = Math.max(0, Math.min(1, nextTop / maxThumbTop)) * maxScroll;
});
async function loadMessages(before, older = false) {
  if (state.loading) return;
  state.loading = true; renderMessages();
  const oldHeight = feed.scrollHeight, oldTop = feed.scrollTop;
  try {
    const response = await fetch("/api/messages" + (before ? `?before=${before}` : ""), { cache: "no-store" });
    if (!response.ok) throw new Error(t("loadError"));
    const result = await response.json();
    const existing = new Set(state.items.map((entry) => entry.id));
    state.items = older ? [...state.items, ...result.items.filter((entry) => !existing.has(entry.id))] : result.items;
    state.items.sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id - b.id); state.next = result.next;
    state.loading = false; renderMessages();
    if (older) feed.scrollTop = oldTop + feed.scrollHeight - oldHeight; else feed.scrollTop = feed.scrollHeight;
  } catch (error) { state.loading = false; renderMessages(); showError(error.message); }
}
async function loadReleases() {
  try {
    const response = await fetch("/api/releases", { cache: "no-store" }); if (!response.ok) return;
    const { releases } = await response.json(); const values = new Map(releases.map((item) => [item.projectId, item.releasedAt]));
    for (const node of document.querySelectorAll("[data-release]")) { const value = values.get(node.dataset.release); if (!value) continue; node.dateTime = value; node.textContent = new Intl.DateTimeFormat(currentLanguage, { year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23" }).format(new Date(value)); }
  } catch { /* Keep the project dates already displayed in the page. */ }
}
async function uploadAvatar(file) {
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) { showError(t("avatarFileError")); return; }
  try {
    const image = await createImageBitmap(file), canvas = document.createElement("canvas"); canvas.width = 128; canvas.height = 128;
    const size = Math.min(image.width, image.height), context = canvas.getContext("2d");
    if (!context) throw new Error(t("avatarError"));
    context.drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 128, 128); image.close();
    state.image = canvas.toDataURL("image/png").split(",")[1]; drawProfile(); setDetail("avatar");
  } catch (error) { showError(error.message || t("avatarError")); }
}
function showError(message) { errorBox.textContent = message; errorBox.hidden = !message; }
function mergeNewEntry(entry) { state.items = [...state.items.filter((item) => item.id !== entry.id), entry].sort((a,b) => a.createdAt.localeCompare(b.createdAt) || a.id-b.id); renderMessages(); feed.scrollTop = feed.scrollHeight; }
async function submitMessage(event) {
  event.preventDefault(); if (state.sending) return;
  const content = messageInput.value.trim() || state.greeting; if (!content) return;
  state.sending = true; sendButton.disabled = true; showError(""); state.draftId ||= crypto.randomUUID();
  try {
    const response = await fetch("/api/messages", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({submissionId:state.draftId,message:content,name:state.name,location:state.location,avatar:state.image ? null : state.avatar,avatarImage:state.image}) });
    const result = await response.json(); if (!response.ok) throw new Error(result.error || t("sendError"));
    mergeNewEntry(result.item); messageInput.value = ""; state.draftId = null; setDetail(""); liveStatus.textContent = t("published");
  } catch (error) { showError(error.message || t("sendError")); }
  finally { state.sending = false; sendButton.disabled = false; }
}
async function deleteEntry(entry, key) {
  if (!entry.isOwn && key === undefined) { state.deleteTarget = entry; $("#delete-error").hidden = true; $("#delete-key").value = ""; $("#delete-dialog").showModal(); return; }
  try {
    const response = await fetch(`/api/messages/${entry.id}`, { method:"DELETE", headers:key === undefined ? {} : {"X-Delete-Key":key} });
    const result = await response.json(); if (!response.ok) { if (result.requiresKey && key === undefined) { state.deleteTarget = entry; $("#delete-dialog").showModal(); return; } throw new Error(result.error || t("deleteError")); }
    state.items = state.items.filter((item) => item.id !== entry.id); renderMessages(); $("#delete-dialog").close();
  } catch (error) { const box = $("#delete-error"); box.textContent = error.message; box.hidden = false; }
}
function initLayout() {
  const section = $(".projects");
  for (const button of document.querySelectorAll("[data-layout]")) button.addEventListener("click", () => { const layout = button.dataset.layout; section.classList.toggle("projects--tiles", layout === "tiles"); section.classList.toggle("projects--list", layout === "list"); for (const other of document.querySelectorAll("[data-layout]")) other.setAttribute("aria-pressed", String(other === button)); try { localStorage.setItem("portal-project-layout", layout); } catch {} });
  try { const saved = localStorage.getItem("portal-project-layout"); if (saved === "tiles") document.querySelector('[data-layout="tiles"]').click(); } catch {}
}
const DAY_START_HOUR = 6;
const NIGHT_START_HOUR = 18;
let manualThemeUntil = 0;
let themeTimer;
function isNightAt(date) {
  const hour = date.getHours();
  return hour < DAY_START_HOUR || hour >= NIGHT_START_HOUR;
}
function nextThemeBoundary(date) {
  const next = new Date(date);
  if (date.getHours() < DAY_START_HOUR) next.setHours(DAY_START_HOUR, 0, 0, 0);
  else if (date.getHours() < NIGHT_START_HOUR) next.setHours(NIGHT_START_HOUR, 0, 0, 0);
  else {
    next.setDate(next.getDate() + 1);
    next.setHours(DAY_START_HOUR, 0, 0, 0);
  }
  return next;
}
function setNightMode(enabled) {
  if (enabled) document.documentElement.dataset.theme = "night";
  else delete document.documentElement.dataset.theme;
  themeToggle.setAttribute("aria-pressed", String(enabled));
  themeToggle.setAttribute("aria-label", enabled ? t("day") : t("night"));
  themeToggle.title = enabled ? t("day") : t("night");
}
function syncNightModeWithLocalTime() {
  const now = new Date();
  if (now.getTime() >= manualThemeUntil) {
    manualThemeUntil = 0;
    setNightMode(isNightAt(now));
  }
  clearTimeout(themeTimer);
  themeTimer = setTimeout(syncNightModeWithLocalTime, Math.max(250, nextThemeBoundary(now).getTime() - now.getTime() + 50));
}
themeToggle.addEventListener("click", () => {
  manualThemeUntil = nextThemeBoundary(new Date()).getTime();
  setNightMode(document.documentElement.dataset.theme !== "night");
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") syncNightModeWithLocalTime();
});
syncNightModeWithLocalTime();
avatarToggle.addEventListener("click", () => setDetail("avatar")); nameToggle.addEventListener("click", () => setDetail("name"));
$("#profile-settings").addEventListener("click", (event) => { if (event.target.closest("#profile-location button")) { state.locationRemoved = true; state.location = ""; drawProfile(); } });
document.addEventListener("pointerdown", (event) => { if (!event.target.closest("#profile-settings,.composer-popover")) setDetail(""); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setDetail(""); });
form.addEventListener("submit", submitMessage); $("#refresh-messages").addEventListener("click", () => loadMessages());
$("#cancel-delete").addEventListener("click", () => $("#delete-dialog").close());
$("#delete-form").addEventListener("submit", (event) => { event.preventDefault(); if (state.deleteTarget) deleteEntry(state.deleteTarget, $("#delete-key").value); });
$("#delete-dialog").addEventListener("close", () => { $("#delete-key").value = ""; state.deleteTarget = null; });
initLayout(); state.avatar = avatars[randomIndex(avatars.length)].id; state.name = translations["zh-CN"].nicknames[currentAvatarIndex()]; drawProfile();
applyLanguage(detectLanguage());
$("#language-picker").addEventListener("change", (event) => applyLanguage(event.target.value));
fetch("/api/geo", {cache:"no-store"}).then((response) => response.ok ? response.json() : null).then((result) => { if (result?.suggestion && !state.locationRemoved) { state.location = result.suggestion; drawProfile(); } }).catch(() => {});
loadMessages(); loadReleases();
