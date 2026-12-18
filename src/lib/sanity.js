import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

// Cliente de Sanity (blog de Lucía). Los posts se leen en el build:
// cada vez que Lucía publica, Vercel vuelve a generar el sitio.
export const sanityClient = createClient({
  projectId: 'gt2hwif0',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})

const builder = createImageUrlBuilder(sanityClient)

export function urlFor(source) {
  return builder.image(source)
}
