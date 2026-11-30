export interface CommonsImageAsset {
  id: string;
  label: string;
  station: string;
  imageSrc: string;
  credit: string;
  sourceUrl: string;
}

export const COMMONS_IMAGE_CATALOG: CommonsImageAsset[] = [
  {
    id: 'aburatsu_station',
    label: 'カープ油津駅',
    station: '油津駅',
    imageSrc: '/assets/commons/aburatsu_station.jpg',
    credit: 'Photo: Sanjo (CC BY-SA 4.0) / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Aburatsu_Station_2018_01.JPG',
  },
  {
    id: 'obi_station',
    label: 'JR日南線 飫肥駅',
    station: '飫肥駅',
    imageSrc: '/assets/commons/obi_station.jpg',
    credit: 'Photo: Tokyo-Good (CC BY-SA 4.0) / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Obi-station-building-2020.jpg',
  },
  {
    id: 'obi_street',
    label: '飫肥城下町 大手門通り',
    station: '飫肥駅',
    imageSrc: '/assets/commons/obi_otemon_street.jpg',
    credit: 'Photo: Naokijp (CC BY-SA 4.0) / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Obi,_Nichinan,_%C5%8Ctemon_Street_02.jpg',
  },
  {
    id: 'obi_castle',
    label: '飫肥城 大手門',
    station: '飫肥駅',
    imageSrc: '/assets/commons/obi_castle_gate.jpg',
    credit: 'Photo: Naokijp (CC BY-SA 4.0) / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Obi,_Nichinan,_%C5%8Ctemon_Gate_of_Obi_Castle_02.jpg',
  },
  {
    id: 'horikawa_canal',
    label: '油津 堀川運河・堀川橋',
    station: '油津駅',
    imageSrc: '/assets/commons/horikawa_canal_bridge.jpg',
    credit: 'Photo: Sanjo (Public Domain) / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Horikawa_canal_horikawa_bridge.jpg',
  },
  {
    id: 'yumemi_bridge',
    label: '堀川運河 夢見橋',
    station: '油津駅',
    imageSrc: '/assets/commons/nichinan_yumemi_bridge.jpg',
    credit: 'Photo: MaedaAkihiko (CC BY-SA 4.0) / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nichinan_Yumemi-bridge.jpg',
  },
  {
    id: 'nichinan_train',
    label: 'JR日南線 キハ40',
    station: '日南駅',
    imageSrc: '/assets/commons/nichinan_line_kiha40.jpg',
    credit: 'Photo: Takeshi Aida (CC BY-SA 2.0) / Wikimedia Commons',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:JR_%E3%82%AD%E3%83%8F40_%E6%97%A5%E5%8D%97%E7%B7%9A,_%E5%AE%AE%E5%B4%8E-%E5%8D%97%E5%AE%AE%E5%B4%8E_(20250131b)_(54549670650).jpg',
  },
  {
    id: 'nichinan_coast',
    label: '日南海岸・鬼の洗濯板',
    station: '伊比井駅',
    imageSrc: '/assets/commons/nichinan_coastline.jpg',
    credit: 'Photo: STA3816 (CC BY-SA 3.0) / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nichinan_coastline.jpg',
  },
  {
    id: 'udo_jingu',
    label: '鵜戸神宮',
    station: '伊比井駅',
    imageSrc: '/assets/commons/udo_jingu.jpg',
    credit: 'Photo: iwaseta (CC BY-SA 3.0) / Wikimedia Commons',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:%E9%B5%9C%E6%88%B8%E7%A5%9E%E5%AE%AE_-_panoramio.jpg',
  },
  {
    id: 'chicken_nanban',
    label: '宮崎名物 チキン南蛮',
    station: '飫肥駅',
    imageSrc: '/assets/commons/chicken_nanban.jpg',
    credit: 'Photo: Syced (CC0) / Wikimedia Commons',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E4%BA%AC%E3%81%AE%E5%AE%AE%E5%B4%8E%E6%96%99%E7%90%86%E5%B0%82%E9%96%80%E5%BA%97%E3%81%A7%E3%83%81%E3%82%AD%E3%83%B3%E5%8D%97%E8%9B%AE.jpg',
  },
  {
    id: 'cream_soda',
    label: 'メロンクリームソーダ',
    station: '日南駅',
    imageSrc: '/assets/commons/cream_soda.jpg',
    credit: 'Photo: Manabu Itoh (CC BY-SA 2.0) / Wikimedia Commons',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:%E3%82%AF%E3%83%AA%E3%83%BC%E3%83%A0%E3%82%BD%E3%83%BC%E3%83%80%E3%81%A7%E4%B9%BE%E6%9D%AF_(6950384038).jpg',
  },
  {
    id: 'shaved_ice',
    label: 'ひんやりかき氷',
    station: '日南駅',
    imageSrc: '/assets/commons/shaved_ice.jpg',
    credit: 'Photo: Andy Li (CC0) / Wikimedia Commons',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Kakig%C5%8Dri_in_Brighton_and_Hove_Japanese_Club_Open_Day_2023.jpg',
  },
];

export const COMMONS_IMAGE_MAP: Record<string, CommonsImageAsset> = Object.fromEntries(
  COMMONS_IMAGE_CATALOG.map((item) => [item.id, item])
);
