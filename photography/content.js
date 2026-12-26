/* כל מה שמשנים באתר נמצא בקובץ הזה. לכל טקסט יש עברית (he) ואנגלית (en). */
window.SITE = {
  whatsapp: "972544223743",
  instagram: "dushyphotography",

  // שתי הדלתות בכניסה. cover = תמונת הדלת
  doors: [
    { id: "women", name: { he: "נשים ואמניות", en: "Women & artists" }, cover: "photos/jewel-mirror.jpg", focus: "14% 32%" },
    { id: "stay",  name: { he: "מלונות ואירוח", en: "Hotels & hospitality" }, cover: "photos/stay-pool.jpg",   focus: "50% 48%" }
  ],

  // אלבום לכל יום צילום. כל שורה: [קובץ, תיאור בעברית, תיאור באנגלית].
  // סרטון: קובץ mp4, ולידו תמונת jpg באותו שם שמופיעה עד שהוא נטען.
  // התמונה הראשונה היא תמונת השער.
  // id באנגלית בלי רווחים (הוא הכתובת של האלבום), door = לאיזו דלת הוא שייך.
  albums: [
    { id: "jewelry", door: "women", name: { he: "יום צילום תכשיטים", en: "Jewelry shoot" }, photos: [
      ["photos/jewel-hands.jpg", "אישה בשמלה לבנה ושרשראות זהב, ידיים ליד הפנים", "Woman in a white dress and gold necklaces, hands near her face"],
      ["photos/jewel-mirror.jpg", "השתקפות במראה עם מסגרת עץ", "Reflection in a wood-framed mirror"],
      ["photos/jewel-portrait.jpg", "פורטרט קרוב עם שרשראות על רקע דשא", "Close portrait with necklaces against a lawn"],
      ["photos/jewel-hair.jpg", "מאחורי הקלעים: סידור שיער לפני הצילום", "Behind the scenes, hair styling before the shoot"]] },
    { id: "vineyard", door: "women", name: { he: "בין הכרמים", en: "In the vineyards" }, photos: [
      ["photos/nature-vines.jpg", "אישה עם צמה מול שורות של כרם", "Woman with a braid facing rows of vines"],
      ["photos/nature-smile.jpg", "חיוך בשמש בין קנים", "Smiling in the sun among reeds"],
      ["photos/nature-tree.jpg", "ישיבה על גזע עץ באור וצל", "Sitting on a tree trunk in dappled light"]] },
    { id: "pilates", door: "women", name: { he: "סטודיו פילאטיס", en: "Pilates studio" }, photos: [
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
  ]
};
