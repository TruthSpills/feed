/* Shared Thai phrase data: used by the phrasebook, the home-screen daily phrase and the calendar reminders. */
var CONTENT = {
  categories: {
    "basics": ["Basics", ["hello", "thanks", "goodbye", "excuse-me", "dont-understand", "speak-slowly", "help"]],
    "food": ["Food & drink", ["water", "order-this", "menu", "no-spice", "bill"]],
    "market": ["Shopping", ["how-much", "too-expensive", "card"]],
    "getting-around": ["Getting around", ["go-here", "toilet", "far", "turn-left", "turn-right"]]
  },
  phrases: {
    "hello": {"english": "Hello", "ka": "สวัสดีค่ะ", "krub": "สวัสดีครับ", "reading": "sa-wat-dee"},
    "thanks": {"english": "Thank you", "ka": "ขอบคุณค่ะ", "krub": "ขอบคุณครับ", "reading": "khop-khun"},
    "goodbye": {"english": "I’m off now. Bye!", "ka": "ไปก่อนนะคะ", "krub": "ไปก่อนนะครับ", "reading": "pai kon na"},
    "excuse-me": {"english": "Excuse me", "ka": "ขอโทษค่ะ", "krub": "ขอโทษครับ", "reading": "kho-thot"},
    "dont-understand": {"english": "I don’t understand", "ka": "ไม่เข้าใจค่ะ", "krub": "ไม่เข้าใจครับ", "reading": "mai khao-jai"},
    "speak-slowly": {"english": "Could you speak slowly?", "ka": "พูดช้า ๆ ได้ไหมคะ", "krub": "พูดช้า ๆ ได้ไหมครับ", "reading": "phuut chaa chaa dai mai"},
    "water": {"english": "One bottle of plain water, please", "ka": "ขอน้ำเปล่าหนึ่งขวดค่ะ", "krub": "ขอน้ำเปล่าหนึ่งขวดครับ", "reading": "kho nam plao nueng khuat"},
    "order-this": {"english": "I’ll have this, please", "ka": "เอาอันนี้ค่ะ", "krub": "เอาอันนี้ครับ", "reading": "ao an nee"},
    "bill": {"english": "The bill, please", "ka": "เช็กบิลด้วยค่ะ", "krub": "เช็กบิลด้วยครับ", "reading": "chek bin duai"},
    "how-much": {"english": "How much is this?", "ka": "อันนี้เท่าไหร่คะ", "krub": "อันนี้เท่าไหร่ครับ", "reading": "an nee thao-rai"},
    "too-expensive": {"english": "It’s too expensive", "ka": "แพงไปค่ะ", "krub": "แพงไปครับ", "reading": "phaeng pai"},
    "card": {"english": "Can I pay by card?", "ka": "จ่ายด้วยบัตรได้ไหมคะ", "krub": "จ่ายด้วยบัตรได้ไหมครับ", "reading": "jai duai bat dai mai"},
    "toilet": {"english": "Where’s the toilet?", "ka": "ห้องน้ำอยู่ที่ไหนคะ", "krub": "ห้องน้ำอยู่ที่ไหนครับ", "reading": "hong-nam yoo thee nai"},
    "far": {"english": "Is it far?", "ka": "ไกลไหมคะ", "krub": "ไกลไหมครับ", "reading": "klai mai"},
    "go-here": {"english": "Can you take me here?", "ka": "ไปที่นี่ได้ไหมคะ", "krub": "ไปที่นี่ได้ไหมครับ", "reading": "pai thee nee dai mai"},
    "no-spice": {"english": "No chilli, please", "ka": "ไม่ใส่พริกค่ะ", "krub": "ไม่ใส่พริกครับ", "reading": "mai sai phrik"},
    "menu": {"english": "Could I have a menu?", "ka": "ขอเมนูหน่อยได้ไหมคะ", "krub": "ขอเมนูหน่อยได้ไหมครับ", "reading": "kho may-noo noi dai mai"},
    "turn-left": {"english": "Turn left, please", "ka": "เลี้ยวซ้ายค่ะ", "krub": "เลี้ยวซ้ายครับ", "reading": "liao sai"},
    "turn-right": {"english": "Turn right, please", "ka": "เลี้ยวขวาค่ะ", "krub": "เลี้ยวขวาครับ", "reading": "liao khwaa"},
    "help": {"english": "Could you help me?", "ka": "ช่วยหน่อยได้ไหมคะ", "krub": "ช่วยหน่อยได้ไหมครับ", "reading": "chuai noi dai mai"}
  },
  prices: [
    [20, "ยี่สิบบาท", [12, 200]],
    [45, "สี่สิบห้าบาท", [54, 450]],
    [90, "เก้าสิบบาท", [19, 900]],
    [150, "หนึ่งร้อยห้าสิบบาท", [105, 510]],
    [375, "สามร้อยเจ็ดสิบห้าบาท", [357, 735]],
    [500, "ห้าร้อยบาท", [50, 1500]],
    [650, "หกร้อยห้าสิบบาท", [560, 615]],
    [1200, "หนึ่งพันสองร้อยบาท", [1020, 2100]]
  ]
};
