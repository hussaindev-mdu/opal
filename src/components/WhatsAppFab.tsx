import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/site'

export default function WhatsAppFab() {
  return (
    <a
      href={whatsappLink('Hello OPAL Scales, I would like to enquire about your weighing products.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with OPAL Scales on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform duration-200 hover:scale-105 focus-visible:scale-105 motion-reduce:transition-none md:bottom-7 md:right-7"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  )
}
