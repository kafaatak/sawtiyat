// بيانات الحلقات — كل رابط متحقَّق منه (HTTP 206، audio/mpeg، الحجم مطابق للمصدر)
const APP_DATA = {
 "sections": [
  {
   "key": "seerah",
   "name": "السيرة النبوية",
   "series": "السيرة النبوية",
   "sheikh": "د. طارق السويدان",
   "sourceUrl": "https://archive.org/details/002_20260621_20260621",
   "itemTitle": "السيرة النبوية د طارق السويدان 24 ملف",
   "license": "Public Domain Mark 1.0",
   "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
   "episodes": [
    {
     "id": "sr1",
     "n": 1,
     "title": "قصة دخول الأديان السماوية إلى الجزيرة العربية",
     "url": "https://archive.org/download/002_20260621_20260621/001%D9%82%D8%B5%D8%A9%20%D8%AF%D8%AE%D9%88%D9%84%20%D8%A7%D9%84%D8%A3%D8%AF%D9%8A%D8%A7%D9%86%20%D8%A7%D9%84%D8%B3%D9%85%D8%A7%D9%88%D9%8A%D8%A9%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%AC%D8%B2%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9.mp3",
     "size": 52417159,
     "dur": 4364.43
    },
    {
     "id": "sr2",
     "n": 2,
     "title": "قصص وأحداث عظيمة مهّدت لولادة النبي ﷺ",
     "url": "https://archive.org/download/002_20260621_20260621/002%D9%82%D8%B5%D8%B5%20%D9%88%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%B9%D8%B8%D9%8A%D9%85%D8%A9%20%D9%85%D9%87%D9%91%D8%AF%D8%AA%20%D9%84%D9%88%D9%84%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84.mp3",
     "size": 53367048,
     "dur": 4443.51
    },
    {
     "id": "sr3",
     "n": 3,
     "title": "ولادة خير البرية محمد ﷺ",
     "url": "https://archive.org/download/002_20260621_20260621/003%D9%88%D9%84%D8%A7%D8%AF%D8%A9%20%D8%AE%D9%8A%D8%B1%20%D8%A7%D9%84%D8%A8%D8%B1%D9%8A%D8%A9%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%D9%88%D9%82%EF%BF%BD.mp3",
     "size": 52754604,
     "dur": 4392.7
    },
    {
     "id": "sr4",
     "n": 4,
     "title": "وحي أضاء ظلمات العالم",
     "url": "https://archive.org/download/002_20260621_20260621/004%D9%88%D8%AD%D9%8A%20%D8%A3%D8%B6%D8%A7%D8%A1%20%D8%B8%D9%84%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%85%20_%20%D8%AF.%20%D8%B7%D8%A7%D8%B1%D9%82%20%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%AF%D8%A7%D9%86%28144P%29.mp3",
     "size": 54620625,
     "dur": 4548.23
    },
    {
     "id": "sr5",
     "n": 5,
     "title": "إسلام كبار الصحابة وثبات النبي ﷺ",
     "url": "https://archive.org/download/002_20260621_20260621/005%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D9%83%D8%A8%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9%20%D9%88%D8%AB%D8%A8%D8%A7%D8%AA%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A.mp3",
     "size": 55873087,
     "dur": 4652.51
    },
    {
     "id": "sr6",
     "n": 6,
     "title": "هجرة المسلمين إلى الحبشة وقصة إسلام عمر",
     "url": "https://archive.org/download/002_20260621_20260621/006%D9%87%D8%AC%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%B3%D9%84%D9%85%D9%8A%D9%86%20%D8%A5%D9%84%D9%89%20%D8%A7%D9%84%D8%AD%D8%A8%D8%B4%D8%A9%20%D9%88%D9%82%D8%B5%D8%A9%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%85%D8%B1%20%D8%A8%D9%86%20%D8%A7.mp3",
     "size": 54941877,
     "dur": 4575.09
    },
    {
     "id": "sr7",
     "n": 7,
     "title": "قصة إسلام الجن وإسلام النجاشي ملك الحبشة",
     "url": "https://archive.org/download/002_20260621_20260621/007%D9%82%D8%B5%D8%A9%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%A7%D9%84%D8%AC%D9%86%20%D9%88%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%B4%D9%8A%20%D9%85%D9%84%D9%83%20%D8%A7%D9%84%D8%AD%D8%A8%D8%B4%D8%A9%20_%20%D8%AF.mp3",
     "size": 56152084,
     "dur": 4675.94
    },
    {
     "id": "sr8",
     "n": 8,
     "title": "الهجرة النبوية الشريفة وما صاحبها من أحداث",
     "url": "https://archive.org/download/002_20260621_20260621/008%D8%A7%D9%84%D9%87%D8%AC%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81%D8%A9%20%D9%88%D9%85%D8%A7%20%D8%B5%D8%A7%D8%AD%D8%A8%D9%87%D8%A7%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20.mp3",
     "size": 55593615,
     "dur": 4629.37
    },
    {
     "id": "sr9",
     "n": 9,
     "title": "موقف اليهود من الإسلام وقصة إسلام سلمان",
     "url": "https://archive.org/download/002_20260621_20260621/009%D9%85%D9%88%D9%82%D9%81%20%D8%A7%D9%84%D9%8A%D9%87%D9%88%D8%AF%20%D9%85%D9%86%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D9%88%D9%82%D8%B5%D8%A9%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%B3%D9%84%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D9%81.mp3",
     "size": 56380259,
     "dur": 4694.78
    },
    {
     "id": "sr10",
     "n": 10,
     "title": "قصة قافلة أبي سفيان والتجهيز لمعركة بدر",
     "url": "https://archive.org/download/002_20260621_20260621/010%D9%82%D8%B5%D8%A9%20%D9%82%D8%A7%D9%81%D9%84%D8%A9%20%D8%A3%D8%A8%D9%8A%20%D8%B3%D9%81%D9%8A%D8%A7%D9%86%20%D9%88%D8%A7%D9%84%D8%AA%D8%AC%D9%87%D9%8A%D8%B2%20%D9%84%D9%85%D8%B9%D8%B1%D9%83%D8%A9%20%D8%A8%D8%AF%D8%B1_%20%D8%AF.%20.mp3",
     "size": 52231087,
     "dur": 4349.07
    },
    {
     "id": "sr11",
     "n": 11,
     "title": "غزوة بدر الكبرى وما صاحبها من أحداث",
     "url": "https://archive.org/download/002_20260621_20260621/011%D8%BA%D8%B2%D9%88%D8%A9%20%D8%A8%D8%AF%D8%B1%20%D8%A7%D9%84%D9%83%D8%A8%D8%B1%D9%89%20%D9%88%D9%85%D8%A7%20%D8%B5%D8%A7%D8%AD%D8%A8%D9%87%D8%A7%20%D9%85%D9%86%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85%EF%BF%BD.mp3",
     "size": 52358361,
     "dur": 4359.71
    },
    {
     "id": "sr12",
     "n": 12,
     "title": "قصة إسلام عمير بن وهب وأحداث غزوة بني قينقاع",
     "url": "https://archive.org/download/002_20260621_20260621/012%D9%82%D8%B5%D8%A9%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%85%D9%8A%D8%B1%20%D8%A8%D9%86%20%D9%88%D9%87%D8%A8%20%D9%88%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D8%BA%D8%B2%D9%88%D8%A9%20%D8%A8%D9%86%D9%8A%20%D9%82%D9%8A%D9%86%D9%82%D8%A7.mp3",
     "size": 46156090,
     "dur": 3843.11
    },
    {
     "id": "sr13",
     "n": 13,
     "title": "أحداث وتفاصيل غزوة أحد والدروس المستفادة منها",
     "url": "https://archive.org/download/002_20260621_20260621/013%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D9%88%D8%AA%D9%81%D8%A7%D8%B5%D9%8A%D9%84%20%D8%BA%D8%B2%D9%88%D8%A9%20%D8%A3%D8%AD%D8%AF%20%D9%88%D8%A7%D9%84%D8%AF%D8%B1%D9%88%D8%B3%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%81%D8%A7%D8%AF%D8%A9%20%D9%85%D9%86%D9%87%D8%A7%20_%20%D8%AF.%20%D8%B7.mp3",
     "size": 53342489,
     "dur": 4442.12
    },
    {
     "id": "sr14",
     "n": 14,
     "title": "قصة غزوة حمراء الأسد وحادثة بئر معونة",
     "url": "https://archive.org/download/002_20260621_20260621/014%D9%82%D8%B5%D8%A9%20%D8%BA%D8%B2%D9%88%D8%A9%20%D8%AD%D9%85%D8%B1%D8%A7%D8%A1%20%D8%A7%D9%84%D8%A3%D8%B3%D8%AF%20%D9%88%D8%AD%D8%A7%D8%AF%D8%AB%D8%A9%20%D8%A8%D8%A6%D8%B1%20%D9%85%D8%B9%D9%88%D9%86%D8%A9%20_%20%D8%AF.%20%D8%B7%D8%A7%D8%B1%D9%82.mp3",
     "size": 53977736,
     "dur": 4494.79
    },
    {
     "id": "sr15",
     "n": 15,
     "title": "غزوة بدر الآخرة وبطولات غزوة الخندق",
     "url": "https://archive.org/download/002_20260621_20260621/015%D8%BA%D8%B2%D9%88%D8%A9%20%D8%A8%D8%AF%D8%B1%20%D8%A7%D9%84%D8%A2%D8%AE%D8%B1%D8%A9%20%D9%88%D8%A8%D8%B7%D9%88%D9%84%D8%A7%D8%AA%20%D8%BA%D8%B2%D9%88%D8%A9%20%D8%A7%D9%84%D8%AE%D9%86%D8%AF%D9%82%20_%20%D8%B7%D8%A7%D8%B1%D9%82%20%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%AF%D8%A7%D9%86.mp3",
     "size": 50025280,
     "dur": 4165.35
    },
    {
     "id": "sr16",
     "n": 16,
     "title": "تأديب قبائل المشركين بعد هزيمتهم في غزوة الأحزاب",
     "url": "https://archive.org/download/002_20260621_20260621/016%D8%AA%D8%A3%D8%AF%D9%8A%D8%A8%20%D9%82%D8%A8%D8%A7%D8%A6%D9%84%20%D8%A7%D9%84%D9%85%D8%B4%D8%B1%D9%83%D9%8A%D9%86%20%D8%A8%D8%B9%D8%AF%20%D9%87%D8%B2%D9%8A%D9%85%D8%AA%D9%87%D9%85%20%D9%81%D9%8A%20%D8%BA%D8%B2%D9%88%D8%A9%20%D8%A7%D9%84%D8%A3%D8%AD%D8%B2%D8%A7%D8%A8%20_.mp3",
     "size": 52908707,
     "dur": 4405.71
    },
    {
     "id": "sr17",
     "n": 17,
     "title": "غزوة بني المصطلق وتفاصيل حادثة الإفك",
     "url": "https://archive.org/download/002_20260621_20260621/017%D8%BA%D8%B2%D9%88%D8%A9%20%D8%A8%D9%86%D9%8A%20%D8%A7%D9%84%D9%85%D8%B5%D8%B7%D9%84%D9%82%20%D9%88%D8%AA%D9%81%D8%A7%D8%B5%D9%8A%D9%84%20%D8%AD%D8%A7%D8%AF%D8%AB%D8%A9%20%D8%A7%D9%84%D8%A5%D9%81%D9%83%20_%20%D8%AF.%20%D8%B7%D8%A7%D8%B1%D9%82%20.mp3",
     "size": 51839540,
     "dur": 4316.5
    },
    {
     "id": "sr18",
     "n": 18,
     "title": "بيعة وصلح وقوة شوكة المسلمين",
     "url": "https://archive.org/download/002_20260621_20260621/018%D8%A8%D9%8A%D8%B9%D8%A9%20%D9%88%D8%B5%D9%84%D8%AD%20%D9%88%D9%82%D9%88%D8%A9%20%D8%B4%D9%88%D9%83%D8%A9%20%D8%A7%D9%84%D9%85%D8%B3%D9%84%D9%85%D9%8A%D9%86%20_%20%D8%AF.%20%D8%B7%D8%A7%D8%B1%D9%82%20%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%AF%D8%A7%D9%86.mp3",
     "size": 47402482,
     "dur": 3946.89
    },
    {
     "id": "sr19",
     "n": 19,
     "title": "قصة غزوة خيبر وكيف استعد المسلمون لها؟",
     "url": "https://archive.org/download/002_20260621_20260621/019%D9%82%D8%B5%D8%A9%20%D8%BA%D8%B2%D9%88%D8%A9%20%D8%AE%D9%8A%D8%A8%D8%B1%20%D9%88%D9%83%D9%8A%D9%81%20%D8%A7%D8%B3%D8%AA%D8%B9%D8%AF%20%D8%A7%D9%84%D9%85%D8%B3%D9%84%D9%85%D9%88%D9%86%20%D9%84%D9%87%D8%A7%D8%9F%20_%20144P.mp3",
     "size": 55933681,
     "dur": 4657.89
    },
    {
     "id": "sr20",
     "n": 20,
     "title": "أحداث فتح خيبر وقصة إسلام صفية رضي الله عنها",
     "url": "https://archive.org/download/002_20260621_20260621/020%20%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D9%81%D8%AA%D8%AD%20%D8%AE%D9%8A%D8%A8%D8%B1%20%D9%88%D9%82%D8%B5%D8%A9%20%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%B5%D9%81%D9%8A%D8%A9%20%D8%B1%D8%B6%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%86%D9%87%D8%A7%20_%20.mp3",
     "size": 56267358,
     "dur": 4685.66
    },
    {
     "id": "sr21",
     "n": 21,
     "title": "معركة مؤتة ودعوة النبي ﷺ للملوك",
     "url": "https://archive.org/download/002_20260621_20260621/021%D9%85%D8%B9%D8%B1%D9%83%D8%A9%20%D9%85%D8%A4%D8%AA%D8%A9%20%D9%88%D8%AF%D8%B9%D9%88%D8%A9%20%D8%A7%D9%84%D9%86%D8%A8%D9%8A%20%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85%20%D9%84%D9%84%D9%85%D9%84%D9%88%D9%83%20.mp3",
     "size": 56695633,
     "dur": 4720.88
    },
    {
     "id": "sr22",
     "n": 22,
     "title": "أحداث فتح مكة المكرمة وقصة غزوة حنين",
     "url": "https://archive.org/download/002_20260621_20260621/022%D8%A3%D8%AD%D8%AF%D8%A7%D8%AB%20%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D9%85%D9%83%D8%A9%20%D8%A7%D9%84%D9%85%D9%83%D8%B1%D9%85%D8%A9%20%D9%88%D9%82%D8%B5%D8%A9%20%D8%BA%D8%B2%D9%88%D8%A9%20%D8%AD%D9%86%D9%8A%D9%86%20_%20%D8%AF.%20%D8%B7%D8%A7%D8%B1%D9%82144P.mp3",
     "size": 56315815,
     "dur": 4689.71
    },
    {
     "id": "sr23",
     "n": 23,
     "title": "إسلام أهل الطائف وتفاصيل غزوة تبوك",
     "url": "https://archive.org/download/002_20260621_20260621/023%D8%A5%D8%B3%D9%84%D8%A7%D9%85%20%D8%A3%D9%87%D9%84%20%D8%A7%D9%84%D8%B7%D8%A7%D8%A6%D9%81%20%D9%88%D8%AA%D9%81%D8%A7%D8%B5%D9%8A%D9%84%20%D8%BA%D8%B2%D9%88%D8%A9%20%D8%AA%D8%A8%D9%88%D9%83%20_%20%D8%AF.%20%D8%B7%D8%A7%D8%B1%D9%82%20.mp3",
     "size": 52248561,
     "dur": 4350.69
    },
    {
     "id": "sr24",
     "n": 24,
     "title": "عندما أظلمت المدينة بوفاة خير البشر محمد ﷺ",
     "url": "https://archive.org/download/002_20260621_20260621/024%D9%88%D8%A7%D9%84%D8%A3%D8%AE%D9%8A%D8%B1%D8%A9%D8%B9%D9%86%D8%AF%D9%85%D8%A7%20%D8%A3%D8%B8%D9%84%D9%85%D8%AA%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A8%D9%88%D9%81%D8%A7%D8%A9%20%D8%AE%D9%8A%D8%B1%20%D8%A7%D9%84%D8%A8%D8%B4%D8%B1%20%D9%85%D8%AD%D9%85%D8%AF.mp3",
     "size": 52487631,
     "dur": 4370.49
    }
   ],
   "totalSize": 1282290809
  },
  {
   "key": "anbiya",
   "name": "قصص الأنبياء",
   "series": "قصص الأنبياء",
   "sheikh": "الشيخ نبيل العوضي",
   "sourceUrl": "https://archive.org/details/02_20251028",
   "itemTitle": "قصص الأنبياء - الشيخ نبيل العوضي",
   "license": "CC0 1.0 (الملكية العامة)",
   "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
   "episodes": [
    {
     "id": "an1",
     "n": 1,
     "title": "قصة آدم عليه السلام",
     "url": "https://archive.org/download/02_20251028/01%20-%20%D9%82%D8%B5%D8%A9%20%D8%A2%D8%AF%D9%85%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 48504163,
     "dur": 3031.51
    },
    {
     "id": "an2",
     "n": 2,
     "title": "قصة ادريس ونوح عليهما السلام",
     "url": "https://archive.org/download/02_20251028/02%20-%20%D9%82%D8%B5%D8%A9%20%D8%A7%D8%AF%D8%B1%D9%8A%D8%B3%20%D9%88%D9%86%D9%88%D8%AD%20%D8%B9%D9%84%D9%8A%D9%87%D9%85%D8%A7%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 49368084,
     "dur": 3085.51
    },
    {
     "id": "an3",
     "n": 3,
     "title": "قصة هود عليه السلام",
     "url": "https://archive.org/download/02_20251028/03%20-%20%D9%82%D8%B5%D8%A9%20%D9%87%D9%88%D8%AF%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23479693,
     "dur": 1467.48
    },
    {
     "id": "an4",
     "n": 4,
     "title": "قصة صالح عليه السلام",
     "url": "https://archive.org/download/02_20251028/04%20-%20%D9%82%D8%B5%D8%A9%20%D8%B5%D8%A7%D9%84%D8%AD%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 22599053,
     "dur": 1412.44
    },
    {
     "id": "an5",
     "n": 5,
     "title": "قصة إبراهيم عليه السلام",
     "url": "https://archive.org/download/02_20251028/05%20-%20%D9%82%D8%B5%D8%A9%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 35726106,
     "dur": 4465.76
    },
    {
     "id": "an6",
     "n": 6,
     "title": "قصة لوط عليه السلام",
     "url": "https://archive.org/download/02_20251028/06%20-%20%D9%82%D8%B5%D8%A9%20%D9%84%D9%88%D8%B7%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23724199,
     "dur": 1482.76
    },
    {
     "id": "an7",
     "n": 7,
     "title": "قصة شعيب عليه السلام",
     "url": "https://archive.org/download/02_20251028/07%20-%20%D9%82%D8%B5%D8%A9%20%D8%B4%D8%B9%D9%8A%D8%A8%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 21835023,
     "dur": 1364.69
    },
    {
     "id": "an8",
     "n": 8,
     "title": "قصة يوسف عليه السلام",
     "url": "https://archive.org/download/02_20251028/08%20-%20%D9%82%D8%B5%D8%A9%20%D9%8A%D9%88%D8%B3%D9%81%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 34871170,
     "dur": 4358.9
    },
    {
     "id": "an9",
     "n": 9,
     "title": "قصة أيوب عليه السلام",
     "url": "https://archive.org/download/02_20251028/09%20-%20%D9%82%D8%B5%D8%A9%20%D8%A3%D9%8A%D9%88%D8%A8%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23268623,
     "dur": 1454.29
    },
    {
     "id": "an10",
     "n": 10,
     "title": "قصة يونس عليه السلام",
     "url": "https://archive.org/download/02_20251028/10%20-%20%D9%82%D8%B5%D8%A9%20%D9%8A%D9%88%D9%86%D8%B3%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23928163,
     "dur": 1495.51
    },
    {
     "id": "an11",
     "n": 11,
     "title": "قصة موسى عليه السلام",
     "url": "https://archive.org/download/02_20251028/11%20-%20%D9%82%D8%B5%D8%A9%20%D9%85%D9%88%D8%B3%D9%89%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 46728672,
     "dur": 5841.08
    },
    {
     "id": "an12",
     "n": 12,
     "title": "قصة الخضر عليه السلام",
     "url": "https://archive.org/download/02_20251028/12%20-%20%D9%82%D8%B5%D8%A9%20%D8%A7%D9%84%D8%AE%D8%B6%D8%B1%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23164551,
     "dur": 1447.78
    },
    {
     "id": "an13",
     "n": 13,
     "title": "قصة يوشع بن نون عليه السلام",
     "url": "https://archive.org/download/02_20251028/13%20-%20%D9%82%D8%B5%D8%A9%20%D9%8A%D9%88%D8%B4%D8%B9%20%D8%A8%D9%86%20%D9%86%D9%88%D9%86%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23248561,
     "dur": 1453.04
    },
    {
     "id": "an14",
     "n": 14,
     "title": "قصة داوود عليه السلام",
     "url": "https://archive.org/download/02_20251028/14%20-%20%D9%82%D8%B5%D8%A9%20%D8%AF%D8%A7%D9%88%D9%88%D8%AF%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23504770,
     "dur": 1469.05
    },
    {
     "id": "an15",
     "n": 15,
     "title": "قصة سليمان والعزير عليهما السلام",
     "url": "https://archive.org/download/02_20251028/15%20-%20%D9%82%D8%B5%D8%A9%20%D8%B3%D9%84%D9%8A%D9%85%D8%A7%D9%86%20%D9%88%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B1%20%D8%B9%D9%84%D9%8A%D9%87%D9%85%D8%A7%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23333616,
     "dur": 2916.7
    },
    {
     "id": "an16",
     "n": 16,
     "title": "قصة زكريا ويحي عليهما السلام",
     "url": "https://archive.org/download/02_20251028/16%20-%20%D9%82%D8%B5%D8%A9%20%D8%B2%D9%83%D8%B1%D9%8A%D8%A7%20%D9%88%D9%8A%D8%AD%D9%8A%20%D8%B9%D9%84%D9%8A%D9%87%D9%85%D8%A7%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 23408222,
     "dur": 1463.01
    },
    {
     "id": "an17",
     "n": 17,
     "title": "قصة مريم بنت عمران عليها السلام",
     "url": "https://archive.org/download/02_20251028/17%20-%20%D9%82%D8%B5%D8%A9%20%D9%85%D8%B1%D9%8A%D9%85%20%D8%A8%D9%86%D8%AA%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86%20%D8%B9%D9%84%D9%8A%D9%87%D8%A7%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 20898795,
     "dur": 1306.17
    },
    {
     "id": "an18",
     "n": 18,
     "title": "قصة عيسى عليه السلام",
     "url": "https://archive.org/download/02_20251028/18%20-%20%D9%82%D8%B5%D8%A9%20%D8%B9%D9%8A%D8%B3%D9%89%20%D8%B9%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85.mp3",
     "size": 22872398,
     "dur": 1429.52
    },
    {
     "id": "an19",
     "n": 19,
     "title": "قصة محمد صلي الله عليه وسلم",
     "url": "https://archive.org/download/02_20251028/19%20-%20%D9%82%D8%B5%D8%A9%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B5%D9%84%D9%8A%20%D8%A7%D9%84%D9%84%D9%87%20%D8%B9%D9%84%D9%8A%D9%87%20%D9%88%D8%B3%D9%84%D9%85.mp3",
     "size": 24464822,
     "dur": 1529.05
    }
   ],
   "totalSize": 538928684
  },
  {
   "key": "sahaba",
   "name": "الصحابة",
   "series": "سلسلة خالد بن الوليد",
   "sheikh": "د. طارق السويدان",
   "sourceUrl": "https://archive.org/details/001_20250329_202503",
   "itemTitle": "سلسلة خالد بن الوليد للدكتور طارق  السويدان",
   "license": "Public Domain Mark 1.0",
   "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
   "episodes": [
    {
     "id": "sh1",
     "n": 1,
     "title": "الحلقة ١",
     "url": "https://archive.org/download/001_20250329_202503/001%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 37075506,
     "dur": 4627.33
    },
    {
     "id": "sh2",
     "n": 2,
     "title": "الحلقة ٢",
     "url": "https://archive.org/download/001_20250329_202503/002%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 36137606,
     "dur": 4510.09
    },
    {
     "id": "sh3",
     "n": 3,
     "title": "الحلقة ٣",
     "url": "https://archive.org/download/001_20250329_202503/003%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 36968509,
     "dur": 4613.96
    },
    {
     "id": "sh4",
     "n": 4,
     "title": "الحلقة ٤",
     "url": "https://archive.org/download/001_20250329_202503/004%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 36385874,
     "dur": 4541.13
    },
    {
     "id": "sh5",
     "n": 5,
     "title": "الحلقة ٥",
     "url": "https://archive.org/download/001_20250329_202503/005%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 37008633,
     "dur": 4618.97
    },
    {
     "id": "sh6",
     "n": 6,
     "title": "الحلقة ٦",
     "url": "https://archive.org/download/001_20250329_202503/006%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 32099702,
     "dur": 4005.36
    },
    {
     "id": "sh7",
     "n": 7,
     "title": "الحلقة ٧",
     "url": "https://archive.org/download/001_20250329_202503/007%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 35380264,
     "dur": 4415.43
    },
    {
     "id": "sh8",
     "n": 8,
     "title": "الحلقة ٨",
     "url": "https://archive.org/download/001_20250329_202503/008%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 36645844,
     "dur": 4573.62
    },
    {
     "id": "sh9",
     "n": 9,
     "title": "الحلقة ٩",
     "url": "https://archive.org/download/001_20250329_202503/009%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 34909224,
     "dur": 4356.55
    },
    {
     "id": "sh10",
     "n": 10,
     "title": "الحلقة ١٠",
     "url": "https://archive.org/download/001_20250329_202503/010%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 35731350,
     "dur": 4459.31
    },
    {
     "id": "sh11",
     "n": 11,
     "title": "الحلقة ١١",
     "url": "https://archive.org/download/001_20250329_202503/011%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 35619337,
     "dur": 4445.31
    },
    {
     "id": "sh12",
     "n": 12,
     "title": "الحلقة ١٢",
     "url": "https://archive.org/download/001_20250329_202503/012%20-%20%D8%B3%D9%84%D8%B3%D9%84%D8%A9%20%D8%AE%D8%A7%D9%84%D8%AF%20%D8%A8%D9%86%20%D8%A7%D9%84%D9%88%D9%84%D9%8A%D8%AF.mp3",
     "size": 35356022,
     "dur": 4412.4
    }
   ],
   "totalSize": 429317871
  },
  {
   "key": "maghamsi",
   "name": "خطب ومواعظ",
   "series": "خطب ومواعظ",
   "sheikh": "الشيخ صالح المغامسي",
   "sourceUrl": "https://archive.org/details/menhag_scholar_saleh-bin-awad-amqamsi",
   "itemTitle": "دروس وخطب صالح بن عواد المغامسي - مكتبة منهاج المسلم",
   "license": "غير مذكور",
   "licenseUrl": "",
   "episodes": [
    {
     "id": "mg1",
     "n": 1,
     "title": "وصايا للشباب",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%88%D8%B5%D8%A7%D9%8A%D8%A7_%D9%84%D9%84%D8%B4%D8%A8%D8%A7%D8%A8_22149.mp3",
     "size": 20896039,
     "dur": 2602.0
    },
    {
     "id": "mg2",
     "n": 2,
     "title": "الشرف العظيم",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A7%D9%84%D8%B4%D8%B1%D9%81_%D8%A7%D9%84%D8%B9%D8%B8%D9%8A%D9%85_4016.mp3",
     "size": 21437504,
     "dur": 2669.69
    },
    {
     "id": "mg3",
     "n": 3,
     "title": "مواقف إيمانية في رمضان",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%85%D9%88%D8%A7%D9%82%D9%81_%D8%A5%D9%8A%D9%85%D8%A7%D9%86%D9%8A%D8%A9_%D9%81%D9%8A_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_22720.mp3",
     "size": 46734694,
     "dur": 2915.92
    },
    {
     "id": "mg4",
     "n": 4,
     "title": "حياة القلوب",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%AD%D9%8A%D8%A7%D8%A9_%D8%A7%D9%84%D9%82%D9%84%D9%88%D8%A8_158.mp3",
     "size": 25078464,
     "dur": 3134.66
    },
    {
     "id": "mg5",
     "n": 5,
     "title": "الفردوس الأعلى",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A7%D9%84%D9%81%D8%B1%D8%AF%D9%88%D8%B3_%D8%A7%D9%84%D8%A3%D8%B9%D9%84%D9%89_18819.mp3",
     "size": 25325571,
     "dur": 3155.7
    },
    {
     "id": "mg6",
     "n": 6,
     "title": "فاجعة الفجر",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%81%D8%A7%D8%AC%D8%B9%D8%A9_%D8%A7%D9%84%D9%81%D8%AC%D8%B1_2036.mp3",
     "size": 25392778,
     "dur": 3173.83
    },
    {
     "id": "mg7",
     "n": 7,
     "title": "ختامة مسك",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%AE%D8%AA%D8%A7%D9%85%D8%A9_%D9%85%D8%B3%D9%83_2031.mp3",
     "size": 26086382,
     "dur": 3260.53
    },
    {
     "id": "mg8",
     "n": 8,
     "title": "وقفات مع آيات الله",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%88%D9%82%D9%81%D8%A7%D8%AA_%D9%85%D8%B9_%D8%A2%D9%8A%D8%A7%D8%AA_%D8%A7%D9%84%D9%84%D9%87_18653.mp3",
     "size": 26599301,
     "dur": 3314.91
    },
    {
     "id": "mg9",
     "n": 9,
     "title": "نور التوحيد",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%86%D9%88%D8%B1_%D8%A7%D9%84%D8%AA%D9%88%D8%AD%D9%8A%D8%AF_10941.mp3",
     "size": 26947085,
     "dur": 3348.4
    },
    {
     "id": "mg10",
     "n": 10,
     "title": "نور الحقيقة",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%86%D9%88%D8%B1_%D8%A7%D9%84%D8%AD%D9%82%D9%8A%D9%82%D8%A9_21157.mp3",
     "size": 28185038,
     "dur": 3513.13
    },
    {
     "id": "mg11",
     "n": 11,
     "title": "أهل الله وخاصته",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A3%D9%87%D9%84_%D8%A7%D9%84%D9%84%D9%87_%D9%88%D8%AE%D8%A7%D8%B5%D8%AA%D9%87_3056.mp3",
     "size": 28297472,
     "dur": 3527.18
    },
    {
     "id": "mg12",
     "n": 12,
     "title": "دموع وتأملات",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%AF%D9%85%D9%88%D8%B9_%D9%88%D8%AA%D8%A3%D9%85%D9%84%D8%A7%D8%AA_2037.mp3",
     "size": 28306247,
     "dur": 3528.28
    },
    {
     "id": "mg13",
     "n": 13,
     "title": "فأعلم أنه لا إله إلا الله",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%81%D8%A3%D8%B9%D9%84%D9%85_%D8%A3%D9%86%D9%87_%D9%84%D8%A7_%D8%A5%D9%84%D9%87_%D8%A5%D9%84%D8%A7_%D8%A7%D9%84%D9%84%D9%87_19824.mp3",
     "size": 28342400,
     "dur": 3532.8
    },
    {
     "id": "mg14",
     "n": 14,
     "title": "حالنا في رمضان",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%AD%D8%A7%D9%84%D9%86%D8%A7_%D9%81%D9%8A_%D8%B1%D9%85%D8%B6%D8%A7%D9%86_142.mp3",
     "size": 28803264,
     "dur": 3600.26
    },
    {
     "id": "mg15",
     "n": 15,
     "title": "الحياة مع القرآن",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A7%D9%84%D8%AD%D9%8A%D8%A7%D8%A9_%D9%85%D8%B9_%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86_22304.mp3",
     "size": 28899749,
     "dur": 3602.47
    },
    {
     "id": "mg16",
     "n": 16,
     "title": "وإن عدتم عدنا",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%88%D9%8E%D8%A5%D9%90%D9%86%D9%92_%D8%B9%D9%8F%D8%AF%D8%AA%D9%8F%D9%91%D9%85%D9%92_%D8%B9%D9%8F%D8%AF%D9%92%D9%86%D9%8E%D8%A7_2032.mp3",
     "size": 29746241,
     "dur": 3718.01
    },
    {
     "id": "mg17",
     "n": 17,
     "title": "وعجلت إليك ربي لترضى",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D9%88%D8%B9%D8%AC%D9%84%D8%AA_%D8%A5%D9%84%D9%8A%D9%83_%D8%B1%D9%8A%D9%8A_%D9%84%D8%AA%D8%B1%D8%B6%D9%89_18473.mp3",
     "size": 29926047,
     "dur": 3730.76
    },
    {
     "id": "mg18",
     "n": 18,
     "title": "آيات وعظات",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A2%D9%8A%D8%A7%D8%AA_%D9%88_%D8%B9%D8%B8%D8%A7%D8%AA_3052.mp3",
     "size": 30179072,
     "dur": 3762.38
    },
    {
     "id": "mg19",
     "n": 19,
     "title": "تاج الخشية",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%AA%D8%A7%D8%AC_%D8%A7%D9%84%D8%AE%D8%B4%D9%8A%D8%A9_10952.mp3",
     "size": 30332471,
     "dur": 3781.3
    },
    {
     "id": "mg20",
     "n": 20,
     "title": "الأيام الخالية",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A7%D9%84%D8%A3%D9%8A%D8%A7%D9%85_%D8%A7%D9%84%D8%AE%D8%A7%D9%84%D9%8A%D8%A9_22207.mp3",
     "size": 30703242,
     "dur": 3827.91
    },
    {
     "id": "mg21",
     "n": 21,
     "title": "آيات وتأملات",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A2%D9%8A%D8%A7%D8%AA_%D9%88_%D8%AA%D8%A3%D9%85%D9%84%D8%A7%D8%AA_16217.mp3",
     "size": 32554802,
     "dur": 4059.35
    },
    {
     "id": "mg22",
     "n": 22,
     "title": "طبت حياً وميتاً",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%B7%D8%A8%D8%AA_%D8%AD%D9%8A%D8%A7%D9%8B_%D9%88_%D9%85%D9%8A%D8%AA%D8%A7%D9%8B_903.mp3",
     "size": 32676344,
     "dur": 4082.99
    },
    {
     "id": "mg23",
     "n": 23,
     "title": "الإيمان وأثره في حياة الإنسان",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A7%D9%84%D8%A5%D9%8A%D9%85%D8%A7%D9%86_%D9%88_%D8%A3%D8%AB%D8%B1%D9%87_%D9%81%D9%8A_%D8%AD%D9%8A%D8%A7%D8%A9_%D8%A7%D9%84%D8%A5%D9%86%D8%B3%D8%A7%D9%86_12428.mp3",
     "size": 34695872,
     "dur": 4329.29
    },
    {
     "id": "mg24",
     "n": 24,
     "title": "الحبيب وساعات الرحيل",
     "url": "https://archive.org/download/menhag_scholar_saleh-bin-awad-amqamsi/%D8%A7%D9%84%D8%AD%D8%A8%D9%8A%D8%A8_%D9%88_%D8%B3%D8%A7%D8%B9%D8%A7%D8%AA_%D8%A7%D9%84%D8%B1%D8%AD%D9%8A%D9%84_2041.mp3",
     "size": 34737092,
     "dur": 4341.86
    }
   ],
   "totalSize": 700883171
  },
   {
   "key": "isra",
   "name": "الإسراء والمعراج",
   "series": "الإسراء والمعراج",
   "sheikh": "الشيخ عطية محمد سالم",
   "sourceUrl": "https://archive.org/details/KhalidAlesraWaAlme3raj",
   "itemTitle": "قصة الإسراء والمعراج - الشيخ عطية محمد سالم (ألقاها في المسجد النبوي)",
   "license": "غير مذكور",
   "licenseUrl": "",
   "episodes": [
    {
     "id": "isr1",
     "n": 1,
     "title": "الحلقة ١",
     "url": "https://archive.org/download/KhalidAlesraWaAlme3raj/0001%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%88%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%A7%D8%AC.mp3",
     "size": 12881275,
     "dur": 3219.81
    },
    {
     "id": "isr2",
     "n": 2,
     "title": "الحلقة ٢",
     "url": "https://archive.org/download/KhalidAlesraWaAlme3raj/0002%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%88%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%A7%D8%AC.mp3",
     "size": 26567453,
     "dur": 6641.35
    },
    {
     "id": "isr3",
     "n": 3,
     "title": "الحلقة ٣",
     "url": "https://archive.org/download/KhalidAlesraWaAlme3raj/0003%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%88%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%A7%D8%AC.mp3",
     "size": 13744465,
     "dur": 3435.6
    },
    {
     "id": "isr4",
     "n": 4,
     "title": "الحلقة ٤",
     "url": "https://archive.org/download/KhalidAlesraWaAlme3raj/0004%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%88%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%A7%D8%AC.mp3",
     "size": 13489301,
     "dur": 3371.81
    },
    {
     "id": "isr5",
     "n": 5,
     "title": "الحلقة ٥",
     "url": "https://archive.org/download/KhalidAlesraWaAlme3raj/0005%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%88%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%A7%D8%AC.mp3",
     "size": 13447400,
     "dur": 3361.34
    },
    {
     "id": "isr6",
     "n": 6,
     "title": "الحلقة ٦",
     "url": "https://archive.org/download/KhalidAlesraWaAlme3raj/0006%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%88%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%A7%D8%AC.mp3",
     "size": 13697445,
     "dur": 3423.85
    },
    {
     "id": "isr7",
     "n": 7,
     "title": "الحلقة ٧",
     "url": "https://archive.org/download/KhalidAlesraWaAlme3raj/0007%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%88%20%D8%A7%D9%84%D9%85%D8%B9%D8%B1%D8%A7%D8%AC.mp3",
     "size": 13815518,
     "dur": 3453.37
    }
   ],
   "totalSize": 107642857
   }
 ]
};
