// The checked-in copies are corrupted; use the original WordPress uploads.
const uploads = 'https://www.superiorsafaris.co.za/wp-content/uploads';

export const imageAssets = {
  '1-scaled.jpg': `${uploads}/2024/03/1-scaled.jpg`,
  '3-scaled.jpg': `${uploads}/2024/03/3-scaled.jpg`,
  '4-1024x683.jpg': `${uploads}/2024/03/4-1024x683.jpg`,
  '5-1024x683.jpg': `${uploads}/2024/03/5-1024x683.jpg`,
  'WhatsApp-Image-2024-03-03-at-10.18.23_2abaf8a3-150x150.jpg': `${uploads}/2024/03/WhatsApp-Image-2024-03-03-at-10.18.23_2abaf8a3-150x150.jpg`,
  'WhatsApp-Image-2024-03-03-at-10.18.23_5d33be47-150x150.jpg': `${uploads}/2024/03/WhatsApp-Image-2024-03-03-at-10.18.23_5d33be47-150x150.jpg`,
  'cropped-cropped-logo-2.png': `${uploads}/2023/11/cropped-cropped-logo-2.png`,
  'image-16.jpeg': `${uploads}/2023/11/image-16.jpeg`,
  'ECJ-PHOTOGRAPHY-91-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-91-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-334-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-334-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-387-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-387-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-405-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-405-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-418-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-418-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-422-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-422-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-444-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-444-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-454-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-454-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-456-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-456-150x150.jpg`,
  'ECJ-PHOTOGRAPHY-461-150x150.jpg': `${uploads}/2023/12/ECJ-PHOTOGRAPHY-461-150x150.jpg`,
  'f95d1bf7-6408-4ed4-a471-9d8b4a843940-768x1024.jpg': `${uploads}/2023/12/f95d1bf7-6408-4ed4-a471-9d8b4a843940-768x1024.jpg`,
  'hunttailoredbanner.jpg': `${uploads}/2023/12/hunttailoredbanner.jpg`,
  'safarisfishing.jpg': `${uploads}/2023/12/safarisfishing.jpg`,
  'superiorspecial-5_thumb.jpg': `${uploads}/2023/12/superiorspecial-5_thumb.jpg`,
  'superior-friday-special.jpg': '/images/superior-friday-special.jpg',
} as const;

export type ImageAssetName = keyof typeof imageAssets;
