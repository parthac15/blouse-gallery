const WhatsAppOrderButton = ({ blouse, className = '' }) => {
  const message = `Hi! I'm interested in ordering the ${blouse.name} (${blouse.category}) for ${blouse.price}. Can you provide more details about availability and customization options?`
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center bg-green-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-green-600 transition-colors ${className}`}
    >
      <span className="mr-2">📱</span>
      Order via WhatsApp
    </a>
  )
}

export default WhatsAppOrderButton