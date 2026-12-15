// Noutățile din pagina Media, de la cea mai recentă la cea mai veche, și eticheta fiecărui tip.
import { getCollection } from 'astro:content';
export const tipuriMedia = { smart: 'Noutăți SMART', finantari: 'Noutăți despre finanțări' } as const;
export const getMedia = async () => (await getCollection('media')).sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
