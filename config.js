/* ============ SOZLAMALAR: shu yerni o‘zgartiring ============ */
const SITE = {
  brand: 'METALL LAZER',                       // sayt nomi
  phones: [                                    // oddiy (qo‘ng‘iroq) raqamlar
    '+996 554 300 768',
    '+996 554 300 768'
  ],
  whatsapp: [                                  // WhatsApp raqamlar
    '+996 554 300 768',
    '+996 554 300 768'
  ],
  address: {                                   // manzil (3 tilda)
    uz: 'Manas, Gazprom, ',
    ru: 'Манас, Газпром, ',
    kg: 'Манас, Газпром, ',
  },
  mapUrl: 'https://maps.google.com/?q=Bishkek' // xarita havolasi
};

/* ============ FIREBASE (kerak bo‘lsa) ============
   Firebase konsolidan olgan web-konfigni shu yerga qo‘ying.
   Hozircha saytda ishlatilmayapti, keyin app.js ichida ulaysiz.
   Diqqat: faqat web-konfig (apiKey, projectId...) qo‘yiladi.
   Service account yoki admin kalitlarini bu faylga HECH QACHON yozmang. */
const FIREBASE_CONFIG = {

     apiKey: "AIzaSyDh8RSZeebbtawD5Tx15hzgvwG2_hnL8tY",
    authDomain: "metallazer-d278c.firebaseapp.com",
    projectId: "metallazer-d278c",
    storageBucket: "metallazer-d278c.firebasestorage.app",
    messagingSenderId: "1077629982371",
    appId: "1:1077629982371:web:a33a11980975c5604b9116",
    measurementId: "G-7V103LMH8X"
};
