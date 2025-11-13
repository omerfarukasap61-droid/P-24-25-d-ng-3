// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Çocuk Sağlığı 3. Döngü 2. Grup Sınavı)
const questions = [
  {
    "qNumber": "1",
    "question": "Aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Bağ doku hastalıklarında kıl köküne kanamalar olur",
      "FVIII eksikliğinde yenidoğan döneminde göbekten uzamış kanama olur",
      "Hemofililerde mukoza kanamaları ön plandadır",
      "FXII eksikliğinde ilk klinik bulgu mukozal kanamadır",
      "FXIII eksikliğinde aPTT uzamıştır"
    ],
    "correctAnswer": "Bağ doku hastalıklarında kıl köküne kanamalar olur"
  },
  {
    "qNumber": "2",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "hemofili hastalarının aile sorgulamasında babanın erkek 1. dereceden erkek akrabalarında hastalık sorgulanmalıdır",
      "Von Wille Brand hastalığında (vWH) ristocetin co-faktör aktivitesi %50 nin altında olması tanıyı koydurur",
      "Kanama zamanının normal olması vWH'nı tanıdan dışlatmaz",
      "Hemofili de kanama zamanı normaldir",
      "Hemofili sadece erkeklerde görülen bir hastalık değildir"
    ],
    "correctAnswer": "hemofili hastalarının aile sorgulamasında babanın erkek 1. dereceden erkek akrabalarında hastalık sorgulanmalıdır"
  },
  {
    "qNumber": "3",
    "question": "16 yaşında bir erkek çocuk ergenlik bulgularının olmaması yakınması ile getiriliyor, 11 aylıkken orşiopeksi operasyonu geçirdiği öğreniliyor, muayenesinde anosmi ve işitme kaybı olduğu saptanıyor, bilateral testis volumü 3 ml olan hastanın laboratuvar incelemesinde; testosteron, LH ve FSH düzeylerinin düşük saptanıyor, hastamızın tanısı aşağıdakilerden hangisidir?",
    "options": [
      "Kallmann sendromu",
      "Noonan sendromu",
      "Klinefelter sendromu",
      "Fonksiyonel hipogonadotropik hipogonadi",
      "Primer hipogonadi"
    ],
    "correctAnswer": "Kallmann sendromu"
  },
  {
    "qNumber": "4",
    "question": "Aşağıdakilerden hangisi \"Mülleryen disgenezi\" için doğru değildir?",
    "options": [
      "Ambigius genitaleye neden olur",
      "Primer amenore yakınması ile gelebilir",
      "WNT4 geninde mutasyon olabilir",
      "Renal anomali eşlik edebilir",
      "İşitme kaybı olabilir"
    ],
    "correctAnswer": "Ambigius genitaleye neden olur"
  },
  {
    "qNumber": "5",
    "question": "Kronik böbrek hastalığı olan bir çocuğun izleminde hangisi yanlıştır?",
    "options": [
      "Ateşli enfeksiyonlarda nonsteroid antiinflamatuvar kullanılmalıdır.",
      "Boy uzaması takip edilmelidir.",
      "Albuminüri/proteinüri takip edilmelidir.",
      "Kan basıncı takip edilmeli, hipertansiyondan kaçınılmalıdır.",
      "Dehidratasyondan kaçınılmalıdır."
    ],
    "correctAnswer": "Ateşli enfeksiyonlarda nonsteroid antiinflamatuvar kullanılmalıdır."
  },
  {
    "qNumber": "6",
    "question": "Dehidrate ve oligürisi olan bebekte hangisi yanlıştır?",
    "options": [
      "Sıvı infüzyonları ve furosemid sonrası idrar çıkarmayan hastaya 100ml/kg idame ve dehidratasyonun derecesine göre defisit tedavisi verilir.",
      "1 saatte 20 ml/kg %0.9 NaCl infüzyonu yapılmalıdır, idrar çıkarmazsa bir kez daha tekrarlanmalıdır.",
      "İdrar dansitesi 1020 ve üstünde olan hastaların sıvı infüzyonuna cevabı daha iyidir.",
      "Sıvı infüzyonları sonrası idrar çıkarmayan hastaya furosemid verilir.",
      "Sıvı infüzyonları sonrası idrar çıkaran hastaya idame ve defisit tedavisi uygulanır."
    ],
    "correctAnswer": "Sıvı infüzyonları ve furosemid sonrası idrar çıkarmayan hastaya 100ml/kg idame ve dehidratasyonun derecesine göre defisit tedavisi verilir."
  },
  {
    "qNumber": "7",
    "question": "Ülkemizde aşı şemasına uygun şekilde aşılanmış 6 aylık yüksek ateşli ve genel durumu iyi olmayan düşkün görünümlü bir bebekte fizik incelemede akut ateş odağı tespit edilememiştir. Aşağıdakilerden hangisi doğrudur?",
    "options": [
      "En büyük olasılıkla idrar yolu enfeksiyonudur.",
      "En büyük olasılıkla menenjittir.",
      "En büyük olasılıkla bakteriyemi/sepsistir.",
      "Kültür olarak kan kültürü ve BOS kültürü gönderilip antibiyotik başlanmalıdır.",
      "İdrar torbası ile elde edilen idrar kültürü gönderilmeli ve idrardan tahlil yapılmalı, kültür sonucu beklenmeden antibiyotik başlanmalıdır."
    ],
    "correctAnswer": "En büyük olasılıkla idrar yolu enfeksiyonudur."
  },
  {
    "qNumber": "8",
    "question": "Proteinüri ile ilgili hangisi yanlıştır?",
    "options": [
      "Minimal değişim hastalığında nonselektif, seçici olmayan proteinüri görülür. Albumin ve daha büyük molekül ağırlıklı proteinler, İmmunglobulin ağır zincirleri idrarda saptanır.",
      "Dipstick idrar daldırma çubuğu testi ile sadece albümin varlığı tespit edilebilir.",
      "Glomerüler proteinürilerde idrarda albümin atılır. İdrar çubuk testiyle saptanır.",
      "Tübüler proteinürilerde düşük molekül ağırlıklı proteinler atılır. İdrar çubuk testiyle saptanamaz.",
      "Ortostatik proteinürili çocuklarda gece yatar pozisyonda üretilmiş olan idrar örneği sabah test edildiğinde idrarda protein saptanmaz."
    ],
    "correctAnswer": "Minimal değişim hastalığında nonselektif, seçici olmayan proteinüri görülür. Albumin ve daha büyük molekül ağırlıklı proteinler, İmmunglobulin ağır zincirleri idrarda saptanır."
  },
  {
    "qNumber": "9",
    "question": "4. Yedi aylık siyanotik çocuk spell geçirmesi nedeniyle acil poliklinikte görülüyor. Spell i düzeltilen hastanın muayenesinde çomak parmak ve pulmoner odakta sistolik ejeksiyon üfürümü duyuluyor. Telekardiyografide tahta pabuç görünümü saptanan hastada en olasılıklı tanı hangisidir?",
    "options": [
      "Fallot tetralojisi",
      "Total anormal pulmoner venöz dönüş anomalisi",
      "Triküspit kapağın Ebstein anomalisi",
      "Büyük arterlerin transpozisyonu",
      "Turunkus arteriyozus"
    ],
    "correctAnswer": "Fallot tetralojisi"
  },
  {
    "qNumber": "10",
    "question": "3. Gebeliği 18. Haftasında yapılan fetal ekokardiyografide komplet atriyoventriküler septal defekt saptanıyorsa, ailenin özellikle hangi sendrom yönünden uyarılması gerekir?",
    "options": [
      "Down sendromu",
      "Klinefelter sendromu",
      "Di-George sendromu",
      "Marfan sendromu",
      "Turner sendromu"
    ],
    "correctAnswer": "Down sendromu"
  },
  {
    "qNumber": "11",
    "question": "Akut romatizmal ateş ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Kalpte en sık tutulan kapak aort kapağıdır",
      "Orta ve büyük eklemler sık tutulur",
      "En geç ortaya çıkan majör bulgu Sydenham koreası dır",
      "Kalça ve omuz eklemi nadir tutulur",
      "Ülkemiz için, başka bir nedene bağlanamayan aseptik monoartirit majör bulgu olarak alınabilir"
    ],
    "correctAnswer": "Kalpte en sık tutulan kapak aort kapağıdır"
  },
  {
    "qNumber": "12",
    "question": "Aşağıdaki kardiyak patolojilerin hangisinde kalp yetmezliği beklenen bir klinik değildir?",
    "options": [
      "Fallot tetralojisi",
      "Patent duktus arteriyozus",
      "Atriyoventriküler septal defekt",
      "Atriyal septal defekt",
      "Ventriküler septal defekt"
    ],
    "correctAnswer": "Fallot tetralojisi"
  },
  {
    "qNumber": "13",
    "question": "Bulantı, kusma ve karın ağrısı yakınması ile getirilen 3.5 yaşındaki çocuğun muayenesinde orta derecede dehidratasyon, laboratuvarında serum glukoz 402 mg/dl, Na 130 mEq/l potasyum 5.0, HbA1c %12.5, kan gazında pH 7.12, HCO3 7 mmol/l saptanıyor. Bu hasta için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Sıvı tedavisi 3750 ml/m2/48 saatlik infüzyon şeklinde başlanır",
      "Hasta ağır diyabetik ketoasidoz tablosundadır",
      "Hiponatremiye yönelik sodyum defisit tedavisi verilir",
      "Mayisine potasyum eklenmez, 4 saat sonra potasyum kontrolü yapılır",
      "Kristalize insülin 6 saatte bir s.c. 0.5 Ü/kg/doz başlanır"
    ],
    "correctAnswer": "Sıvı tedavisi 3750 ml/m2/48 saatlik infüzyon şeklinde başlanır"
  },
  {
    "qNumber": "14",
    "question": "Yüksek ateş yakınması ile polikliniğe getirilen 7 yaşındaki bir erkek çocuğun fizik muayenesinde; genel durum iyi, ateş 38°C, kan basıncı normal, beden kitle indeksinin persentili 92, bilateral tonsiller hiperemik, bilateral testis volümü 6ml, pubik ve aksiller kıllanma yok, diğer sistemlerde patolojik bulgu saptanmıyor. Bu çocuk için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kemik yaşı tayini yapılmalıdır",
      "Ateşi olan bir çocuğun testis volümü ölçülmemelidir",
      "Oral glukoz tolerans testi yapılmalıdır",
      "ACTH uyarı testi yapılmalıdır",
      "Tonsillektomi ve sünnet edilmelidir"
    ],
    "correctAnswer": "Kemik yaşı tayini yapılmalıdır"
  },
  {
    "qNumber": "15",
    "question": "Aşağıdaki hastalıklardan hangisi gecikmiş ergenliğe neden olmaz?",
    "options": [
      "McCune Albright sendromu",
      "Kallman sendromu",
      "Turner sendromu",
      "Çölyak hastalığı",
      "Anoreksi nervoza"
    ],
    "correctAnswer": "McCune Albright sendromu"
  },
  {
    "qNumber": "16",
    "question": "Hipokalsemiye neden olan aşağıdaki hastalıklardan hangisinde hipofosfatemi eşlik eden bir bulgu olabilir?",
    "options": [
      "Malnütrisyon",
      "Hipoparatiroidi",
      "Kronik böbrek yetmezliği",
      "Psödohipoparatiroidi",
      "Rabdomiyoliz"
    ],
    "correctAnswer": "Malnütrisyon"
  },
  {
    "qNumber": "17",
    "question": "Akut odağı olmayan hastaların değerlendirilmesi ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır.",
      "Ateşi >39° C, >3 ay, beyaz küre >20000 mm3 olan hastaya arka ön akciğer grafisi çekilmelidir.",
      "<1 ay olan her bebek hastaneye yatırılarak tetkik tedavi edilmelidir.",
      "Toksik olan her bebek hastaneye yatırılarak tedavi edilmelidir.",
      "1-3 aylık bebekler risk kriterleri belirlenerek takip tedavi edilmelidir."
    ],
    "correctAnswer": "Her hastadan ateş odağı saptamak için idrar örneği alınmalıdır."
  },
  {
    "qNumber": "18",
    "question": "Aşağıdaki hastalık ve döküntü eşleştirmelerinden hangisi yanlıştır?",
    "options": [
      "Roseola infantum- Forcheimer lekesi",
      "Roseola infantum-Nagayama spot",
      "Kızamık- Koplik lekesi",
      "EBV- Gianotti crosti",
      "Kızıl- Pastia çizgileri"
    ],
    "correctAnswer": "Roseola infantum- Forcheimer lekesi"
  },
  {
    "qNumber": "19",
    "question": "Boğmaca hastalığının ayırıcı tanısında aşağıdaki etkenlerin neden olduğu enfeksiyon hastalıklarından hangisi yer almaz?",
    "options": [
      "Streptococcus pneumonia",
      "Respiratuar sinsityal virüs",
      "Parainfluenza virusları",
      "Klamidya pneumonia",
      "Mycoplasma pneumonia"
    ],
    "correctAnswer": "Streptococcus pneumonia"
  },
  {
    "qNumber": "20",
    "question": "Aşağıdakilerden hangisi TDT'inin yanlış negatif sonuçlanmasına neden olmaz?",
    "options": [
      "Akut bakteriyel menenjit",
      "Kızamık aşısı",
      "Bruselloz",
      "Kronik böbrek yetmezliği",
      "Lenfoma"
    ],
    "correctAnswer": "Akut bakteriyel menenjit"
  },
  {
    "qNumber": "21",
    "question": "Meningokok hastalığında temaslı profilaksisinde çocuk hastalara aşağıdaki antibiyotiklerden hangisi önerilir?",
    "options": [
      "Rifampisin",
      "Meropenem",
      "Ciprofloksasin",
      "Trimetoprim sulfametoksazol",
      "Amoksisilin klavulonik asit"
    ],
    "correctAnswer": "Rifampisin"
  },
  {
    "qNumber": "22",
    "question": "Aşağıdaki boy kısalığı etiyolojilerinden hangisinde kemik yaşı takvim yaşına eşittir?",
    "options": [
      "Ailesel boy kısalığı",
      "Konstitusyonel büyüme ve ergenlik gecikmesi",
      "Konjenital hipotiroidi",
      "Büyüme hormonu eksikliği",
      "Puberte prekoks"
    ],
    "correctAnswer": "Ailesel boy kısalığı"
  },
  {
    "qNumber": "23",
    "question": "Üç aylık erkek hasta gelişme geriliği ve kabızlık şikayetleriyle başvurdu. Fizik muayenede kaba yüz görünümü, guatr ve soğuk cilt mevcuttu. Tanıda aşağıdakilerden hangisini öncelikle düşünürsünüz?",
    "options": [
      "Dishormonogenez",
      "Hipofiz adenomu",
      "Metabolik hastalık",
      "Büyüme hormonu eksikliği",
      "Panhipopituitarizm"
    ],
    "correctAnswer": "Dishormonogenez"
  },
  {
    "qNumber": "24",
    "question": "On yaşında erkek hasta canlı bakış ve çarpıntı şikayetiyle başvurdu. Fizik muayenede ek olarak tremor ve hipertansiyon saptandı, tiroid bezi palpabl idi. Öncelikle hangi ön tanıyı düşünürsünüz?",
    "options": [
      "Graves",
      "Eksojen tiroid hormonu alımı",
      "TSH eksikliği",
      "Tiroid disgenezisi",
      "McCune-Albright sendromu"
    ],
    "correctAnswer": "Graves"
  },
  {
    "qNumber": "25",
    "question": "Aşağıdakilerden hangisi tip 1 diyabette tanı anında öncelikle beklenen semptomlardan değildir?",
    "options": [
      "Büyümede duraksama",
      "Poliüri",
      "Polidipsi",
      "Polifaji",
      "Kilo kaybı"
    ],
    "correctAnswer": "Büyümede duraksama"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdakilerden hangisi hipokalsemi bulgularından değildir?",
    "options": [
      "EKG'de kısa QT",
      "Kardiyak kontraktilite bozukluğu",
      "Tetani",
      "Konvülsiyon",
      "Chvostek bulgusu"
    ],
    "correctAnswer": "EKG'de kısa QT"
  },
  {
    "qNumber": "27",
    "question": "I. Başhekimlik aracılığı ile bildirim yapılabilir.\nII. Hastane polisi olan bir hastanede olgu ile karşılaşılmış ise hastane polisine ihbar yapılabilir.\nIII. Emniyet Müdürlüğü Çocuk Şubesi doğrudan aranarak bildirim yapılabilir.\nIV. Cumhuriyet Başsavcılığı'na telefon (tercihen), faks ve resmi yazı ile gizli ve ivedi olarak ihbar yapılabilir.\nV. Kurumda sosyal hizmet uzmanı vasıtasıyla bildirim yapılabilir.\nYukarıdakilerden hangileri bir hekimin çocuk hastasında karşılaştığı istismarı bildirme yolları arasında yer alır?",
    "options": [
      "I, II, III, IV, V",
      "I, II, IV, V",
      "II, III, IV, V",
      "I, II, III, IV",
      "II, IV, V"
    ],
    "correctAnswer": "I, II, III, IV, V"
  },
  {
    "qNumber": "28",
    "question": "On iki yaşında kız hasta halsizlik yakınması başvurdu. Serum magnezyum düzeyi düşük olan hastanın venöz kan gazında pH 7,55 ve bikarbonat düzeyi 38 mmol/L olduğu belirlenmiştir. Hastanın bulguları aşağıdaki hastalıklardan hangisi ile uyumludur?",
    "options": [
      "Gitelman Sendromu",
      "Fanconi Sendromu",
      "Bartter Sendromu",
      "Adrenogenital sendrom",
      "Fanconi-Bickel Sendromu"
    ],
    "correctAnswer": "Gitelman Sendromu"
  },
  {
    "qNumber": "29",
    "question": "Aşağıda romatolojik hastalıklarda görülen döküntü özellikleri eşleştirilmiştir. Doğruyu işaretleyiniz.\nI. Ailesel Akdeniz Ateşi - Erizipel benzeri döküntü\nII. Sistemik jüvenil idyopatik artrit - Gövdede belirgin somon rengi döküntü\nIII. Dermatomiyozit - Heliotrop döküntü",
    "options": [
      "I, II ve III",
      "Yaılnız I ve III doğru",
      "Yalnız I ve II doğru",
      "Yalnız III doğru",
      "Yalnız II ve III doğru"
    ],
    "correctAnswer": "I, II ve III"
  },
  {
    "qNumber": "30",
    "question": "Prematüre doğmuş bir çocuğun hipertansiyon yönünden en uygun izlemi aşağıdakilerden hangisi ile olur?",
    "options": [
      "Aralıklı 24 saatlik ayaktan kan basıncı izlemi",
      "Baş ağrısı olunca yakın kan basıncı izlemi",
      "Serum kreatinin düzeyi artınca yakın kan basıncı izlemi",
      "İdrarda proteinüri olduğunda yakın kan basıncı izlemi",
      "İdrarda hematüri olduğunda yakın kan basıncı izlemi"
    ],
    "correctAnswer": "Aralıklı 24 saatlik ayaktan kan basıncı izlemi"
  },
  {
    "qNumber": "31",
    "question": "Aşağıdaki otoantikorlardan hangisi ilaca bağlı gelişen lupusta pozitiftir?",
    "options": [
      "Anti-histon",
      "Anti-ribozomal P",
      "Anti-topoizomeraz I",
      "Anti-topoizomeraz III",
      "Anti-nötrofil sitoplazmik antikor"
    ],
    "correctAnswer": "Anti-histon"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdakilerden hangisi otoinflamatuvar hastalığı akla getiren bulgudur?",
    "options": [
      "En az dört kez yineleyen ateş ataklarının olması",
      "Ataklar sırasında otoantikorların pozitif olması",
      "Ataklar sırasında bakteriyel seroloji testlerinin pozitif olması",
      "Ataklar sırasında farklı odaklardan kanamanın olması",
      "Hastaların çoğunda X'e bağlı kalıtım gösteren özelliği nedeniyle erkek çocukların ve bunların dayılarının etkilenmesi"
    ],
    "correctAnswer": "En az dört kez yineleyen ateş ataklarının olması"
  },
  {
    "qNumber": "33",
    "question": "Metillmalonik asidemisi olan bir hastanın kan gazında bikarbonat düzeyi 6 mmol/L ölçülmüştür. Parsiyel karbondioksit basıncının beklenen kompensasyon düzeyi aşağıdakilerden hangisidir?",
    "options": [
      "19 mmHg",
      "12 mmHg",
      "39 mmHg",
      "27 mmHg",
      "41 mmHg"
    ],
    "correctAnswer": "19 mmHg"
  },
  {
    "qNumber": "34",
    "question": "Aşağıda sistemik başlangıçlı jüvenil idyopatik artrit (JİA)'i diğer JİA alt tiplerinden ayıran özellikler aşağıda sıralanmıştır. Doğruyu işaretleyiniz.\nI. İki hafta süren yüksek ateşin eşlik etmesi\nII. Üveit görülme oranının yüksek olması\nIII. Antinükleer antikor pozitifliğinin %80 oranında görülmesi\nIV. Akut faz yanıtının düşük olması\nV. Makrofaj aktivasyon sendromu gelişme riskinin yüksek olması",
    "options": [
      "Yalnız I ve V doğru",
      "I, II, III, IV ve V doğru",
      "Yalnız I, II ve V doğru",
      "Yalnız I, II, III ve V doğru",
      "Yalnız III ve V doğru"
    ],
    "correctAnswer": "Yalnız I ve V doğru"
  },
  {
    "qNumber": "35",
    "question": "Beş gündür süren yüksek ateş ve gözlerinde pürülan akıntının eşlik etmediği kızarıklık yakınması olan üç yaşındaki kız hastanın fizik incelemesinde dilde çilek dili görünümü, avuç içlerinde endurasyon, el sırtlarında ödem ve perineal bölgede kızarıklık belirlenmiştir. Laboratuvar incelemesinde hemoglobin düzeyi 10,1 g/dL beyaz küre sayısı 16000/mm3 ve trombosit sayısı 1.020.000/mm3 olup hiponatremi ve hipoalbüminemi tespit edilen hastanın bulguları aşağıdaki hastalıklardan hangisine uymaktadır?",
    "options": [
      "Kawasaki Hastalığı",
      "Behçet Hastalığı",
      "Sjögren Sendromu",
      "Poliarteritis nodoza",
      "Takayasu Arteriti"
    ],
    "correctAnswer": "Kawasaki Hastalığı"
  },
  {
    "qNumber": "36",
    "question": "Hipertansiyonu olan çocuklara yapılması gereken farmakolojik olmayan önerilerin bir kısmı aşağıda sıralanmıştır. Doğruyu işaretleyiniz.\nI. Tuzsuz ve kalsiyumdan zengin diyet\nII. Potasyumdan zengin diyet\nIII. Yürüyüş ve yüzme gibi egzersizler\nIV. Barfiks ve ağırlık kaldırma egzersizleri",
    "options": [
      "Yalnız II ve III doğru",
      "I, II, III ve IV doğru",
      "Yalnız I ve III doğru",
      "Yalnız I ve IV doğru",
      "Yalnız I, II ve III doğru"
    ],
    "correctAnswer": "Yalnız II ve III doğru"
  },
  {
    "qNumber": "37",
    "question": "Morbid obez ve hipertansif dokuz yaşındaki bir erkek çocukta mikoalbüminüri belirlenmiştir. Bu hastada ilk tercih edilecek antihipertansif ilaç aşağıdakilerden hangisidir?",
    "options": [
      "Enalapril",
      "Verapamil",
      "Diltiazem",
      "Propranolol",
      "Hidralazin"
    ],
    "correctAnswer": "Enalapril"
  },
  {
    "qNumber": "38",
    "question": "Aşağıda eklem şişliğine neden olan hastalıklar ile laboratuvar bulguları eşleştirilmiştir. Doğruyu işaretleyiniz.\nI. Hemofili A - Parsiyel tromboplastin zamanında uzama\nII. Septik artrit - Eklem sıvısı kültüründe mikroorganizma üremesi\nIII. Ailesel Akdeniz Ateşi - Serum amiloid A düzeyinde beklenenin üzerinde azalma",
    "options": [
      "Yalnız I ve II doğru",
      "I, II ve III doğru",
      "Yalnız II doğru",
      "Yalnız II ve III doğru",
      "Yalnız I ve III doğru"
    ],
    "correctAnswer": "Yalnız I ve II doğru"
  },
  {
    "qNumber": "39",
    "question": "Bir çocuk hastanın acilde değerlendirilmesinde aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Pediatrik değerlendirme üçgeni ile değerlendirilen kritik bir hasta stabil değil ise bir sonraki aşamada ABCDE değerlendirme aracı kullanılarak değerlendirilmelidir.",
      "Pediatrik değerlendirme üçgeni ile değerlendirilen, kritik bir hasta olsun veya olmasın her hasta stabil olsa bile bir sonraki aşamada, ABCDE değerlendirme aracı kullanılarak değerlendirilmelidir.",
      "ABCDE değerlendirme aracı kullanılırken herhangi bir değerlendirme elemanından başlanabilir.",
      "ABCDE değerlendirme aracını kullanırken bir başka değerlendirme elemanına geçildiyse geriye dönerek tekrar tekrar değerlendirmede bulunmaya gerek yoktur.",
      "Kritik çocuk bir hasta değerlendirilirken birincil değerlendirmede mutlaka basit bir öykü daha sonra ayrıntılı bir öykü alınmalıdır."
    ],
    "correctAnswer": "Pediatrik değerlendirme üçgeni ile değerlendirilen kritik bir hasta stabil değil ise bir sonraki aşamada ABCDE değerlendirme aracı kullanılarak değerlendirilmelidir."
  },
  {
    "qNumber": "40",
    "question": "Aşağıdakilerden hangisi çocuk acil servisinde çocuk değerlendirme üçgenine göre değerlendirdiğimiz hastanın ilk olası tanılarından birisi değildir?",
    "options": [
      "Nöbet",
      "Solunum sıkıntısı",
      "Solunum yetersizliği",
      "Santral sinir sistemi işlev bozukluğu",
      "Kalp-Solunum durması/yetersizliği"
    ],
    "correctAnswer": "Nöbet"
  },
  {
    "qNumber": "41",
    "question": "Aşağıdaki laboratuvar bulgularından hangisi primer immün yetmezliği daha az düşündürür?",
    "options": [
      "Trombositoz",
      "Eozinofili (Mutlak eozinofil sayısı >1500/mm3)",
      "Trombositopeni",
      "Nötrofili (Enfeksiyonsuz dönemde lökositoz ile birlikte)",
      "Hipergamaglobulinemi"
    ],
    "correctAnswer": "Trombositoz"
  },
  {
    "qNumber": "42",
    "question": "Aşağıdakilerden hangisi transvers miyelit klinik tiplerinden veya eşlik edebilen durumlardan değildir?",
    "options": [
      "Anterior spinal arter trombozu",
      "İdiopatik tip",
      "Paraenfeksiyöz",
      "Multipl skleroz",
      "Sistemik lupus eritematozus"
    ],
    "correctAnswer": "Anterior spinal arter trombozu"
  },
  {
    "qNumber": "43",
    "question": "Neonatal sepsisin laboratuvar bulgularına ait aşağıda verilen ifadelerden hangisi yanlıştır?",
    "options": [
      "Sepsis tanısı için altın standart, prokalsitonin değerinin normal referans değerinin üstünde ölçülmesidir.",
      "Pozitif kan kültürü tanı koydururken negatif kan kültürü neonatal sepsisi tanı dışı bırakmaz.",
      "Kan kültüründeki üremelerin büyük çoğu kültür alındıktan sonraki ilk 48 saat içinde olur.",
      "Sepsis tanısı klinik ve laboratuvar bulgularının birlikte değerlendirilmesi ile konur.",
      "Kanıtlanmış sepsis vakalarında beyaz küre sayısı normal aralıkta olabilir."
    ],
    "correctAnswer": "Sepsis tanısı için altın standart, prokalsitonin değerinin normal referans değerinin üstünde ölçülmesidir."
  },
  {
    "qNumber": "44",
    "question": "Aşağıdakilerden hangisi, serebral ven ve dural sinüs trombozu riskini artıran faktörlerden değildir?",
    "options": [
      "Kanama diatezi",
      "Mastoidit",
      "Kafa travması",
      "Behçet hastalığı",
      "Protein C eksikliği"
    ],
    "correctAnswer": "Kanama diatezi"
  },
  {
    "qNumber": "45",
    "question": "Uygun zaman ve şekilde alınmış olan bir topuk kanı taraması için aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Topuk kanı taramasında fenilalanin düzeyi ≤2 mg/dl çıkmış ise tekrar numune gönderilmelidir.",
      "TSH düzeyi >20 mIU/L çıkmış ise ildeki uygun laboratuvarda serum TSH ve T4 bakılmalıdır.",
      "TSH düzeyi 5,5-20 mlU/L çıkmış ise tekrar numune gönderilmelidir.",
      "Biotinidaz enzim düzeyi < 65 MRU ise tekrar numune gönderilmelidir.",
      "Kistik fibroz için ülkemizde immun reaktif tripsinojen bakılmaktadır."
    ],
    "correctAnswer": "Topuk kanı taramasında fenilalanin düzeyi ≤2 mg/dl çıkmış ise tekrar numune gönderilmelidir."
  },
  {
    "qNumber": "46",
    "question": "Yirmi dokuz haftalık ve 1450 gram olarak doğan bebek postnatal ilk 4 gününde mekanik ventilatörde takip ediliyor. Sonrasında 3 gün non-invaziv solunum destek tedavisi alan bebek, yenidoğan ünitesindeki yatışı sırasında bir kez sepsise giriyor. Postmenstrüel 36. haftasında genel durumu iyi olan ve ağızdan tam beslenmeye geçmiş olan bebeğin tam kan sayımı ile akut faz reaktanları normal sınırlar içinde bulunuyor. Bebeğin oksijen satürasyonunu nabız oksimetre ile %90-95 arasında tutmak için %25 oksijen verilmesine gerek duyuluyor. Hafif interkostal çekilmeleri olan hastanın akciğer ve kalp sesleri normal bulunuyor. Bu bebekte en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Orta bronkopulmoner displazi",
      "Ağır bronkopulmoner displazi",
      "Hafif bronkopulmoner displazi",
      "RSV pnömonisi",
      "Hemodinamik olarak anlamlı patent duktus arteriozus"
    ],
    "correctAnswer": "Orta bronkopulmoner displazi"
  },
  {
    "qNumber": "47",
    "question": "29 haftalık postnatal 18. gününde olan bir bebekte letarji, hipotoni, apne atakları, solunum sıkıntısı, batında distansiyon, kanlı kusması gelişiyor. Vücüt ısısı 36.10C, KTA: 89 atim/dk TA: 65/34 mmHg ölçülüyor. Sağ alt kadranda kitle palpe ediliyor. Kan gazında pH 7.1 HCO3 15.6, PCO2: 64 PO2: 67, tam kan sayımında Hb: 12.3 gr/dl lökosit 3200/mm3, olarak platelet; 36.000/mm3 ölçülüyor. Bu bebekte aşağıdaki ifadelerden hangileri doğrudur?\nI. Bu hastanın klinik tablosu en az NEK evre IIB 'dir.\nII. Ayakta batın grafisinde portal sistemde gaz görünümü olabilir.\nIII. Bu hasta Evre IB NEK tablosundadır.\nIV. Bu hastanın klinik tablosu NEK IIA'dır.\nV. Bu hastanın Batın USG'sinde asit olabilir.",
    "options": [
      "I,II,V",
      "II,IV,V",
      "III,V",
      "II,III,V",
      "I,III"
    ],
    "correctAnswer": "I,II,V"
  },
  {
    "qNumber": "48",
    "question": "15 yaşında erkek hasta solunum sıkıntısı, boynunda şişlik şikayeti ile başvurdu. Fizik muayenesinde servikal pake yapmış 3x4 cm lenfadenopati, hepatosplenomegali saptandı. Laboratuvar değerlerinde, Hb 7 mg/dl Trombosit 42 000/mm3, beyaz küre 150 000/mm3 idi. bu hasta için kesin tanıya yönelik hangi tetkiki önerirsiniz?",
    "options": [
      "Kemik iliği aspirasyonu",
      "Lenf nodu biyopsisi",
      ".Batın MR",
      "Toraks BT",
      "Batın Ultrasonografi"
    ],
    "correctAnswer": "Kemik iliği aspirasyonu"
  },
  {
    "qNumber": "49",
    "question": "Otizm tanısı düşünülen bir hastada fizik muayenesinde aşağıdaki hangisinin bulunması epilepsi riskini artırır?",
    "options": [
      "hipopigmente lezyonlar",
      "cafe u lekesi",
      "spastisite",
      "makrosefali",
      "gri ve kıvırçık saçlar"
    ],
    "correctAnswer": "hipopigmente lezyonlar"
  },
  {
    "qNumber": "50",
    "question": "Aşağıdaki muayene bulgularından hangisi beyin sapı disfonksiyonunu ve fokal nörolojik bulguları göstermez?",
    "options": [
      "Tonik ense refleksi",
      "Reaktif pupiller",
      "Korneal refleks",
      "Okülosefalik refleks",
      "Gag refleksi"
    ],
    "correctAnswer": "Tonik ense refleksi"
  },
  {
    "qNumber": "51",
    "question": "Çocukluk döneminde en sık hipotonisiteye neden olan komozomal anomali bozukluğu ile seyirli hastalık hangisidir?",
    "options": [
      "Down sendromu",
      "Miller Dicker sendromu",
      "Frajil X",
      "Edward's sendromu",
      "Wolf-Hirschhorn sendromu"
    ],
    "correctAnswer": "Down sendromu"
  },
  {
    "qNumber": "52",
    "question": "7 aylık bir hasta desteksiz oturmanın gecikmesi nedeni ile size getirildi. Prematür doğum öyküsü var. Muayenesi sırasında çevreye ilgili ve aktif olduğunu gördünüz, belirgin epikantusu ve mikrosefalisi var. Sağ eli daha fazla kullanmakta olduğu dikkatinizi çekti. Derin tendon reflekslerini canlı aldınız. Evde yürüyemeyen yedi yaşında bir kardeşinin olduğunu öğrendiniz. Anne baba arasında ikinci dereceden akrabalık var. Serebral Palsi ön tanısı ile fizik tedaviye yönlendirdiniz. Altı ay sonra kontrole geldiğinde çevreye ilgisinde azalma ve destekli otururken öne düşmelerinin başladığını farkettiniz. Bu hastada aşağıdakilerden hangisi serebral palsi tanısından şüphe duymanıza ve ileri araştırmaya daha erken başlamanıza neden olması gereken bulgulardan birisi değildir ?",
    "options": [
      "Sağ elini daha fazla kullanıyor olması",
      "Dİsmorfik görünüm",
      "Benzer klinik tariflenen kardeş öyküsü",
      "Anne baba arasında akrabalık",
      "İzlemde nörogelişimsel basamaklarda gerileme"
    ],
    "correctAnswer": "Sağ elini daha fazla kullanıyor olması"
  },
  {
    "qNumber": "53",
    "question": "Konjenital malformasyonların takibine yönelik aşağıda verilen bilgilerden doğru olanı seçiniz",
    "options": [
      "Korpus kallozum agenezisi metabolik ve genetik hastalıklara sık eşlik ettiği için önemlidir",
      "Her kontrolde baş çevresinin normal persentil eğrileri arasında olması sağlıklı bir baş çevresi takibi için yeterlidir önceki ölçüm bilinmese de olur",
      "Meningoseli olan hastalar mutlaka işeme disfonksiyonu açısından değerlendirilmelidir",
      "Hidrosefali her zaman makrosefaliye eşlik eder, makrosefalinin önemli bir nedenidir",
      "Spina bifida okültası olan bir hastada tekrarlayan menenjit olabilir"
    ],
    "correctAnswer": "Korpus kallozum agenezisi metabolik ve genetik hastalıklara sık eşlik ettiği için önemlidir"
  },
  {
    "qNumber": "54",
    "question": "15 yaşında kız hasta, baş ağrısı şikayeti ile getirildi. Öyküsünde baş ağrısının bir hafta önce başladığı, giderek şiddetlendiği, son zamanlarda ağlatacak kadar şiddetli ağrıları olması nedeni ile başvurduğu öğrenildi. Fizik muayenesi normal. Aşağıda bu hastanın nörolojik muayenesinde izlenenebilecek patolojik bulgular ve bu bulguların işaret ediyor olabileceği baş ağrısı nedeni eşleştirmelerinden hangisi doğrudur?",
    "options": [
      "Anizokori- İntrakranial yer kaplayıcı lezyon",
      "Dismetri, disdiadokinezi varlığı- menenjit",
      "Optik diskte siliklik, papil ödem- Auralı migren",
      "Ataksik yürüyüş- pseudotümör serebri",
      "6. kranial sinir felci- Sinüs ven trombozu"
    ],
    "correctAnswer": "Anizokori- İntrakranial yer kaplayıcı lezyon"
  },
  {
    "qNumber": "55",
    "question": "1- Doğduğundan beri kabızlık şikayeti olan, boy ve kilo persentilleri <-2SDS olan 5 yaşındaki bir hasta polikliniğe başvurdu. Annesi çocuğunun 4-5 günde bir tuvalete çıktığını önce katı sonra sıvı yaptığını, karnının çok şiştiğini söylüyor. Fizik muayenede rektal tuşe sonrası fışkırır şekilde yumuşak gayta yaptığı görüldü. Anne baba arasında akrabalık yok. Sık enfeksiyon geçirme öyküsü yok. Kullandığı ilaç yok. Bu durumda en olası tanınız nedir?",
    "options": [
      "Hirschsprung hastalığı",
      "Kistik fibrozis",
      "Çölyak Hastalığı",
      "Hipotroidi",
      "Fonksiyonel kabızlık"
    ],
    "correctAnswer": "Hirschsprung hastalığı"
  },
  {
    "qNumber": "56",
    "question": "Akut karaciğer yetmezliği ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Beyin ödemi nedeni ile hasta hiponatremik tutulmalıdır.",
      "Hastada sıvı kısıtlaması yapılmalıdır.",
      "Hasta hipoglisemi ve hiperglisemiden korunmalıdır.",
      "Hasta hipofofatemiden korunmalıdır.",
      "Kanaması yoksa taze donmuş plazma verilmemelidir."
    ],
    "correctAnswer": "Beyin ödemi nedeni ile hasta hiponatremik tutulmalıdır."
  },
  {
    "qNumber": "57",
    "question": "Aşağıdakilerden hangisi çölyak hastalığı için yanlıştır?",
    "options": [
      "Latent çölyak hastalarına diyet başlanmalıdır.",
      "Çölyak hastalığını taramak için doku transglutaminaz IgA ve total Ig A bakılır.",
      "Hastada selektif Ig A eksikliği varsa tarama için doku transglutaminaz Ig G bakılmalıdır.",
      "Kronik kabızlık nedenlerinden biri de çölyak hastalığıdır.",
      "Down sendromu, tip 1 DM, Turner sendromu olan çocuklar çölyak hastalığı açısından taranmalıdır."
    ],
    "correctAnswer": "Latent çölyak hastalarına diyet başlanmalıdır."
  },
  {
    "qNumber": "58",
    "question": "Hem tedaviye hemde hastalığa bağlı görülen onkolojik acil aşağıdakilerden hangisidir?",
    "options": [
      "Tümör lizis sendromu",
      "Tifilit",
      "Pankreatit",
      "Ekstravazasyon",
      "Veno oklüzif hastalık"
    ],
    "correctAnswer": "Tümör lizis sendromu"
  },
  {
    "qNumber": "59",
    "question": "Daha önce şikayeti olmayan 5 yaşında kız hasta diş etinde kanama şikayeti ile başvurdu. Hastanın vücudunda yaygın peteşi ve ekimozu vardı. Tam kan sayımında Hb 12 gr/dl, ortalama eritrosit volümü 85 fl, trombosit 2000 mm³, ortalama trombosit volümü 7 fl, beyaz küre 7500/mm³ idi. Bu hasta için aşağıdakilerden hangisi söylenebilir?",
    "options": [
      "Trombositopenisi vardır",
      "Pansitopenisi vardır",
      "Döküntülü hastalık geçiriyordur.",
      "Makrotrombositopenisi vardır.",
      "Mikrositozu vardır"
    ],
    "correctAnswer": "Trombositopenisi vardır"
  },
  {
    "qNumber": "60",
    "question": "Ürtikerin temel patofizyolojisinde aşağıdaki maddelerden hangisi önemli bir rol oynar?",
    "options": [
      "Histamin",
      "Bradikinin",
      "Serotonin",
      "Dopamin",
      "Prostaglandinler"
    ],
    "correctAnswer": "Histamin"
  },
  {
    "qNumber": "61",
    "question": "Anafilaksinin tanısında aşağıdaki biyokimyasal belirteçlerden hangisi yardımcı olabilir?",
    "options": [
      "Triptaz düzeyi",
      "Prokalsitonin",
      "CRP",
      "Troponin",
      "D-dimer"
    ],
    "correctAnswer": "Triptaz düzeyi"
  },
  {
    "qNumber": "62",
    "question": "Anafilaksi tanımında hangi özellik temel olarak bulunur?",
    "options": [
      "Sistemik, hayatı tehdit eden alerjik reaksiyon",
      "Yavaş gelişen immünolojik yanıt",
      "Sistemik inflamasyonun akut olmaması",
      "Antijen-antikor komplekslerinin birikimi",
      "Hiperkoagulabilite"
    ],
    "correctAnswer": "Sistemik, hayatı tehdit eden alerjik reaksiyon"
  },
  {
    "qNumber": "63",
    "question": "Aşağıdaki belirtilerden hangisi alerjik rinite özgüdür?",
    "options": [
      "Mevsimsel olarak artış gösteren burun akıntısı ve kaşıntısı",
      "Genellikle tek taraflı burun tıkanıklığı",
      "Ateş",
      "Sarı-yeşil burun akıntısı",
      "Ciddi yüz ağrısı"
    ],
    "correctAnswer": "Mevsimsel olarak artış gösteren burun akıntısı ve kaşıntısı"
  },
  {
    "qNumber": "64",
    "question": "Atopik dermatitli bir hastada hangi mikroorganizmanın kolonizasyonu diğerlerine göre daha sık görülür?",
    "options": [
      "Staphylococcus aureus",
      "Escherichia coli",
      "Candida albicans",
      "Pseudomonas aeruginosa",
      "Herpes simplex"
    ],
    "correctAnswer": "Staphylococcus aureus"
  },
  {
    "qNumber": "66",
    "question": "Aşağıda fetüste nöral tüp defekti gelişim riskini artıran faktörler sıralanmıştır. Bunlardan hangisi yanlıştır?",
    "options": [
      "Maternal ciddi hipotermi",
      "Maternal diyabet",
      "Kardeşinde nöral tüp defekti öyküsü",
      "Maternal morbid obezite",
      "Maternal klonazepam kullanımı"
    ],
    "correctAnswer": "Maternal ciddi hipotermi"
  },
  {
    "qNumber": "66",
    "question": "12 günlük bir yenidoğan bebek öksürük, hışıltı ve gözlerinde çapaklanma ve kızarıklık şikayetleri ile size getirildi. Öyküsünden bebeğin solunum yolu veya göz bulguları olan herhangi bir kimse ile temasının olmadığını öğrendiniz. Fizik muayenesinde solunum sayısı 56/dk, Kalp atım hızı 134/dk saptanan hastanın akciğer oskültasyonunda seyrek ince ral ve hafif ronkus, göz muayenesinde ise blefarokonjonktivit, akciğer grafisinde ise pnömonik infiltrasyon saptadınız. Sizce hastadaki bu tabloya neden olabilecek en muhtemel mikroorganizma hangisidir ve ampirik olarak hangi ilacı kullanırsınız?",
    "options": [
      "Klamidya trahomatis + Klaritromisin",
      "Listeria monositogenes + Ampisilin",
      "Streptokokus agalactia + Ampisilin",
      "Parainfluenza + Oseltamivir",
      "Neisseria gonore + Sefotaksim"
    ],
    "correctAnswer": "Klamidya trahomatis + Klaritromisin"
  },
  {
    "qNumber": "67",
    "question": "36 haftalık bir bebeğin doğum odası canlandırmasında görevli hekimsiniz. Doğum anında spontan solunumu olmayan ve hipotonik olan bebeğe başlangıç basamaklarını uyguladıktan sonra yaptığınız değerlendirmede apneik soluduğunu gözlemleyip 30 sn süre ile etkin Pozitif Basınçlı Ventilasyon (PBV) uyguladınız. Daha sonra yaptığınız değerlendirmede bebeğin solunumunun döndüğünü ancak takipneik ve iniltili olduğunu, kalp atım hızının 80/dk ve oksijen saturasyonunun hedeflenen değerde olduğunu gözlemlediniz. Bu şamada ilk olarak yapmanız gereken işlem veya işlemler nelerdir? (CPAP: Sürekli pozitif hava basıncı, GK: Göğüs kompresyonu)",
    "options": [
      "30 sn süre ile PBV uygularım",
      "30 sn süre ile CPAP uygularım",
      "60 sn süre ile GK+PBV uygularım",
      "60 sn süre ile GK+PBV+ Adrenalin uygularım",
      "60 sn süre ile CPAP uygularım"
    ],
    "correctAnswer": "30 sn süre ile PBV uygularım"
  },
  {
    "qNumber": "68",
    "question": "10 günlük yenidoğan sarılık, emmeme ve harketlerinde azalma şikayeti ile getirildi. T/D bilirubini 21,3/0.96 mg/dl anne A Rh (-), Bebek 0 Rh(+), retikülosit %1, D. Coombs (neg), CRP:198 mg/L prokalsitonin 9.8 mcg/L olarak ölçülüyor. Hastanın kan kültüründe E. Coli üremesi bildiriliyor. Bu durumda, bu hastanın sarılığının nedenine yönelik yapılması gereken öncelikli araştırma aşağıdakilerden hangisi olmalıdır?",
    "options": [
      "Hastanın idrarında indirgen madde bakarım.",
      "Hastanın kan kültürü pozitif olduğu için sarılık sepsise bağlıdır. Ek tetkike gerek yoktur.",
      "Sarılık Rh uyuşmalığına bağlıdır. Ek tetkike gerek yoktur.",
      "Kapalı ortam kanaması için USG isterim.",
      "Sebebi izah edilemeyen sarılk grubunda olduğu için TSH, sT4 isterim."
    ],
    "correctAnswer": "Hastanın idrarında indirgen madde bakarım."
  },
  {
    "qNumber": "69",
    "question": "Doğum travmaları ile ilgili ifadelerden doğru olanlar hangi seçenekte yer almıştır?\nI Subkutan yağ nekrozu sıklıkla batın ve göğüste görülür.\nII Klavikula kırığında kırık uçları genelikle birbirinden ayrılmıştır.\nIII Tortikolis doğum travması dışında intrauterinde meydana gelebilir\nIV Frenik sinir travmasında siyanoz atakları olabilir.\nV. Klumpke paralizisinde yakalama refleksi yoktur.\nVI. Erb duchenne paralisinde Horner sendromu görülebilir,",
    "options": [
      "III,IV,V",
      "I,III, IV,VI",
      "II,IV,V,VI",
      "I,III, VI",
      "II,III,V"
    ],
    "correctAnswer": "III,IV,V"
  },
  {
    "qNumber": "70",
    "question": "Aşağıda verilen ve Perinatal hipoksi tanısında kullanılan parametrelerden hangisi olmazsa olmaz bulgudur?",
    "options": [
      "Hipotoni ve konvülsiyon gibi nörolojik disfonksiyon varlığı",
      "Kordon kan gazlarında pH değerinin 7.0'dan daha düşük olması",
      "10. dakika ve sonrasında Apgar skorunun <5 olması",
      "Böbrek, solunum, kalp ve gastrointestinal sistem vb çoklu organ yetmezliği",
      "Kordon kan gazlarında BE değerinin -16'dan daha yüksek olması"
    ],
    "correctAnswer": "Hipotoni ve konvülsiyon gibi nörolojik disfonksiyon varlığı"
  },
  {
    "qNumber": "71",
    "question": "Astımda uzun dönem kontrol tedavisinde ilk tercih edilen ilaç grubu aşağıdakilerden hangisidir?",
    "options": [
      "Inhale kortikosteroidler",
      "Kısa etkili beta-2 agonistler",
      "Antihistaminikler",
      "Uzun etkili beta-2 agonistler",
      "Lökotrien reseptör antagonistleri"
    ],
    "correctAnswer": "Inhale kortikosteroidler"
  },
  {
    "qNumber": "72",
    "question": "2 gündür günde 8-10 kez bol sulu, mukussuz, kan içermeyen ishal yakınmasıyla gelen 4 yaşında hastanın kusma yakınması nedeniyle beslenmesinin iyi olmadığı öğrenildi, hastanın tedavisiyle ilgili hangisi doğrudur?",
    "options": [
      "Hastanın belirgin taşikardisi, idrar çıkımında azalma ve hipotansiyonu varsa, 20 ml/kg Serum Fizyolojik iv hızlı verilmelidir",
      "Hastanın idrar çıkışının 1.5 ml/kg/ saat olması oligüri kabul edilir",
      "Hastanın gaita tetkiklerinin mutlaka yapılması gerekir",
      "Hafif ya da orta dehidratasyonu varsa öncelikli tedavi parenteral sıvı tedavisi olmalıdır",
      "Kusma yakınması olan hastaya antiemetik (ondansetron) kesinlikle verilmemelidir"
    ],
    "correctAnswer": "Hastanın belirgin taşikardisi, idrar çıkımında azalma ve hipotansiyonu varsa, 20 ml/kg Serum Fizyolojik iv hızlı verilmelidir"
  },
  {
    "qNumber": "73",
    "question": "Bilinç bozukluğu ile ilgili aşağıdaki tanımlardan hangisi yanlıştır?",
    "options": [
      "Konfüzyon, hastanın farkında olduğu halde ağrılı uyaranla dahi uyandırılamadığı bilinç bozukluğudur",
      "Stupor, hastanın ancak kuvvetli ve sürekli uyarı ile kısa süreli cevaplılığının sağlandığı derin uykuda bilinç seviyesidir",
      "İlaçlar ve metabolik hastalıklar, hem korteks hem de ARAS fonksiyonlarını baskılayarak komaya neden olabilirler",
      "Beyin ölümünde solunum yoktur, hem korteks hem de beyin sapı fonksiyonları geri dönüşümsüz olarak kaybolmuştur",
      "Vejetatif durum (bitkisel hayat), çevresel farkındalığın olmamasına rağmen, hipotalamik ve beyinsapı fonksiyonlarının - bakımın desteklendiği şartlarda- uzun hayat sürmeye imkan tanıdığı bir bilinç bozukluğudur"
    ],
    "correctAnswer": "Konfüzyon, hastanın farkında olduğu halde ağrılı uyaranla dahi uyandırılamadığı bilinç bozukluğudur"
  },
  {
    "qNumber": "74",
    "question": "2 yaşında, 14 kg ağırlığında bir çocuğun operasyon için oral alımı kesilmiş olup parenteral sıvı tedavisi planlanmıştır. Dehidratasyon bulgusu olmayan, vital bulguları normal olan, idrar çıkımı normal olan çocuk hastaya verilmesi gereken en uygun sıvı tedavisi hangisidir?",
    "options": [
      "280 ml % 0.9 NaCI (Serum Fizyolojik) iv 30 dakika infüzyon",
      "120 ml % 0.9 NaCl iv 30 dakika infüzyon",
      "1200 ml % 5 Dekstroz iv 24 saat infüzyon",
      "1200 ml % 5 Dekstrozlu Serum fizyolojik + 24 ml KCI iv 24 saat infüzyon",
      "1200 ml serum fizyolojik + 60 ml KCI iv 24 saat infüzyon"
    ],
    "correctAnswer": "280 ml % 0.9 NaCI (Serum Fizyolojik) iv 30 dakika infüzyon"
  },
  {
    "qNumber": "75",
    "question": "Anne sütü ile ilgili verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Anne sütü bileşimi, ilk 6 ayda bebeğin tüm gereksinimlerini karşılayacak niteliktedir, demir ve D vitamini profilaksisi 6. aydan sonra başlanmalıdır",
      "Anne sütü, inek sütü ya da inek sütünden yapılan formül sütlerden çok daha kolay sindirilir ve bu nedenle mide daha kısa sürede boşalır",
      "Anne sütü içeriği, annenin beslenmesinden bağımsız olarak bebeğin gereksinimlerine göre düzenlenir",
      "Erken doğan bebeklerin annelerinin sütleri preterm bebekler için uygundur",
      "Kolostrum protein içeriğinde bebeği hastalıklara karşı koruyucu antikorlar özellikle IgA ve barsak epitelinin direncini arttırıcı maddeler bulunur"
    ],
    "correctAnswer": "Anne sütü bileşimi, ilk 6 ayda bebeğin tüm gereksinimlerini karşılayacak niteliktedir, demir ve D vitamini profilaksisi 6. aydan sonra başlanmalıdır"
  },
  {
    "qNumber": "76",
    "question": "Aşağıda ifade edilen çocukluk çağı nonepileptik olaylardan hangisi yanlıştır?",
    "options": [
      "Non-epileptik olaylarda, tanımlanan olay sırasında EEG anormaldir",
      "Hipereksplexsia-startle hastalığı, uykuda düzelir, uyandığında artar",
      "Çocukluk çağında haz fenomeni, çocukluk çağında sık görülen bir durumdur, ancak tedavi gerekmez",
      "Katılma nöbetlerinde, ailede senkop ve ölüm öyküsü varsa uzun QT düşünülmelidir",
      "Aynı çocukta hem non-epileptik nöbetler, hemde epileptik nöbetler aynı anda bulunabilir, dikkatli olunmalıdır"
    ],
    "correctAnswer": "Non-epileptik olaylarda, tanımlanan olay sırasında EEG anormaldir"
  },
  {
    "qNumber": "77",
    "question": "Çocukluk çağı febril konvulzyon ile ilişkili aşağıdaki cümlelerden hangisi yanlıştır?",
    "options": [
      "Febril konvulzyonda en etkili tedavilerden biri topiramattır. İntermittan tedavide de aktif olarak kulanılabilir",
      "Yaş aralığı, bazı kaynaklarda değişkenlik göstersede, 6 ay 5 yaş arasındadır",
      "Nöbet süresinin 15 dakikadan kısa sürmesi, jeneralize nöbet, 24 saatte tek nöbet, basit febril konvulzyon olarak adlandırılır",
      "Febril konvulzyon geçiren bir çocukta, ailede epilepsi olması, nöromotor gelişim geriliği epilepsi riskini artırır",
      "Bir yaş altında, febril nöbet geçiren çocuklarda menenjit olasılığı açısından daha dikkatli olunmalıdır"
    ],
    "correctAnswer": "Febril konvulzyonda en etkili tedavilerden biri topiramattır. İntermittan tedavide de aktif olarak kulanılabilir"
  },
  {
    "qNumber": "78",
    "question": "Çocukluk çağı epilepsileri ile ilişkili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Nöbet öncesi aura, jeneralize epilepsilerde görülen bir durumdur",
      "Apsans epilepside EEG de 3 Hz' lik dikken yavaş dalga deşarjı görülür",
      "Rolandik epilepside genellikle nöromotor gelişim normaldir",
      "GABA yüksekliği veya glutamat düşüklüğü durumlar, nöbeti önleyici rol oynar",
      "Gestaut tipi epilepsisilerde, bazen klinik migren ile karışabilir"
    ],
    "correctAnswer": "Nöbet öncesi aura, jeneralize epilepsilerde görülen bir durumdur"
  },
  {
    "qNumber": "79",
    "question": "Çocukluk dönemi aşıları için aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Konjuge pnömokok aşısı 2,4,6. aylarda uygulanır",
      "Suçiçeği (varisella) aşısı 12. ayda tek doz yapılır.",
      "Ölü (inaktif) poliovirüs aşısı (İPA); 2,4,6. ay ve 18.ay da yapılır. Canlı poliovirüs aşısı (OPA), oral yolla IPV'nın 2 dozu tamamlandıktan sonra 6. ve 18. aylarda 2 doz olarak verilir.",
      "Hepatit A aşısında uygulama zamanı: 1. doz, 18. ayın sonunda 2. doz, 24. ayın sonunda yapılır.",
      "Rota Virus aşısı, 1. doz için en erken yaş 6 hafta olarak uygulanabilir ve en geç de 14 hafta+6 gün de uygulanabilir. Serisinin son dozu en geç yaş 8 aylıkken yapılabilir."
    ],
    "correctAnswer": "Konjuge pnömokok aşısı 2,4,6. aylarda uygulanır"
  },
  {
    "qNumber": "80",
    "question": "Hiperamonyeminin ayırıcı tanısında aşağıdaki hastalıklardan hangisi yoktur?",
    "options": [
      "Herediter fruktoz intoleransı",
      "Üre döngüsü enziminin eksiklikleri",
      "Reye sendromu",
      "Organik asidemiler",
      "Lizinürik protein intoleransı"
    ],
    "correctAnswer": "Herediter fruktoz intoleransı"
  },
  {
    "qNumber": "81",
    "question": "Galaktozemi tanısında aşağıdaki incelemelerden gerekli olanı işaretleyiniz.",
    "options": [
      "İdrarda redüktan madde",
      "Hemoliz kriterlerinin aranması",
      "Lens dislokasyonu açısında göz muayenesi",
      "İdrarda glukoz",
      "Kan gazı"
    ],
    "correctAnswer": "İdrarda redüktan madde"
  },
  {
    "qNumber": "82",
    "question": "Aşağıdakilerden hangisi Tirozinemi tip 1 kliniğine uymaz?",
    "options": [
      "Katarakt",
      "Büyüme gelişme geriliğ",
      "Rikets",
      "Hepatosellüler karsinom",
      "Porfiriye benzer ataklar"
    ],
    "correctAnswer": "Katarakt"
  },
  {
    "qNumber": "83",
    "question": "8 yaş erkek hasta, acil servise ateş, halsizlik ve boyunda şişlik şikayetleri ile geliyor. Muayenesinde her iki servikal bölgede yaklaşık 2x3 cm LAP olan hastanın traubesi kapalı ve karaciğer ve dalak 2-3 cm ele geliyor. Labaratuvarında Hb: 11 gr/dl WBC:3400/MM3, trombosit: 100.000/mm3. Hasta ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Hastada aplastik anemi düşünür, kemik iliği incelemesi yaparım",
      "Hastada mutlaka periferik yayma bakarım",
      "Hasta malinite olabilir, periferik yayma yapar, gerekirse kemik iliği aspirasyon incelemesi yaparım",
      "Hasta EBV enfeksiyonu geçiriyor olabilir",
      "Hasta EBV geçiriyorsa pariferik yaymada Downey hücreleri görülebilir."
    ],
    "correctAnswer": "Hastada aplastik anemi düşünür, kemik iliği incelemesi yaparım"
  },
  {
    "qNumber": "84",
    "question": "6 yaşında erkek hasta, 1 yıldır dış merkezde demir eksikliği anemisi nedeni ile tedavi almakta. Halsizlik, yorgunluk şikayetleri arttığı için başvurduğu dış merkezden sevk edilmiş. Fizik muayenesinde genel durumu iyi, mikrosefalisi ve mikroftalmisi mevcut. Lenfadenopati ve organomegalisi yok. Ekstremitelerde ve göğüs ön yüzde yer yer 2x1 cm ebatlarında cafe-au-lait lekeleri mevcut. Labaratuvarında Hb: 7.1 gr/dl, MCV:113 fL, kırmızı küre sayısı 2.9x106/mcgL, trombositler 116.000/mm3 beyaz küre 3700/mm3, demir 54 ug/dL demir bağlama kapasitesi 197 ug/dl, ferritin 48 mcg/L. Bu hasta için aşağıdakilerden hangisi en uygundur?",
    "options": [
      "Hastada Fanconi Aplastik Anemisi olabileceğini düşünür, DEP testi gönderirim",
      "Hastanın demir tedavisini yeniden düzenler, 1 ay sonra kontrole çağırırım",
      "Hastada B 12 eksikliği olduğunu düşünür, B 12 tedavisi başlar, 1 ay sonra kontrole çağırırım",
      "Demir tedavisini keser, dengeli beslenme önerilerinde bulunurum",
      "Hastanın talasemi taşıyıcısı olabileceğini düşünür, Hb elektroforezi gönderirim"
    ],
    "correctAnswer": "Hastada Fanconi Aplastik Anemisi olabileceğini düşünür, DEP testi gönderirim"
  },
  {
    "qNumber": "85",
    "question": "Aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "LDH yükselmesi malinitelerde iyi prognozu gösterir",
      "NSE nöroblastomlu hastalarda takip amaçlı kullanılabilir.",
      "Nöroblastomda kemik iliği tutulumu görülebilir.",
      "Çocukluk çağının en sık görülen primer renal tümörü Wilms tümörüdür.",
      "Çocukluk çağının en sık görülen solid tümörü beyin tümörleridir."
    ],
    "correctAnswer": "LDH yükselmesi malinitelerde iyi prognozu gösterir"
  },
  {
    "qNumber": "86",
    "question": "Aşağıdakilerden hangisi demir eksikliği anemisi için yanlıştır?",
    "options": [
      "Hem biyosentezinde azalma yoktur",
      "Demir tedavisinin 7. gününde retikülositoz görülür",
      "Vakaların %10 unda splenomegali vardır",
      "Biyoyararlanımı en düşük olan demir formu ferrik demirdir",
      "Hastalığın 2. evresinde hemoglobin seviyesi normaldir"
    ],
    "correctAnswer": "Hem biyosentezinde azalma yoktur"
  },
  {
    "qNumber": "87",
    "question": "aşağıdakilerden hangisi vit-B12 eksikliği için yanlıştır",
    "options": [
      "Vit-B12 nin %80'ni sitoplazmada transkobalamin -II tarafından taşınır",
      "Vit-B12 nin hücre sitoplazmasındaki aktif formu metil kobalamindir",
      "Aç karnına verilen oral siyanokobalaminin %1-5'i mideden pasif difüzyonla emilir",
      "Hipotoni ile gelen süt çocuklarında vit-B12 eksikliği araştırılmalıdır",
      "Yenidoğan ağır vitamin B12 eksikliğinde kan gazlarına bakılmalıdır"
    ],
    "correctAnswer": "Vit-B12 nin %80'ni sitoplazmada transkobalamin -II tarafından taşınır"
  },
  {
    "qNumber": "88",
    "question": "15 yaşında kız hasta 1 aydır halsizlik ve solukluk şikayetleri ile müracaat ediyor. Hastanın sorgulanmasında adet düzenlerinde bozukluk olmadığı, beslenmesinin düzenli olduğu ve haftada 4-5 gün et tükettiği, ailevi bir hastalığının olmadığı öğreniliyor. Hastanın fizik muayenesi solukluk dışında normal tespit ediliyor. Hb:7 g/dl, MCV:65 fl, RDW:%19, trombosit: 450.000/mm3, lökosit: 7.500/mm3 tespit ediliyor. Bu Mevcut bulgular ile hastada aşağıdaki tetkiklerden hangisi kesin tanıyıkoydurur.",
    "options": [
      "mide endoskopisi",
      "gaitada parazit ve gizli kan",
      "serum ferritin seviyesi",
      "Batın ultrasonografisi",
      "PT ve aPTT"
    ],
    "correctAnswer": "mide endoskopisi"
  },
  {
    "qNumber": "89",
    "question": "Karın ağrısı şikâyeti ile acile gelen 14 yaşındaki kız hastanın öyküsünde; yaklaşık 6 saat önce ani başlayan ve sürekli devam eden şiddetli bir karın ağrısının olduğunu, ağrının özellikle göbek altında ve ağırlıklı olarak sağ tarafta hissettiğini ve ağrının şiddetinde aralıklı artma-azalma görüldüğünü tarif ediyor. Ağrının başlamasından 1 saat sonra bulantı ve 2 kez de safrasısız kusması olmuştur. Başka bir şikâyeti olmamış. Hastanın vital bulguları: Ateş: 37,6 C, Nabız: 80/ dk, Tansiyon: 100/60 mmHg. Hastanın Fizik Muayene Bulguları: Karın sağ alt kadranda hassasiyet ve defans mevcuttur. Hastanın Laboratuvar Sonuçları: Hemogram: WBC: 11.200, HGB: 13.7, PLT: 320, Na: 137, K:4.1, BUN:20, Cr:0.6, Tam idrar tahlili: 1-2 Eritrosit, Lökosit yok. Öncelikli tanınız nedir?",
    "options": [
      "Adneksiyel Torsiyon",
      "Akut Apandisit",
      "İdrar Yolu Enfeksiyonu",
      "Spesifik olmayan karın ağrısı",
      "Üriner Taş Hastalığı"
    ],
    "correctAnswer": "Adneksiyel Torsiyon"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdakilerden hangisi çocuklarda görülen akut apandisit ile ilgili doğru değildir?",
    "options": [
      "Kesin tanısı ultrasonografi ile konulur.",
      "Akut karın nedeni ile hastaneye hastaların çocukların 1/3'ini oluşturur.",
      "Erkek çocuklarda daha sık görülür ve <6 yaş genetik yatkınlık vardır.",
      "Etiyolojisinde lenfoid hiperplazi, fekoloid, yutulmuş yabancı cisim ya da parazitlerin yol açtığı lümende obstrüksiyon vardır.",
      "Kliniğinde göbek çevresinde başlayıp, sağ alt kadrana ilerleyen ağrı, iştahsızlık, bulantı ve kusma olabilir."
    ],
    "correctAnswer": "Kesin tanısı ultrasonografi ile konulur."
  },
  {
    "qNumber": "91",
    "question": "Çocuklarda cerrahi soruna yönelik öykü alabilme ve muayene ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Karın ağrısı şikayeti ile başvuran çocuk hastanın inguinal bölge, genital bölge ya da anal bölgesinin muayene edilmesine gerek yoktur.",
      "Çocuk hasta mümkün olduğunca çıplak muayene edilmelidir.",
      "Karın muayenesi yapılırken inspeksiyondan sonra palpasyon yapılmadan önce mutlaka barsak sesleri dinlenmelidir.",
      "Yabancı cicim aspirasyonu şüphesi ile başvuran çocuk hastanın akciğer sesleri bilateral olarak dinlenmelidir.",
      "Cerrahi hastadan alınan öykü ayrıntılı alınmalı ve geçirdiği ameliyat, kaza veya mevcut hastalıklar sorgulanmalıdır."
    ],
    "correctAnswer": "Karın ağrısı şikayeti ile başvuran çocuk hastanın inguinal bölge, genital bölge ya da anal bölgesinin muayene edilmesine gerek yoktur."
  },
  {
    "qNumber": "92",
    "question": "Aşağıdakilerden hangisi infantil döneminde görülen alt gastrointestinal kanama nedeni değildir?",
    "options": [
      "Nekrotizan enterokolit",
      "İnvajinasyon",
      "Anal fissür",
      "Polipler",
      "Enfeksiyöz rektal kanama"
    ],
    "correctAnswer": "Nekrotizan enterokolit"
  },
  {
    "qNumber": "93",
    "question": "Antenatal hidronefroz nedeni ile polikliniğe başvuran 5 günlük kız bebeğin fizik muayene ve laboratuvar tetkiklerinde patoloji saptanmamış olup yapılan USG'de sağ hidroüreteronefroz saptanmıştır. Hastanın bundan sonraki izleminde ilk yapılması gereken nedir?",
    "options": [
      "1 hafta sonra USG tekrarı, 3 haftalıkken VCU istenir. Profilaksi başlanmaz.",
      "Takibe gerek yoktur. İdrar yolu enfeksiyon geçirirse başvurması söylenir.",
      "1 hafta sonra USG tekrarı, 3 haftalıkken VCU istenir. Profilaktik antibiyoterapi başlanır.",
      "MAG3 sintigrafi istenir.",
      "DMSA sintigrafi istenir."
    ],
    "correctAnswer": "1 hafta sonra USG tekrarı, 3 haftalıkken VCU istenir. Profilaksi başlanmaz."
  },
  {
    "qNumber": "94",
    "question": "Anne 6 yaşındaki çocuğunun testislerinin skrotumda olmadığını söylüyor. Muayenede testislerin kasık bölgesinde olduğu, ancak sıvazlanarak kolaylıkla ve ağrısız olarak skrotuma indiği görülüyor. Her iki testisin boyutları da normal olduğuna göre olası tanı hangisidir?",
    "options": [
      "Retraktil testis",
      "Konjenital inmemiş testis",
      "Ascending (Çıkan) testis",
      "Atrofik testis",
      "Vanishing testis"
    ],
    "correctAnswer": "Retraktil testis"
  },
  {
    "qNumber": "95",
    "question": "Hangi şıkta ki patoloji doğumsal barsak tıkanıklığı nedeni değildir?",
    "options": [
      "İnvajinasyon",
      "İntestinal Malrotasyon",
      "Anüler Pankreas",
      "Duedenal Atrezı",
      "Hirschsprung Hastalığı"
    ],
    "correctAnswer": "İnvajinasyon"
  },
  {
    "qNumber": "96",
    "question": "Aspirasyonun en acil durumu hangisidir, tedavisi nasıl yapılmalıdır?",
    "options": [
      "Üst hava yolu tıkanıklığı, hemlik manvrası",
      "Trakeal yabancı cisim, hemlik manvrası",
      "Bronşial yabancı cisim, bronkoskopi",
      "Karinal yabancı cisim, bronkoskopi",
      "Hiçbirisi"
    ],
    "correctAnswer": "Üst hava yolu tıkanıklığı, hemlik manvrası"
  },
  {
    "qNumber": "97",
    "question": "Aşağıdakilerden hangisi pediatrik akciğer grafisi için yanlıştır?",
    "options": [
      "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir.",
      "Yenidoğanda kardiyotorasik oranın üst sınırı %65'tir.",
      "Hiler vasküler konturlar erişkindeki gibi belirgin değildir.",
      "Anterior bileşke çizgisi izlenmez.",
      "Timus gölgesi nedeni ile aorta ve ana pulmoner arteri seçmek zordur."
    ],
    "correctAnswer": "5 yaşına kadar trakeanın sola doğru deviasyon göstermesi normaldir."
  },
  {
    "qNumber": "98",
    "question": "Direkt grafide görülen kırık hangisidir?",
    "options": [
      "Yaş ağaç kırığı",
      "Torus kırığı",
      "Spiral kırık",
      "İmpakte kırık",
      "Parçalı kırık"
    ],
    "correctAnswer": "Yaş ağaç kırığı"
  },
  {
    "qNumber": "99",
    "question": "16 yaş erkek hasta acil servise iki saat önce başlayan boynunda kasılma, ellerde titreme sebebiyle acile başvuran hasta tarafımıza danışılıyor. Hastanın alınan öyküsünde Otizm Spektrum Bozukluğu sebebiyle çocuk ve ergen psikiyatrisi takibi olduğu, sinirlilik, kendine etrafa zarar verme davranışlar gibi şikayetlerinden dolayı yakın zamanda bir ilaç tedavisi başlandığı öğrenilmiştir. Hastanın güncel tedavisinin risperidon (antipsikotik) 2 mg/giin olduğu yaklaşık 6 saat önce etrafa zarar verici davranışlarının olması sebebiyle acil servis başvurularında hastaya IM olarak norodol (haloperidol) (antipsikotik) 5mg/ml tedavisi uygulandığı bilgisi edinilmiştir. Hastanın bilinen ek bir hastalığı bulunmamaktadır. Hastanın fizik muayenesinde hastanın boyun kasında katılık olduğu olduğu tespit edilmiştir. Hastanın vital değerleri KB:120/80mmHg, Ateş: 36.6°C, Nabız: 80 atim/dk ve solunum sayısı 13/dk olarak tespit edilmiştir. Bu hastada mevcut durumda düşünülmesi gereken en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Ekstrapiramidal sistem yan etkisi",
      "Nöroleptik malign sendrom",
      "Antikolinerjik Sendrom",
      "Serotenerjik Sendrom",
      "Katatoni"
    ],
    "correctAnswer": "Ekstrapiramidal sistem yan etkisi"
  },
  {
    "qNumber": "100",
    "question": "Üç haftadır süren yüksek ateş ve göz kapaklarında şişlik yakınması ile başvuran hastanın plevra ve perikardında sıvı olduğu belirlendi. Özgeçmişinde bu durumun dört kez yinelediği öğrenildi. Bu bulgulara göre hastanın tanısı aşağıdakilerden hangisine uymaktadır?",
    "options": [
      "Tümör nekroz faktörü reseptörü ile ilişkili periyodik sendrom (TRAPS)",
      "Ailesel Akdeniz Ateşi (AAA)",
      "Mevalonat kinaz eksikliği (MKE)",
      "Sistemik başlangıçlı jüvenil idyopatik artrit (sJİA)",
      "Behçet Hastalığı"
    ],
    "correctAnswer": "Tümör nekroz faktörü reseptörü ile ilişkili periyodik sendrom (TRAPS)"
  }
];


// --- Test Mantığı ---
// (Bir öncekiyle aynı, değişiklik yok)

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Seçenekleri karıştır
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Karıştırılmış seçenekler için buton oluştur
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
