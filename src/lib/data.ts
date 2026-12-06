import { getCollection } from 'astro:content';

export const KATEGORI: Record<string, string> = {
  parenting: 'Parenting',
  komunikasi: 'Komunikasi',
  eq: 'Kecerdasan Emosi',
  nlp: 'NLP',
  neurosains: 'Neurosains',
  'pengembangan-diri': 'Pengembangan Diri',
};

export const tanggal = (d: Date) =>
  d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

export async function getProfil() {
  const [p] = await getCollection('profil');
  if (!p) throw new Error('Profil belum diisi. Buka /keystatic > Profil & Beranda.');
  return p.data;
}

export async function getTulisan() {
  const all = await getCollection('tulisan', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.tanggal.valueOf() - a.data.tanggal.valueOf());
}

export async function getKegiatan() {
  const all = await getCollection('kegiatan');
  return all.sort((a, b) => b.data.tanggal.valueOf() - a.data.tanggal.valueOf());
}

export const paragraf = (s: string) => s.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
