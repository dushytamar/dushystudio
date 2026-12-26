/* כל מה שמשנים באתר נמצא בקובץ הזה. לכל טקסט יש עברית (he) ואנגלית (en). */
window.SITE = {
  whatsapp: "972544223743",
  instagram: "dushyphotography",

  // המשפט בראש דף הבית
  lead: { he: "מלונות, מקומות ונשים, מנקודת המבט שלי", en: "Hotels, places and women, from my point of view" },

  // שתי הדלתות בכניסה. cover = תמונת הדלת
  doors: [
    { id: "portraits", name: { he: "פורטרטים", en: "Portraits" }, cover: "photos/jewel-mirror.jpg", focus: "14% 32%" },
    { id: "stay",  name: { he: "מלונות ואירוח", en: "Hotels & hospitality" }, cover: "photos/stay-pool.jpg",   focus: "50% 48%" }
  ],

  // אלבום לכל יום צילום. כל שורה: [קובץ, תיאור בעברית, תיאור באנגלית].
  // סרטון: קובץ mp4, ולידו תמונת jpg באותו שם שמופיעה עד שהוא נטען.
  // התמונה הראשונה היא תמונת השער.
  // hidden: true מסתיר אלבום, למשל עד שיש אישור. מוחקים את המילים האלה כדי להציג אותו.
  // id באנגלית בלי רווחים (הוא הכתובת של האלבום), door = לאיזו דלת הוא שייך.
  albums: [
    { id: "jewelry", door: "portraits", name: { he: "יום צילום תכשיטים", en: "Jewelry shoot" }, photos: [
      ["photos/jewel-hands.jpg", "אישה בשמלה לבנה ושרשראות זהב, ידיים ליד הפנים", "Woman in a white dress and gold necklaces, hands near her face"],
      ["photos/jewel-mirror.jpg", "השתקפות במראה עם מסגרת עץ", "Reflection in a wood-framed mirror"],
      ["photos/jewel-portrait.jpg", "פורטרט קרוב עם שרשראות על רקע דשא", "Close portrait with necklaces against a lawn"],
      ["photos/jewel-hair.jpg", "מאחורי הקלעים: סידור שיער לפני הצילום", "Behind the scenes, hair styling before the shoot"]] },
    { id: "vineyard", hidden: true, door: "portraits", name: { he: "בין הכרמים", en: "In the vineyards" }, photos: [
      ["photos/nature-vines.jpg", "אישה עם צמה מול שורות של כרם", "Woman with a braid facing rows of vines"],
      ["photos/nature-smile.jpg", "חיוך בשמש בין קנים", "Smiling in the sun among reeds"],
      ["photos/nature-tree.jpg", "ישיבה על גזע עץ באור וצל", "Sitting on a tree trunk in dappled light"]] },
    { id: "pilates", door: "portraits", name: { he: "סטודיו פילאטיס", en: "Pilates studio" }, photos: [
      ["photos/pilates-arms.jpg", "מתיחת ידיים מעל הראש מול וילון לבן", "Arms stretched overhead by a white curtain"],
      ["photos/pilates-bridge.jpg", "שורת מתאמנות על מיטות פילאטיס", "A row of women on Pilates reformers"],
      ["photos/pilates-lunge.jpg", "תרגיל על מכשיר בסטודיו", "Exercise on a studio reformer"]] },
    { id: "zimmer", door: "stay", name: { he: "צימר עם בריכה ונוף", en: "Guesthouse with a pool" }, photos: [
      ["photos/stay-pool.jpg", "שולחן עם קומקום ותפוזים מול בריכה ונוף למים", "Table with a kettle and oranges by a pool with a water view"],
      ["photos/stay-garden.jpg", "כיסא ושולחן תכולים בגינה", "Blue chair and table in the garden"],
      ["photos/stay-sofa.jpg", "ספה בצבע טורקיז ושטיח עגול", "Teal sofa and a round rug"],
      ["photos/stay-kitchen.jpg", "מטבחון עם ארון כחול ויציאה לגינה", "Kitchenette with a blue cabinet opening to the garden"],
      ["photos/stay-shelf.jpg", "מדף עם קומקום ומטחנת קפה ישנה", "Shelf with a kettle and an old coffee grinder"]] },
    { id: "thailand", door: "stay", name: { he: "מלון וחוף בתאילנד", en: "Hotel and beach, Thailand" }, photos: [
      ["photos/thai-view.mp4", "נוף מהמרפסת אל הבריכה, הדקלים והים", "Balcony view over the pool, palms and sea"],
      ["photos/thai-pool.mp4", "בריכה ומיטות שיזוף מתחת לשמשיות", "Pool and loungers under parasols"],
      ["photos/thai-loungers.mp4", "מיטות שיזוף על דק עץ", "Loungers on a wooden deck"],
      ["photos/thai-fountain.mp4", "פסלים לבנים לאורך בריכת מים", "White statues along a water feature"],
      ["photos/thai-beach.mp4", "חוף ים עם סירה וגבעות", "Beach with a boat and hills"],
      ["photos/thai-sunset.mp4", "שקיעה על החוף", "Sunset on the beach"]] }
  ],

  // עמוד "עליי". photo = תמונה שלך, למשל "photos/me.jpg". כשהוא ריק מופיע המשפט בתוך הקשת.
  about: {
    photo: "",
    title: { he: "היי, אני תמר דושי", en: "Hi, I'm Tamar Dushy" },
    text: {
      he: ["אני צלמת ונוודית דיגיטלית, אז אפשר לפגוש אותי כמעט בכל מקום. התחלתי לצלם בתיכון, לפני כעשר שנים.",
           "אני אוהבת לצלם מלונות ומקומות בעולם, ולהעביר אותם מנקודת המבט שלי, עם מה שהרגשתי כשהייתי שם.",
           "ואני אוהבת לצלם נשים שרוצות לראות את עצמן בצד הכי טוב שלהן, כאילו הן עם חברה ולא בסט צילומים. שתרגישי שישבנו לקפה, ותעשי רק מה שאת אוהבת."],
      en: ["I'm a photographer and a digital nomad, so you can meet me almost anywhere. I started taking photos in high school, about ten years ago.",
           "I love photographing hotels and places around the world, and showing them from my point of view, with what I felt when I was there.",
           "And I love photographing women who want to see themselves at their best, as if they were with a friend and not on a set. It should feel like we sat down for coffee, and you only do what you enjoy."]
    },
    quote: { he: "מתביישת? אל תדאגי. חמש דקות של צחוקים וזה עובר.", en: "Feeling shy? Don't worry. Five minutes of laughing and it's gone." },

    // איפה אני. כל שורה נעלמת לבד אחרי התאריך שב-until.
    where: [
      { until: "2027-02-10", he: "וייטנאם, עד 10 בפברואר", en: "Vietnam, until February 10" },
      { until: "2027-03-27", he: "ישראל, מאמצע פברואר עד סוף מרץ", en: "Israel, mid-February to late March" }
    ],
    invite: { he: "רוצים אותי במקום אחר? כתבו לי ונבדוק.", en: "Want me somewhere else? Write to me and we'll see." },

    // איך זה עובד, לכל דלת
    how: [
      { door: "portraits", rows: [
        { he: ["הצילום", "כל יום צילום מותאם לך אישית, כולל האורך שלו."], en: ["The shoot", "Every shoot day is tailored to you, including how long it takes."] },
        { he: ["התמונות", "קובעות יחד כמה תמונות תקבלי, לפי הרצון והתקציב."], en: ["The photos", "We decide together how many you get, based on what you want and your budget."] },
        { he: ["מתי זה מוכן", "תוך שבוע לכל היותר, ואני משתדלת מהר יותר."], en: ["Delivery", "Within a week at most, and I try to be faster."] },
        { he: ["לוקיישן", "יש לי כמה מקומות ואשמח לעזור לחפש. בחו\"ל האפשרויות מוגבלות יותר."], en: ["Location", "I know a few places and I'm happy to help look. Outside Israel my options are more limited."] },
        { he: ["בגדים וסטיילינג", "לא כלולים. באים עם מה שאוהבים ללבוש."], en: ["Clothes and styling", "Not included. Come in what you love to wear."] },
        { he: ["מחיר", "החל מ־500 ₪"], en: ["Price", "From $150"], big: true } ] },
      { door: "stay", rows: [
        { he: ["הצילום", "יום צילום שמותאם למקום ולמה שחשוב לכם להראות."], en: ["The shoot", "A shoot day tailored to your place and to what you want to show."] },
        { he: ["אירוח", "אני מתארחת במקום, כדי לצלם גם בערב ואת כל החוויה."], en: ["The stay", "I stay with you, so I can also shoot in the evening and capture the whole experience."] },
        { he: ["סרטונים", "עד 3 סרטוני אווירה ליום צילום, מצולמים בטלפון."], en: ["Videos", "Up to 3 mood videos per shoot day, filmed on a phone."] },
        { he: ["מתי זה מוכן", "תוך שבוע לכל היותר, ואני משתדלת מהר יותר."], en: ["Delivery", "Within a week at most, and I try to be faster."] },
        { he: ["מחיר", "הצעה אישית לכל מקום"], en: ["Price", "A personal quote for each place"], big: true } ] }
    ]
  }
};
