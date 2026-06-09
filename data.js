// File: data.js

/**
 * --- TYPESCRIPT INTERFACES (Reference) ---
 * * type Gender = 'Pria' | 'Wanita' | 'Belum diatur';
 * type UserRole = 'user' | 'guest';
 * * interface UserProfile {
 * id: string;
 * name: string;
 * email: string;
 * phone: string;
 * dob: string;
 * gender: Gender;
 * password?: string;
 * photo?: string;
 * role: UserRole;
 * }
 * * interface UserInteraction {
 * userId: string;
 * propertyId: number;
 * timestamp: number;
 * }
 */

const propertiesData = [
    {
        id: 1,
        title: "Dijual Rumah di Kemang Residence",
        subtitle: "Kemang Dalam, Jakarta Selatan",
        location: "Kemang, Jakarta Selatan",
        priceText: "Rp 11M",
        priceNum: 11000000000,
        type: "rumah",
        specs: "🛏 5 &nbsp; 🛁 6 &nbsp; LT: 316 &nbsp; LB: 470",
        match: "98% Match",
        imgMain: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        imgSubs: [
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&q=80",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80"
        ],
        vibes: ["🚶‍♂️ Stroller Friendly", "🍜 Foodie Haven", "🤫 Introvert Friendly", "🐶 Pet Friendly Area"],
        specsDetail: { land: "316 m2", build: "470 m2", condition: "Brand new / -" },
        roomsDetail: { bed: 5, bath: 6, carport: 3 },
        features: ["Quiet residential neighborhood", "Premium surrounding area", "Spacious family living", "Flood-free", "High privacy"],
        facList: ["🏊‍♂️ Swimming Pool", "⛱ Rooftop", "🛗 Lift"],
        desc: "For sale brand New House at Kemang Residence! Kemang, Jakarta Selatan<br>Dalam Cluster<br>Lingkungan tenang, Jalan lebar",
        isTopMatch: true,
        isRec: false
    },
    {
        id: 2,
        title: "Lebak Bulus House",
        subtitle: "Dijual Rumah Mewah di Lebak Bulus",
        location: "Lebak Bulus, Jakarta Selatan",
        priceText: "Rp 14M",
        priceNum: 14000000000,
        type: "rumah",
        specs: "🛏 4 &nbsp; 🛁 4 &nbsp; LT: 420 &nbsp; LB: 460",
        match: "94% Match",
        imgMain: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
        imgSubs: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80"
        ],
        vibes: ["🌳 Green Area", "🐶 Pet Friendly", "🚗 Easy Access"],
        specsDetail: { land: "420 m2", build: "460 m2", condition: "Brand new" },
        roomsDetail: { bed: 4, bath: 4, carport: 2 },
        features: ["Near MRT Station", "Private pool & garden", "Classic modern design", "Strategic location"],
        facList: ["🏊‍♂️ Swimming Pool", "🌳 Private Garden"],
        desc: "Rumah luas di Lebak Bulus dengan sirkulasi udara sangat baik. Hunian idaman untuk keluarga besar dengan akses cepat ke Stasiun MRT.",
        isTopMatch: true,
        isRec: true
    },
    {
        id: 3,
        title: "Minimalist House at Cilandak",
        subtitle: "Fatmawati, Jakarta Selatan",
        location: "Fatmawati, Jakarta Selatan",
        priceText: "Rp 13M",
        priceNum: 13000000000,
        type: "rumah",
        specs: "🛏 4 &nbsp; 🛁 5 &nbsp; LT: 300 &nbsp; LB: 416",
        match: "88% Match",
        imgMain: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
        imgSubs: [],
        vibes: ["🚶‍♂️ Walkable", "🤫 Quiet Neighborhood"],
        specsDetail: { land: "300 m2", build: "416 m2", condition: "Brand new" },
        roomsDetail: { bed: 4, bath: 5, carport: 2 },
        features: ["Minimalist design", "Close to Citos", "Quiet area"],
        facList: ["🌳 Mini Garden", "👮 24h Security"],
        desc: "Rumah minimalis dengan pencahayaan alami yang luar biasa. Dekat dengan Cilandak Town Square dan Tol.",
        isTopMatch: false,
        isRec: true
    },
    {
        id: 4,
        title: "Apartemen 2BR Full Furnished",
        subtitle: "Kebon Jeruk, Jakarta Barat",
        location: "Kebon Jeruk, Jakarta Barat",
        priceText: "Rp 1.2M",
        priceNum: 1200000000,
        type: "apartemen",
        specs: "🛏 2 &nbsp; 🛁 1 &nbsp; LB: 54 &nbsp; Lantai 12",
        match: "92% Match",
        imgMain: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
        imgSubs: [],
        vibes: ["🏙 City View", "🛒 Supermarket Access", "💼 Work from Home"],
        specsDetail: { land: "-", build: "54 m2", condition: "Full Furnished" },
        roomsDetail: { bed: 2, bath: 1, carport: 1 },
        features: ["City view", "Access to Gym & Pool", "Near Toll Gate"],
        facList: ["🏊‍♂️ Main Pool", "🏋️ Gym", "🛒 Minimarket"],
        desc: "Apartemen 2 Bedroom fully furnished siap huni. Berada di lantai 12 dengan pemandangan kota yang menawan.",
        isTopMatch: false,
        isRec: true
    },
    {
        id: 5,
        title: "Townhouse Modern Kemanggisan",
        subtitle: "Kemanggisan, Jakarta Barat",
        location: "Kemanggisan, Jakarta Barat",
        priceText: "Rp 3.5M",
        priceNum: 3500000000,
        type: "rumah",
        specs: "🛏 3 &nbsp; 🛁 2 &nbsp; LT : 120 &nbsp; LB: 150",
        match: "95% Match",
        imgMain: "https://images.unsplash.com/photo-1512915922686-57c11dde9c6b?w=800&q=80",
        imgSubs: [],
        vibes: ["🎓 Student Area", "🍜 Foodie Haven"],
        specsDetail: { land: "120 m2", build: "150 m2", condition: "Brand New" },
        roomsDetail: { bed: 3, bath: 2, carport: 1 },
        features: ["Near BINUS", "Townhouse Gate", "Modern Concept"],
        facList: ["👮 24h Security Guard", "📹 CCTV"],
        desc: "Townhouse eksklusif di Kemanggisan. Lokasi strategis dekat kampus, aman dan nyaman untuk keluarga muda.",
        isTopMatch: false,
        isRec: false
    },
    {
        id: 6,
        title: "Compact Industrial House",
        subtitle: "Palmerah, Jakarta Barat",
        location: "Palmerah, Jakarta Barat",
        priceText: "Rp 4.2M",
        priceNum: 4200000000,
        type: "rumah",
        specs: "🛏 4 &nbsp; 🛁 3 &nbsp; LT : 150 &nbsp; LB: 200",
        match: "88% Match",
        imgMain: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        imgSubs: [],
        vibes: ["☕ Cafe Vibe", "🤫 Introvert Friendly"],
        specsDetail: { land: "150 m2", build: "200 m2", condition: "Good Condition" },
        roomsDetail: { bed: 4, bath: 3, carport: 2 },
        features: ["Industrial design", "Rooftop area", "Close to Senayan"],
        facList: ["⛱ Private Rooftop", "🌳 Mini Garden"],
        desc: "Rumah konsep industrial yang menawan di Palmerah. Dilengkapi dengan rooftop untuk bersantai sore hari.",
        isTopMatch: false,
        isRec: false
    },
    {
        id: 7,
        title: "Dijual Tanah di Kemang Dalam",
        subtitle: "Kemang, Jakarta Selatan",
        location: "Kemang, Jakarta Selatan",
        priceText: "Rp 13M",
        priceNum: 13000000000,
        type: "tanah",
        specs: "LT : 316",
        match: "70% Match",
        imgMain: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
        imgSubs: [],
        vibes: ["💎 Premium Area", "🤫 Quiet Neighborhood"],
        specsDetail: { land: "316 m2", build: "-", condition: "Tanah Kosong" },
        roomsDetail: { bed: 0, bath: 0, carport: 0 },
        features: ["Premium area", "Ready to build", "Square shape"],
        facList: [],
        desc: "Kavling tanah eksklusif siap bangun di Kemang Dalam. Bentuk tanah kotak sempurna, lingkungan asri dan bebas banjir.",
        isTopMatch: false,
        isRec: false
    }
];