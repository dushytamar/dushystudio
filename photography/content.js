/* ============================================================
   כל מה שמשנים באתר נמצא בקובץ הזה.
   ============================================================ */
window.SITE = {
  // מספר וואטסאפ בפורמט בינלאומי, ספרות בלבד. לדוגמה: "972501234567"
  // כל עוד השדה ריק, הטופס מעתיק את ההודעה ופותח שיחה באינסטגרם.
  whatsapp: "",
  instagram: "dushyphotography",
  etsy: "https://www.etsy.com/shop/DushyStudio",

  categories: [
    { id: "people", name: "זוגות ואנשים" },
    { id: "stay",   name: "צימרים ומלונות" },
    { id: "biz",    name: "תוכן לעסקים" }
  ],

  // התמונות: שמים קובץ בתיקייה photos ומחליפים כאן את השם.
  // tall: true = תמונה לאורך.  strip: true = מופיעה גם בסרט הפילם שבראש העמוד.
  photos: [
    { src: "photos/beach.svg",    cat: "people", alt: "זוג על החוף בשקיעה", strip: true },
    { src: "photos/hug.svg",      cat: "people", alt: "זוג מחובק מתחת לירח", tall: true },
    { src: "photos/cabin.svg",    cat: "stay",   alt: "צימר עץ עם ג'קוזי מול ההרים", strip: true },
    { src: "photos/cafe.svg",     cat: "biz",    alt: "כוס קפה על דלפק בית קפה", tall: true },
    { src: "photos/pool.svg",     cat: "stay",   alt: "בריכה ומיטת שיזוף ממבט על", tall: true },
    { src: "photos/room.svg",     cat: "stay",   alt: "חדר שינה עם חלון לנוף" },
    { src: "photos/field.svg",    cat: "people", alt: "הליכה בשדה פרחים", strip: true },
    { src: "photos/pilates.svg",  cat: "biz",    alt: "סטודיו לפילאטיס" },
    { src: "photos/ceramics.svg", cat: "biz",    alt: "כלי קרמיקה על מדף", strip: true }
  ],

  // הפריסטים למכירה. כשיש קישור לרכישה שמים אותו ב-buy, וכפתור הקנייה מופיע לבד.
  // film = הצבעים שהכרטיס מדגים: noon / sunset / sea / bw
  presets: [
    { film: "noon",   name: "צהריים",   text: "חם, רווי וחד. לאור יום חזק.", price: "", buy: "" },
    { film: "sunset", name: "שקיעה",    text: "כתום וורוד רך. לשעת זהב.",    price: "", buy: "" },
    { film: "sea",    name: "ים",       text: "טורקיז נקי וצללים קרירים.",   price: "", buy: "" },
    { film: "bw",     name: "שחור לבן", text: "ניגודיות גבוהה, בלי צבע.",    price: "", buy: "" }
  ]
};
