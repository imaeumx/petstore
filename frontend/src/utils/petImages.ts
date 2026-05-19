import { Pet } from '../services/petService'

const imageByType: Record<string, string> = {
  dogs: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80',
  cats: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80',
  birds: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=900&q=80',
  reptiles: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?auto=format&fit=crop&w=900&q=80',
  fishes: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=900&q=80',
}

export const fallbackPetImage =
  'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80'

export function getPetImage(pet: Pet) {
  const savedImage = pet.image_url || ''

  if (savedImage && !savedImage.includes('placeholder.com')) {
    return savedImage
  }

  return imageByType[pet.type?.toLowerCase()] || fallbackPetImage
}

export function formatPetType(type?: string) {
  if (!type) return 'Unknown'
  return type.charAt(0).toUpperCase() + type.slice(1)
}
