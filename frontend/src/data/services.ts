import type { Copy } from "../i18n/index";

export const email = 'javipazsalinaspinto@gmail.com';
export function getServices(t: Copy) {
  return [
    { id: 'colorimetria', name: t["colorimetria"], photo: 'DSC02503', alt: t.colourPhoto, need: t.colourNeed, description: t.colourWork, benefit: t.colourBenefit, subject: t.colourSubject },
    { id: 'morfologia-estilo', name: t["morfologia-estilo"], photo: 'DSC02649', alt: t.shapePhoto, need: t.shapeNeed, description: t.shapeWork, benefit: t.shapeBenefit, subject: t.shapeSubject },
    { id: 'visajismo', name: t["visajismo"], photo: 'DSC02390', alt: t.facePhoto, need: t.faceNeed, description: t.faceWork, benefit: t.faceBenefit, subject: t.faceSubject },
    { id: 'armario', name: t["armario"], photo: 'DSC02665', alt: t.closetPhoto, need: t.closetNeed, description: t.closetWork, benefit: t.closetBenefit, subject: t.closetSubject },
    { id: 'integral', name: t["integral"], photo: 'DSC02299', alt: t.fullPhoto, need: t.fullNeed, description: t.fullWork, benefit: t.fullBenefit, subject: t.fullSubject },
  ] as const;
}

export const contactLink = (subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

