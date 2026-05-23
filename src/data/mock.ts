import { CandidateProfile, FirmProfile, MatchScore, Project } from '../types';

export const mockCandidates: CandidateProfile[] = [
  {
    id: "c1",
    name: "Ayşe Yılmaz",
    email: "ayse@example.com",
    status: "ready",
    avatar: "https://i.pravatar.cc/150?u=ayse",
    socialAnalysis: {
      summary: "Aktif, yenilikçi ve sürdürülebilirlik odaklı paylaşımlar yapıyor. İletişimi kuvvetli ve vizyoner.",
      traits: ["Dışa Dönük", "Yaratıcı", "Lider Ruhlu"],
      communicationStyle: "Görsel ve İlham Verici",
      interests: ["Sürdürülebilir Mimari", "Biyofilik Tasarım", "Kentsel Dönüşüm"]
    },
    tests: {
      iqScore: 118,
      characterProfile: "ENFJ",
      psychologicalTraits: ["Empatik", "Baskı Altında Sakin", "Detaycı"],
      expertiseScore: 88,
    },
    skills: {
      software: [
        { name: "Revit", score: 90 },
        { name: "AutoCAD", score: 95 },
        { name: "Rhino", score: 75 },
        { name: "Lumion", score: 85 }
      ],
      strengths: ["BIM Koordinasyonu", "Konsept Tasarım", "Müşteri İletişimi"],
      weaknesses: ["Parametrik Tasarım (Grasshopper)", "Statik Hesaplamalar"]
    },
    preferences: {
      disciplines: ["Konut Projeleri", "Ticari Alanlar"],
      workStyles: ["Tam Zamanlı", "Hibrit"],
      comfortZones: ["Açık Ofis", "Takım Çalışması"],
      ideals: ["Ekolojik ayak izini azaltan tasarımlar yapmak"],
      expectations: ["Sürekli gelişim sağlayan eğitim destekleri", "Esnek mesai"],
      eventParticipation: true
    }
  }
];

export const mockFirms: FirmProfile[] = [
  {
    id: "f1",
    name: "Studio X Mimarlık",
    description: "Yenilikçi ve sürdürülebilir mimari çözümler üreten, ödüllü bir tasarım ofisi.",
    logo: "https://ui-avatars.com/api/?name=Studio+X&background=0D8ABC&color=fff",
    culture: {
      workStyle: "Hibrit, Esnek Saatler, Proje Odaklı",
      intolerances: ["Mikro Yönetim", "Sorumluluktan Kaçma", "Dar Görüşlülük"],
      teamStructure: "Yatay Hiyerarşi, Çapraz Disiplinli Takımlar",
      values: ["Sürdürülebilirlik", "İnovasyon", "Estetik ve Fonksiyon"]
    },
    lookingFor: {
      disciplines: ["Konut", "Karma Kullanım", "Sürdürülebilirlik"],
      software: ["Revit", "Rhino", "Lumion"],
      workStyles: ["Tam Zamanlı", "Proje Bazlı"]
    }
  },
  {
    id: "f2",
    name: "BetonArt Tasarım",
    description: "Brütalist ve modern endüstriyel tasarımlar konusunda uzmanlaşmış butik ofis.",
    logo: "https://ui-avatars.com/api/?name=Beton+Art&background=333&color=fff",
    culture: {
      workStyle: "Ofis İçi, Yoğun Tempoda Tam Zamanlı",
      intolerances: ["Teslim Tarihlerinin Geçikmesi", "Düzensiz Çalışma"],
      teamStructure: "Güçlü Liderlik, Net Hiyerarşi",
      values: ["Disiplin", "Uygulanabilirlik", "Malzeme Kusursuzluğu"]
    },
    lookingFor: {
      disciplines: ["Endüstriyel", "Ticari"],
      software: ["AutoCAD", "SketchUp", "V-Ray"],
      workStyles: ["Tam Zamanlı"]
    }
  }
];

export const mockMatches: MatchScore[] = [
  {
    firmId: "f1",
    candidateId: "c1",
    overallFit: 92,
    cultureFit: 95,
    skillFit: 88,
    psychologicalFit: 94,
    insights: [
      "Adayın sürdürülebilirlik vizyonu, ofisin temel değerleri ile %100 örtüşüyor.",
      "ENFJ karakter yapısı, yatay hiyerarşi ve takım çalışması dinamiklerine çok uygun.",
      "Revit ve Lumion yetkinlikleri ofisin aradığı kilit programlarla uyuşuyor.",
      "Adayın 'Mikro Yönetim' sevmeyen yapısı, ofisin delegasyon kültürüyle uyumlu."
    ]
  },
  {
    firmId: "f2",
    candidateId: "c1",
    overallFit: 45,
    cultureFit: 30,
    skillFit: 70,
    psychologicalFit: 40,
    insights: [
      "Adayın aradığı 'Esnek Saatler' ve 'Hibrit' çalışma beklentisi ofisin katı kültürüyle çatışıyor.",
      "Aday yatay hiyerarşi severken, ofis katı hiyerarşi uyguluyor.",
      "Adayın tasarım dili daha sürdürülebilir/biyofilik iken, ofis brütalist çalışıyor."
    ]
  }
];

export const mockProjects: Project[] = [
  {
    id: "p1",
    title: "Eko-Kule: Geleceğin Çalışma Alanı",
    architectName: "Ayşe Yılmaz",
    avatar: "https://i.pravatar.cc/150?u=ayse",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070",
    scale: "Büyük",
    discipline: "Ticari",
    software: ["Revit", "Lumion", "Rhino"],
    sustainabilityScore: 92,
    level: "Junior",
    likes: 342,
    featured: true
  },
  {
    id: "p2",
    title: "Kırsal İnziva: Biyofilik Pasif Ev",
    architectName: "Caner Demir",
    avatar: "https://i.pravatar.cc/150?u=caner",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2075",
    scale: "Küçük",
    discipline: "Konut",
    software: ["AutoCAD", "SketchUp"],
    sustainabilityScore: 85,
    level: "Öğrenci",
    likes: 124
  },
  {
    id: "p3",
    title: "Olimpik Spor Kompleksi",
    architectName: "Studio X",
    avatar: "https://ui-avatars.com/api/?name=Studio+X&background=0D8ABC&color=fff",
    image: "https://images.unsplash.com/photo-1542144582-1ba004464ff8?auto=format&fit=crop&q=80&w=2048",
    scale: "Master Plan",
    discipline: "Kamusal",
    software: ["Revit", "3ds Max", "Grasshopper"],
    sustainabilityScore: 78,
    level: "Profesyonel",
    likes: 567
  }
];
