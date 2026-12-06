import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tulisan = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/tulisan' }),
  schema: ({ image }) =>
    z.object({
      judul: z.string(),
      tanggal: z.coerce.date(),
      kategori: z.string().default('pengembangan-diri'),
      ringkasan: z.string().optional().default(''),
      sampul: image().optional().nullable(),
      draft: z.boolean().optional().default(false),
    }),
});

const kegiatan = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/kegiatan' }),
  schema: ({ image }) =>
    z.object({
      judul: z.string(),
      tanggal: z.coerce.date(),
      lokasi: z.string().optional().default(''),
      penyelenggara: z.string().optional().default(''),
      deskripsi: z.string().optional().default(''),
      foto: z.array(z.object({ gambar: image(), keterangan: z.string().optional().default('') })).default([]),
    }),
});

const profil = defineCollection({
  loader: glob({ pattern: 'index.yaml', base: './src/content/profil' }),
  schema: ({ image }) =>
    z.object({
      nama: z.string(),
      gelar: z.string().optional().default(''),
      headline: z.string().optional().default(''),
      intro: z.string().optional().default(''),
      foto: image().optional().nullable(),
      bio: z.string().optional().default(''),
      kredensial: z.array(z.string()).default([]),
      bidang: z.array(z.object({ judul: z.string(), deskripsi: z.string().optional().default('') })).default([]),
      email: z.string().optional().default(''),
      whatsapp: z.string().optional().default(''),
      instagram: z.string().optional().default(''),
      linkedin: z.string().optional().nullable(),
      youtube: z.string().optional().nullable(),
    }),
});

export const collections = { tulisan, kegiatan, profil };
