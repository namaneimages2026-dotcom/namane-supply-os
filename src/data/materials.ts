import { supportedMaterials } from './workflow'

export const materialCatalog = supportedMaterials.map((name) => ({
  name,
  category: name === 'Glass engraving' ? 'engraving' : 'cutting-and-engraving',
}))
