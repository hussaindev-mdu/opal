import WhatsAppIcon from './WhatsAppIcon'
import { whatsappLink } from '../data/site'

export default function WhatsAppFab() {
  return (
    <a
      href={whatsappLink('Hello OPAL Scales, I would like to enquire about your weighing products.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with OPAL Scales on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] ring-1 ring-black/5 transition-transform duration-200 hover:scale-105 focus-visible:scale-105 motion-reduce:transition-none md:bottom-7 md:right-7"
    >
      <WhatsAppIcon size={30} />
    </a>
  )
}
