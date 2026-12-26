/* כל מה שמשנים באתר נמצא בקובץ הזה. */
window.SITE = {
  whatsapp: "972544223743",
  instagram: "dushyphotography",

  // שתי הדלתות בכניסה. cover = תמונת הדלת
  doors: [
    { id: "women", name: "נשים ואמניות", cover: "photos/jewel-mirror.jpg", focus: "14% 32%" },
    { id: "stay",  name: "מלונות ואירוח", cover: "photos/stay-pool.jpg",   focus: "50% 48%" }
  ],

  // אלבום לכל יום צילום. התמונה הראשונה היא תמונת השער.
  // id באנגלית בלי רווחים (הוא הכתובת של האלבום), door = לאיזו דלת הוא שייך.
  albums: [
    { id: "jewelry", door: "women", name: "יום צילום תכשיטים", photos: [
      ["photos/jewel-hands.jpg", "אישה בשמלה לבנה ושרשראות זהב, ידיים ליד הפנים"],
      ["photos/jewel-mirror.jpg", "השתקפות במראה עם מסגרת עץ"],
      ["photos/jewel-portrait.jpg", "פורטרט קרוב עם שרשראות על רקע דשא"],
      ["photos/jewel-hair.jpg", "מאחורי הקלעים: סידור שיער לפני הצילום"]] },
    { id: "vineyard", door: "women", name: "בין הכרמים", photos: [
      ["photos/nature-vines.jpg", "אישה עם צמה מול שורות של כרם"],
      ["photos/nature-smile.jpg", "חיוך בשמש בין קנים"],
      ["photos/nature-tree.jpg", "ישיבה על גזע עץ באור וצל"]] },
    { id: "pilates", door: "women", name: "סטודיו פילאטיס", photos: [
      ["photos/pilates-arms.jpg", "מתיחת ידיים מעל הראש מול וילון לבן"],
      ["photos/pilates-bridge.jpg", "שורת מתאמנות על מיטות פילאטיס"],
      ["photos/pilates-lunge.jpg", "תרגיל על מכשיר בסטודיו"]] },
    { id: "zimmer", door: "stay", name: "צימר עם בריכה ונוף", photos: [
      ["photos/stay-pool.jpg", "שולחן עם קומקום ותפוזים מול בריכה ונוף למים"],
      ["photos/stay-garden.jpg", "כיסא ושולחן תכולים בגינה"],
      ["photos/stay-sofa.jpg", "ספה בצבע טורקיז ושטיח עגול"],
      ["photos/stay-kitchen.jpg", "מטבחון עם ארון כחול ויציאה לגינה"],
      ["photos/stay-shelf.jpg", "מדף עם קומקום ומטחנת קפה ישנה"]] }
  ]
};
