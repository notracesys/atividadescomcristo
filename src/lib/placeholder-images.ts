
import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// Garante que PlaceHolderImages sempre seja um array, mesmo que o JSON falhe ou mude de formato
export const PlaceHolderImages: ImagePlaceholder[] = data?.placeholderImages || [];
