export interface CategoryData {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  productCount: number;
}

export const categoriesData: CategoryData[] = [
  {
    id: '1',
    name: 'İnşaat Malzemeleri',
    slug: 'insaat-malzemeleri',
    description: 'Çimento, kum, çakıl, tuğla ve tüm inşaat malzemeleri',
    icon: 'ri-building-line',
    color: '#F59E0B',
    productCount: 15,
  },
  {
    id: '2',
    name: 'Hırdavat',
    slug: 'hirdavat',
    description: 'Vida, somun, cıvata, zincir ve tüm hırdavat ürünleri',
    icon: 'ri-tools-line',
    color: '#3B82F6',
    productCount: 20,
  },
  {
    id: '3',
    name: 'Nalburiye',
    slug: 'nalburiye',
    description: 'El aletleri, kapı-pencere aksesuarları ve nalburiye ürünleri',
    icon: 'ri-hammer-line',
    color: '#10B981',
    productCount: 18,
  },
  {
    id: '4',
    name: 'Boya',
    slug: 'boya',
    description: 'İç ve dış cephe boyaları, astar, vernik ve boya malzemeleri',
    icon: 'ri-brush-line',
    color: '#EF4444',
    productCount: 12,
  },
  {
    id: '5',
    name: 'Tesisat',
    slug: 'tesisat',
    description: 'PPR boru, vana, batarya ve tüm tesisat malzemeleri',
    icon: 'ri-water-flash-line',
    color: '#06B6D4',
    productCount: 14,
  },
  {
    id: '6',
    name: 'Elektrik',
    slug: 'elektrik',
    description: 'Kablo, sigorta, priz, anahtar ve LED aydınlatma ürünleri',
    icon: 'ri-flashlight-line',
    color: '#F97316',
    productCount: 16,
  },
  {
    id: '7',
    name: 'Boya Fırçaları',
    slug: 'boya-fircalari',
    description: 'Profesyonel boya fırçaları, rulolar ve boya aksesuarları',
    icon: 'ri-paint-brush-line',
    color: '#8B5CF6',
    productCount: 8,
  },
];
