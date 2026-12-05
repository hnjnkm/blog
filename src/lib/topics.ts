import { localePath, type Locale } from './locales';

export const topics = {
  books: { ko: '도서', en: 'Books', ja: '本', es: 'Libros', 'zh-cn': '书籍' },
  'cinema-parking': { ko: '영화관 주차', en: 'Cinema parking', ja: '映画館の駐車場', es: 'Aparcamiento de cines', 'zh-cn': '影院停车' },
  'home-heating': { ko: '난방비', en: 'Home heating', ja: '暖房費', es: 'Calefacción', 'zh-cn': '家庭供暖' },
  'window-condensation': { ko: '창문 결로', en: 'Window condensation', ja: '窓の結露', es: 'Condensación en ventanas', 'zh-cn': '窗户结露' },
  'appliance-rebate': { ko: '고효율 가전 환급', en: 'Appliance rebates', ja: '省エネ家電補助', es: 'Ayudas para electrodomésticos', 'zh-cn': '节能家电补贴' },
  'long-term-care': { ko: '장기요양', en: 'Long-term care', ja: '長期介護', es: 'Cuidados de larga duración', 'zh-cn': '长期护理' },
  'bambu-lab-a1': { ko: '뱀부랩', en: 'Bambu Lab', ja: 'Bambu Lab', es: 'Bambu Lab', 'zh-cn': 'Bambu Lab' },
  chatgpt: { ko: 'ChatGPT', en: 'ChatGPT', ja: 'ChatGPT', es: 'ChatGPT', 'zh-cn': 'ChatGPT' },
  higgsfield: { ko: 'Higgsfield', en: 'Higgsfield', ja: 'Higgsfield', es: 'Higgsfield', 'zh-cn': 'Higgsfield' },
  suno: { ko: 'Suno', en: 'Suno', ja: 'Suno', es: 'Suno', 'zh-cn': 'Suno' },
  'desk-lamps': { ko: '책상 조명', en: 'Desk lamps', ja: 'デスクライト', es: 'Lámparas de escritorio', 'zh-cn': '桌面台灯' },
  humidifiers: { ko: '가습기', en: 'Humidifiers', ja: '加湿器', es: 'Humidificadores', 'zh-cn': '加湿器' },
  'energy-voucher': { ko: '에너지바우처', en: 'Energy voucher', ja: 'エネルギーバウチャー', es: 'Bono energético', 'zh-cn': '能源补助券' },
} satisfies Record<string, Record<Locale, string>>;

export type Topic = keyof typeof topics;

export function topicPath(topic: Topic, locale: Locale) {
  return localePath(locale, `/topics/${topic}/`);
}
