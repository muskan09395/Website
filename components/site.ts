// Contact details and service copy live here. Edit once, updates everywhere.
export const contact = {
  whatsapp: '916396742808',
  phone: '+91 6396742808',
  email: 'muskkaang@gmail.com',
  instagram: 'houseofmysteriess',
};

export type IconName = 'chart' | 'career' | 'heart' | 'star' | 'whatsapp' | 'mail' | 'instagram';

export const services: {
  id: string;
  icon: IconName;
  name: string;
  short: [string, string];
  text: string;
  asks: string[];
}[] = [
  {
    id: 'birth-chart',
    icon: 'chart',
    name: 'Birth Chart Reading',
    short: ['Birth Chart', 'Reading'],
    text: 'Your birth chart is the sky at the moment you arrived. Muskan reads its houses, planets and placements with you, so you can see your strengths, your challenges and the patterns you keep meeting.',
    asks: ['What are my natural strengths?', 'Why does this pattern keep repeating?', 'What phase of life am I in?'],
  },
  {
    id: 'career',
    icon: 'career',
    name: 'Career Guidance',
    short: ['Career', 'Guidance'],
    text: 'For the moments when work feels stuck, or when two paths look equally right. This reading looks at the parts of your chart that speak to work, money and direction.',
    asks: ['Which kind of work suits me?', 'Is this a time to move or to stay?', 'What is holding me back?'],
  },
  {
    id: 'love',
    icon: 'heart',
    name: 'Love & Relationships',
    short: ['Love &', 'Relationships'],
    text: 'How you love, what you look for, and what you bring to a partnership. Come with a question about someone, or simply to understand yourself better in relationships.',
    asks: ['What do I need from a partner?', 'How do our charts sit together?', 'Why do I choose who I choose?'],
  },
  {
    id: 'horoscope',
    icon: 'star',
    name: 'Personalised Horoscope',
    short: ['Personalised', 'Horoscope'],
    text: 'A horoscope written from your own chart rather than your sun sign alone. It looks at what is moving through your placements now, and what to pay attention to next.',
    asks: ['What should I focus on now?', 'What is changing for me?', 'Where do I need patience?'],
  },
];
