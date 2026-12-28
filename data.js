// بيانات الحلقات — كل رابط متحقَّق منه (HTTP 206، audio/mpeg، الحجم مطابق للمصدر)
// أقسام البودكاست (streamOnly) بتتشغّل من النت من RSS البودكاست، ومفيهاش تحميل أوفلاين.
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
   "key": "maghamsi-podcast",
   "name": "بودكاست قبل الغروب",
   "series": "بودكاست قبل الغروب",
   "sheikh": "الشيخ صالح المغامسي",
   "streamOnly": true,
   "itemTitle": "قبل الغروب — إنتاج مايكس",
   "sourceUrl": "https://micspod.com/programs/qabl-alghurub",
   "note": "بودكاست حواري مع الشيخ، إنتاج مايكس. بيتشغّل من النت مباشرة — مفيش تحميل أوفلاين زي الخطب.",
   "episodes": [
    {
     "id": "pg1",
     "n": 1,
     "title": "قبل الغروب مع الشيخ صالح المغامسي",
     "url": "https://media.podeo.co/episodes/Nzc3ODM/audio.mp3",
     "size": 46522743,
     "dur": 2872
    },
    {
     "id": "pg2",
     "n": 2,
     "title": "أخبار الشعراء",
     "url": "https://media.podeo.co/episodes/Nzc3Nzk/audio.mp3",
     "size": 43978180,
     "dur": 2713
    },
    {
     "id": "pg3",
     "n": 3,
     "title": "أخبار الشعراء - الجزء الثاني",
     "url": "https://media.podeo.co/episodes/Nzc3NzY/audio.mp3",
     "size": 45261805,
     "dur": 2802
    },
    {
     "id": "pg4",
     "n": 4,
     "title": "أخبار النابغة الذبياني",
     "url": "https://media.podeo.co/episodes/Nzc3NzU/audio.mp3",
     "size": 39905310,
     "dur": 2469
    },
    {
     "id": "pg5",
     "n": 5,
     "title": "سفينة نوح",
     "url": "https://media.podeo.co/episodes/Nzc3NzI/audio.mp3",
     "size": 20583334,
     "dur": 1258
    },
    {
     "id": "pg6",
     "n": 6,
     "title": "الزكاة",
     "url": "https://media.podeo.co/episodes/Nzc3NzA/audio.mp3",
     "size": 29547357,
     "dur": 1818
    },
    {
     "id": "pg7",
     "n": 7,
     "title": "المال",
     "url": "https://media.podeo.co/episodes/Nzc3Njc/audio.mp3",
     "size": 29362203,
     "dur": 1802
    },
    {
     "id": "pg8",
     "n": 8,
     "title": "السرور",
     "url": "https://media.podeo.co/episodes/Nzc3NjU/audio.mp3",
     "size": 35151580,
     "dur": 2169
    },
    {
     "id": "pg9",
     "n": 9,
     "title": "نشأة النحو",
     "url": "https://media.podeo.co/episodes/Nzc3NjM/audio.mp3",
     "size": 31905667,
     "dur": 1961
    },
    {
     "id": "pg10",
     "n": 10,
     "title": "الفطنة",
     "url": "https://media.podeo.co/episodes/Nzc3NjE/audio.mp3",
     "size": 28826925,
     "dur": 1778
    },
    {
     "id": "pg11",
     "n": 11,
     "title": "المأمون",
     "url": "https://media.podeo.co/episodes/Nzc3NTk/audio.mp3",
     "size": 27451091,
     "dur": 1690
    },
    {
     "id": "pg12",
     "n": 12,
     "title": "الحفظ",
     "url": "https://media.podeo.co/episodes/Nzc3NTc/audio.mp3",
     "size": 29066383,
     "dur": 1781
    },
    {
     "id": "pg13",
     "n": 13,
     "title": "أساطير الأولين",
     "url": "https://media.podeo.co/episodes/Nzc3NTQ/audio.mp3",
     "size": 26258185,
     "dur": 1604
    },
    {
     "id": "pg14",
     "n": 14,
     "title": "العشر الأواخر",
     "url": "https://media.podeo.co/episodes/Nzc3NTI/audio.mp3",
     "size": 28190213,
     "dur": 1734
    },
    {
     "id": "pg15",
     "n": 15,
     "title": "تفاريق العصا",
     "url": "https://media.podeo.co/episodes/Nzc3NDk/audio.mp3",
     "size": 29969324,
     "dur": 1838
    },
    {
     "id": "pg16",
     "n": 16,
     "title": "عمران بن حطان",
     "url": "https://media.podeo.co/episodes/Nzc3NDc/audio.mp3",
     "size": 34120535,
     "dur": 2104
    },
    {
     "id": "pg17",
     "n": 17,
     "title": "الأسد في التراث العربي",
     "url": "https://media.podeo.co/episodes/Nzc3NDQ/audio.mp3",
     "size": 36916549,
     "dur": 2268
    },
    {
     "id": "pg18",
     "n": 18,
     "title": "أنساب العرب",
     "url": "https://media.podeo.co/episodes/Nzc3NDE/audio.mp3",
     "size": 31190195,
     "dur": 1914
    },
    {
     "id": "pg19",
     "n": 19,
     "title": "السلام",
     "url": "https://media.podeo.co/episodes/Nzc3Mzg/audio.mp3",
     "size": 28364610,
     "dur": 1735
    },
    {
     "id": "pg20",
     "n": 20,
     "title": "أسرار أهل الكهف مع الشيخ صالح المغامسي",
     "url": "https://media.podeo.co/episodes/Nzc3Mzc/audio.mp3",
     "size": 50799935,
     "dur": 3170
    },
    {
     "id": "pg21",
     "n": 21,
     "title": "قصة موسى والخضر مع الشيخ صالح المغامسي",
     "url": "https://media.podeo.co/episodes/Nzc3MzU/audio.mp3",
     "size": 43047545,
     "dur": 2683
    },
    {
     "id": "pg22",
     "n": 22,
     "title": "قصة يأجوج ومأجوج مع الشيخ صالح المغامسي",
     "url": "https://media.podeo.co/episodes/Nzc3MzI/audio.mp3",
     "size": 30927943,
     "dur": 1930
    },
    {
     "id": "pg23",
     "n": 23,
     "title": "الخاتمة العمرية",
     "url": "https://media.podeo.co/episodes/Nzc3MzE/audio.mp3",
     "size": 32863422,
     "dur": 2050
    },
    {
     "id": "pg24",
     "n": 24,
     "title": "تساؤلات قرآنية",
     "url": "https://media.podeo.co/episodes/Nzc3Mjg/audio.mp3",
     "size": 24006469,
     "dur": 1497
    },
    {
     "id": "pg25",
     "n": 25,
     "title": "عسى الله أن يتوب عليهم",
     "url": "https://media.podeo.co/episodes/Nzc3Mjc/audio.mp3",
     "size": 19590030,
     "dur": 1221
    },
    {
     "id": "pg26",
     "n": 26,
     "title": "الفصاحة",
     "url": "https://media.podeo.co/episodes/Nzc3MjQ/audio.mp3",
     "size": 17843461,
     "dur": 1111
    },
    {
     "id": "pg27",
     "n": 27,
     "title": "المدبرات أمرا",
     "url": "https://media.podeo.co/episodes/Nzc3MjE/audio.mp3",
     "size": 21783573,
     "dur": 1358
    },
    {
     "id": "pg28",
     "n": 28,
     "title": "الشتاء",
     "url": "https://media.podeo.co/episodes/Nzc3MTk/audio.mp3",
     "size": 25138060,
     "dur": 1568
    }
   ],
   "latest": "٣٠ ديسمبر ٢٠٢٣"
  },
  {
   "key": "maghamsi-tafsir",
   "name": "بودكاست تأملات قرآنية",
   "series": "بودكاست تأملات قرآنية",
   "sheikh": "الشيخ صالح المغامسي",
   "streamOnly": true,
   "itemTitle": "تأملات قرآنية — بودكاست محاضرات الشيخ",
   "sourceUrl": "https://podcasts.apple.com/sa/podcast/id553189783",
   "note": "تفسير سور القرآن، مرتب بترتيب المصحف. البودكاست معرَّف بأنه الرسمي على موقع الشيخ alrasekhoon.com. بيتشغّل من النت — مفيش تحميل أوفلاين.",
   "episodes": [
    {
     "id": "mq1",
     "n": 1,
     "title": "سورة البقرة جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_albaqara_2.mp3?dest-id=109118",
     "size": 12568521,
     "dur": 3143
    },
    {
     "id": "mq2",
     "n": 2,
     "title": "سورة آل عمران جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_alEmran_1.mp3?dest-id=109118",
     "size": 10509341,
     "dur": 2628
    },
    {
     "id": "mq3",
     "n": 3,
     "title": "سورة آل عمران جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_alEmran_2.mp3?dest-id=109118",
     "size": 13042069,
     "dur": 3261
    },
    {
     "id": "mq4",
     "n": 4,
     "title": "سورة آل عمران جـ ٣",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_alEmran_3.mp3?dest-id=109118",
     "size": 12641387,
     "dur": 3160
    },
    {
     "id": "mq5",
     "n": 5,
     "title": "سورة النساء جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_alNesaa_1.mp3?dest-id=109118",
     "size": 10734386,
     "dur": 2683
    },
    {
     "id": "mq6",
     "n": 6,
     "title": "سورة النساء جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_alNesaa_2.mp3?dest-id=109118",
     "size": 10489044,
     "dur": 2622
    },
    {
     "id": "mq7",
     "n": 7,
     "title": "سورة المائدة جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_alMaeda_1.mp3?dest-id=109118",
     "size": 10404093,
     "dur": 2600
    },
    {
     "id": "mq8",
     "n": 8,
     "title": "سورة الأنعام جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_alAnaam_1.mp3?dest-id=109118",
     "size": 10265728,
     "dur": 2567
    },
    {
     "id": "mq9",
     "n": 9,
     "title": "سورة الأنعام جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P1_surat_alAnaam_2.mp3?dest-id=109118",
     "size": 10076706,
     "dur": 2520
    },
    {
     "id": "mq10",
     "n": 10,
     "title": "سورة الأعراف جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_alAaraf_1.mp3?dest-id=109118",
     "size": 14199978,
     "dur": 3550
    },
    {
     "id": "mq11",
     "n": 11,
     "title": "سورة الأنفال جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_alAnfal_1.mp3?dest-id=109118",
     "size": 11564850,
     "dur": 2892
    },
    {
     "id": "mq12",
     "n": 12,
     "title": "سورة التوبة جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_alTaobah_1.mp3?dest-id=109118",
     "size": 12907335,
     "dur": 3227
    },
    {
     "id": "mq13",
     "n": 13,
     "title": "سورة التوبة جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_alTaobah_2.mp3?dest-id=109118",
     "size": 14220771,
     "dur": 3556
    },
    {
     "id": "mq14",
     "n": 14,
     "title": "سورة يونس جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_Younes_1.mp3?dest-id=109118",
     "size": 9786538,
     "dur": 2447
    },
    {
     "id": "mq15",
     "n": 15,
     "title": "سورة يونس جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_Younes_2.mp3?dest-id=109118",
     "size": 11756588,
     "dur": 2940
    },
    {
     "id": "mq16",
     "n": 16,
     "title": "سورة هود جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P3_surat_Hood_1.mp3?dest-id=109118",
     "size": 12841945,
     "dur": 3210
    },
    {
     "id": "mq17",
     "n": 17,
     "title": "سورة هود جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P3_surat_Hood_2.mp3?dest-id=109118",
     "size": 11337187,
     "dur": 2834
    },
    {
     "id": "mq18",
     "n": 18,
     "title": "سورة الرعد جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P3_surat_AlRaad_1.mp3?dest-id=109118",
     "size": 11261952,
     "dur": 2816
    },
    {
     "id": "mq19",
     "n": 19,
     "title": "سورة ابراهيم جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P3_surat_Ibrahim_1.mp3?dest-id=109118",
     "size": 10565632,
     "dur": 2642
    },
    {
     "id": "mq20",
     "n": 20,
     "title": "سورة الحجر جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/smaghamsi.jpg?dest-id=109118",
     "size": 35557,
     "dur": 9
    },
    {
     "id": "mq21",
     "n": 21,
     "title": "سورة النحل جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P3_surat_AlNahl_1.mp3?dest-id=109118",
     "size": 11616256,
     "dur": 2904
    },
    {
     "id": "mq22",
     "n": 22,
     "title": "سورة النحل جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P3_surat_AlNahl_2.mp3?dest-id=109118",
     "size": 10815488,
     "dur": 2704
    },
    {
     "id": "mq23",
     "n": 23,
     "title": "سورة اسراء جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P3_surat_AlEsraa_1.mp3?dest-id=109118",
     "size": 12310528,
     "dur": 3078
    },
    {
     "id": "mq24",
     "n": 24,
     "title": "سورة الاسراء جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P3_surat_AlEsraa_2.mp3?dest-id=109118",
     "size": 13524992,
     "dur": 3382
    },
    {
     "id": "mq25",
     "n": 25,
     "title": "سورة الكهف جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_AlKahf_1.mp3?dest-id=109118",
     "size": 13496320,
     "dur": 3374
    },
    {
     "id": "mq26",
     "n": 26,
     "title": "سورة الكهف جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_AlKahf_2.mp3?dest-id=109118",
     "size": 11415552,
     "dur": 2854
    },
    {
     "id": "mq27",
     "n": 27,
     "title": "سورة مريم جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_Maryam_1.mp3?dest-id=109118",
     "size": 13344768,
     "dur": 3336
    },
    {
     "id": "mq28",
     "n": 28,
     "title": "سورة طه جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_Taha_1.mp3?dest-id=109118",
     "size": 12077056,
     "dur": 3019
    },
    {
     "id": "mq29",
     "n": 29,
     "title": "سورة طه جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_Taha_2.mp3?dest-id=109118",
     "size": 11726848,
     "dur": 2932
    },
    {
     "id": "mq30",
     "n": 30,
     "title": "سورة الأنبياء جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_AlAnbyaa_1.mp3?dest-id=109118",
     "size": 11362304,
     "dur": 2841
    },
    {
     "id": "mq31",
     "n": 31,
     "title": "سورة الحج جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_AlHaj_1.mp3?dest-id=109118",
     "size": 9973760,
     "dur": 2494
    },
    {
     "id": "mq32",
     "n": 32,
     "title": "سورة المؤمنون جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_AlMoamenon_1.mp3?dest-id=109118",
     "size": 10702848,
     "dur": 2676
    },
    {
     "id": "mq33",
     "n": 33,
     "title": "سورة النور جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_AlNoor_1.mp3?dest-id=109118",
     "size": 11378688,
     "dur": 2845
    },
    {
     "id": "mq34",
     "n": 34,
     "title": "سورة النور جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P4_surat_AlNoor_2.mp3?dest-id=109118",
     "size": 11644928,
     "dur": 2911
    },
    {
     "id": "mq35",
     "n": 35,
     "title": "سورة الشعراء جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_AlShoaara_1.mp3?dest-id=109118",
     "size": 13585557,
     "dur": 3375
    },
    {
     "id": "mq36",
     "n": 36,
     "title": "سورة النمل جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_AlNamel_1.mp3?dest-id=109118",
     "size": 14498380,
     "dur": 3603
    },
    {
     "id": "mq37",
     "n": 37,
     "title": "سورة القصص جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_AlQasas_1.mp3?dest-id=109118",
     "size": 14251157,
     "dur": 3541
    },
    {
     "id": "mq38",
     "n": 38,
     "title": "سورة العنكبوت جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_AlAankabot_1.mp3?dest-id=109118",
     "size": 15809831,
     "dur": 3931
    },
    {
     "id": "mq39",
     "n": 39,
     "title": "سورة الروم جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_AlRoom_1.mp3?dest-id=109118",
     "size": 13299046,
     "dur": 3303
    },
    {
     "id": "mq40",
     "n": 40,
     "title": "سورة الأحزاب جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_AlAhzab_1.mp3?dest-id=109118",
     "size": 13253697,
     "dur": 3292
    },
    {
     "id": "mq41",
     "n": 41,
     "title": "سورة الأحزاب جـ ٢",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_AlAhzab_2.mp3?dest-id=109118",
     "size": 12468248,
     "dur": 3096
    },
    {
     "id": "mq42",
     "n": 42,
     "title": "سورة سبأ جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_Saba_1.mp3?dest-id=109118",
     "size": 12895506,
     "dur": 3202
    },
    {
     "id": "mq43",
     "n": 43,
     "title": "سورة فاطر جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_Fater_1.mp3?dest-id=109118",
     "size": 13180241,
     "dur": 3274
    },
    {
     "id": "mq44",
     "n": 44,
     "title": "سورة يس جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P5_surat_Yaseen_1.mp3?dest-id=109118",
     "size": 13814703,
     "dur": 3432
    },
    {
     "id": "mq45",
     "n": 45,
     "title": "سورة الذاريات جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_Alzaryat_1.mp3?dest-id=109118",
     "size": 10516399,
     "dur": 2630
    },
    {
     "id": "mq46",
     "n": 46,
     "title": "سورة الطور جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_AlTor_1.mp3?dest-id=109118",
     "size": 10704585,
     "dur": 2677
    },
    {
     "id": "mq47",
     "n": 47,
     "title": "سورة النجم جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_AlNajm_1.mp3?dest-id=109118",
     "size": 13662796,
     "dur": 3416
    },
    {
     "id": "mq48",
     "n": 48,
     "title": "سورة القمر جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_AlQamar_1.mp3?dest-id=109118",
     "size": 13116628,
     "dur": 3280
    },
    {
     "id": "mq49",
     "n": 49,
     "title": "سورة الرحمن جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_AlRahman_1.mp3?dest-id=109118",
     "size": 10088513,
     "dur": 2523
    },
    {
     "id": "mq50",
     "n": 50,
     "title": "سورة الجن جـ ١",
     "url": "https://traffic.libsyn.com/secure/salehalmaghamsi/P2_surat_AlJen_1.mp3?dest-id=109118",
     "size": 11232050,
     "dur": 2808
    }
   ],
   "latest": "أغسطس ٢٠١٢"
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
