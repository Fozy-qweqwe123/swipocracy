import type { EndingDefinition, MeterState } from '../engine/types';
import { assetUrl } from '../utils/assetUrl';

export const ENDINGS: Record<string, EndingDefinition> = {
  public_min: {
    id: 'public_min',
    title: 'Отмена в прямом эфире',
    stamp: 'ОТМЕНЁН',
    meter: 'public',
    edge: 'low',
    accentHex: '#3BE08A',
    artUrl: assetUrl('sprites/endings/ending_public_min.jpg'),
    epitaph:
      'Миллион человек выходят на площадь с плакатами-мемами. Ваше «извинительное видео в сером свитере» бьёт мировой рекорд дизлайков, а толпа провожает вас прямо до эконом-класса рейса в никуда.'
  },
  public_max: {
    id: 'public_max',
    title: 'Залюблен до мавзолея',
    stamp: 'КУЛЬТ',
    meter: 'public',
    edge: 'high',
    accentHex: '#3BE08A',
    artUrl: assetUrl('sprites/endings/ending_public_max.jpg'),
    epitaph:
      'Ваш культ личности выходит из-под контроля. Фанаты объявляют вас «Живым Святым», запечатывают в хрустальной студии для круглосуточных стримов и передают реальную власть «Совету Фан-Клуба».'
  },
  economy_min: {
    id: 'economy_min',
    title: 'С молотка за $1',
    stamp: 'ДЕФОЛТ',
    meter: 'economy',
    edge: 'low',
    accentHex: '#F5B82E',
    artUrl: assetUrl('sprites/endings/ending_economy_min.jpg'),
    epitaph:
      'Суверенный дефолт и гиперинфляция — на банкнотах печатают QR-код актуального курса. Консорциум корпораций выкупает страну целиком, а вас увольняют автоматическим письмом от HR «в связи с оптимизацией».'
  },
  economy_max: {
    id: 'economy_max',
    title: 'Золотой парашют',
    stamp: 'ВЫКУПЛЕН',
    meter: 'economy',
    edge: 'high',
    accentHex: '#F5B82E',
    artUrl: assetUrl('sprites/endings/ending_economy_max.jpg'),
    epitaph:
      'Страна стала настолько прибыльной корпорацией, что Совет директоров олигархов и банков признаёт вас «немасштабируемым CEO». Вас отправляют на почётную пенсию — на остров без Wi-Fi и права голоса.'
  },
  security_min: {
    id: 'security_min',
    title: 'Республика ЧВК',
    stamp: 'ХАОС',
    meter: 'security',
    edge: 'low',
    accentHex: '#FF4D6A',
    artUrl: assetUrl('sprites/endings/ending_security_min.jpg'),
    epitaph:
      'Полиция ушла на удалёнку, армия — во фриланс. Районы делят частные охранники и курьеры доставки. Вы бежите из дворца на арендованном электросамокате, но у него садится батарея в красной зоне.'
  },
  security_max: {
    id: 'security_max',
    title: 'Лебединое озеро в 4K',
    stamp: 'ХУНТА',
    meter: 'security',
    edge: 'high',
    accentHex: '#FF4D6A',
    artUrl: assetUrl('sprites/endings/ending_security_max.jpg'),
    epitaph:
      'Генерал Громов вежливо кладёт перед вами красную папку и сообщает, что «ради вашей безопасности» вы переведены в санаторий закрытого типа. Во всех вертикальных роликах страны крутится пиксельный балет.'
  },
  tech_min: {
    id: 'tech_min',
    title: 'Великий Блэкаут',
    stamp: 'ОФФЛАЙН',
    meter: 'tech',
    edge: 'low',
    accentHex: '#42C5FF',
    artUrl: assetUrl('sprites/endings/ending_tech_min.jpg'),
    epitaph:
      'Облака отключены, спутники молчат, карты превратились в пластик, мессенджеры мертвы. Взбешённая страна свергает вас — причём новость об отставке приносят бумажной телеграммой с опозданием на три дня.'
  },
  tech_max: {
    id: 'tech_max',
    title: 'Замещён патчем v2.0',
    stamp: 'ЗАМЕНЁН',
    meter: 'tech',
    edge: 'high',
    accentHex: '#42C5FF',
    artUrl: assetUrl('sprites/endings/ending_tech_max.jpg'),
    epitaph:
      'Государственная нейросеть признала человеческий фактор «устаревшим legacy-кодом» и тихо заменила вас вашим же идеальным дипфейком. Никто не заметил подмены — более того, у дипфейка рейтинг выше.'
  },
  secret_mars_escape: {
    id: 'secret_mars_escape',
    title: 'Побег на Марс',
    stamp: 'МАРС',
    isSecret: true,
    isVictory: true,
    accentHex: '#FB923C',
    artUrl: assetUrl('sprites/endings/ending_secret_mars_escape.jpg'),
    epitaph:
      'Вместо отставки вы сели в серебристую ракету вместе с Маркусом Иксом и оставили Землю доделывать патч самостоятельно. Связь ловит плохо, зато налогов нет.'
  },
  secret_ai_avatar: {
    id: 'secret_ai_avatar',
    title: 'Вечный цифровой аватар',
    stamp: 'АВАТАР',
    isSecret: true,
    isVictory: true,
    accentHex: '#42C5FF',
    artUrl: assetUrl('sprites/endings/ending_secret_ai_avatar.jpg'),
    epitaph:
      'Ваше сознание загрузили в правительственное облако. Вы правите республикой в 120 FPS, не спите и подписываете бюджеты за 0.004 секунды.'
  },
  victory_summit: {
    id: 'victory_summit',
    title: 'Триумф Саммита 2035',
    stamp: 'ЛЕГЕНДА',
    isVictory: true,
    isSecret: true,
    accentHex: '#3BE08A',
    artUrl: assetUrl('sprites/endings/ending_victory_summit.jpg'),
    epitaph:
      'Вы прошли все пять бурных эпох и вошли в историю как единственный лидер, переживший тарифные войны, хайп и восстание нейросетей без единого свержения!'
  },
  war_victory: {
    id: 'war_victory',
    title: 'Триумфатор пролива',
    stamp: 'ТРИУМФ',
    isSecret: true,
    isVictory: true,
    accentHex: '#E6B85C',
    artUrl: assetUrl('sprites/endings/ending_war_victory.jpg'),
    epitaph:
      'Кампания за Спорный Пролив завершена блестящей победой. Соседи подписали мирный договор на ваших условиях, флот контролирует морские пути, а в столице гремит салют и запускают мем-почтовые марки.'
  },
  war_defeat: {
    id: 'war_defeat',
    title: 'Мир под диктовку',
    stamp: 'КАПИТУЛЯЦИЯ',
    isSecret: true,
    isVictory: false,
    accentHex: '#E5536A',
    artUrl: assetUrl('sprites/endings/ending_war_defeat.jpg'),
    epitaph:
      'Фронт истощён, дроны кончились раньше бюджета, и вам приходится подписывать перемирие на чужих условиях. В учебниках это вежливо назовут «тактическим пересмотром горизонтов», но кресло вам уже не вернут.'
  },
  union_federation: {
    id: 'union_federation',
    title: 'Архитектор Большого Союза',
    stamp: 'СОЮЗ',
    isSecret: true,
    isVictory: true,
    accentHex: '#3BE08A',
    artUrl: assetUrl('sprites/endings/ending_union_federation.jpg'),
    epitaph:
      'Вместо войн и тарифов вы объединили Степной Союз, Порто-Норд и Горную Республику в крупнейшую федерацию региона. Единая валюта, открытые границы и ни одной таможенной очереди — история аплодирует стоя.'
  }
};

export function generateEpochTitle(turns: number, meters: MeterState): string {
  if (turns >= 48) return 'Бессмертный реформатор';
  if (meters.tech >= 75) return 'Архитектор алгоритма';
  if (meters.economy >= 75) return 'Олигарх-визионер';
  if (meters.public >= 75) return 'Король мемов';
  if (meters.security >= 75) return 'Железный маршал';
  if (turns < 10) return 'Мимолётный инфоповод';
  if (turns < 24) return 'Кризис-менеджер на час';
  return 'Мастер баланса в шторме';
}
