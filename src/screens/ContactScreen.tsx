import LienHeView from '@/views/web/LienHeView';
import MLienHeView from '@/views/mob/MLienHeView';
import { TEL, ZALO } from '@/lib/data';
import type { ContactItem } from '@/components/ContactCard';

const MAP = 'https://maps.app.goo.gl/7j8eoVuhq3MCX4qh8';

const cards = (daysLabel: string): ContactItem[] => [
  { icon: 'pin', k: 'ĐỊA CHỈ', v: '720/98/10E Lạc Long Quân', sub: 'Phường Tân Hòa, TP. Hồ Chí Minh', cta: 'Xem bản đồ', href: MAP, target: '_blank', oneLine: true },
  { icon: 'phone', k: 'HOTLINE', v: '0834 777 123', sub: 'Tư vấn chọn đàn, đặt hàng', cta: 'Gọi ngay', href: TEL, target: '_self' },
  { icon: 'chat', k: 'ZALO', v: 'Chat tư vấn', sub: 'Nhắn tin trực tiếp với shop', cta: 'Nhắn Zalo', href: ZALO, target: '_blank' },
  { icon: 'clock', k: 'GIỜ MỞ CỬA', v: '9:00 – 21:00', sub: daysLabel },
];

export default function ContactScreen() {
  return (
    <>
      <div className="v-web">
        <LienHeView vm={{ cards: cards('Tất cả các ngày trong tuần') }} />
      </div>
      <div className="v-mob">
        <MLienHeView vm={{ cards: cards('Tất cả các ngày') }} />
      </div>
    </>
  );
}
