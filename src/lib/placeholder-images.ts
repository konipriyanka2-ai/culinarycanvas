import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const allImages: ImagePlaceholder[] = data.placeholderImages;

export const PlaceHolderImages = new Map<string, ImagePlaceholder>(
    allImages.map(img => [img.id, img])
);
