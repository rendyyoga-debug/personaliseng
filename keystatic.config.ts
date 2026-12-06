import { config, fields, collection, singleton } from '@keystatic/core';

// Di Vercel: isi environment variable PUBLIC_KEYSTATIC_REPO = "username-github/nama-repo"
const repo = import.meta.env.PUBLIC_KEYSTATIC_REPO as `${string}/${string}` | undefined;

export default config({
  storage: import.meta.env.PROD && repo ? { kind: 'github', repo } : { kind: 'local' },
  ui: {
    brand: { name: 'Website Yoga' },
    navigation: {
      Konten: ['tulisan', 'kegiatan'],
      Pengaturan: ['profil'],
    },
  },

  singletons: {
    profil: singleton({
      label: 'Profil & Beranda',
      path: 'src/content/profil/',
      format: { data: 'yaml' },
      schema: {
        nama: fields.text({ label: 'Nama lengkap' }),
        gelar: fields.text({ label: 'Gelar singkat', description: 'Contoh: Certified NLP Trainer · Praktisi EQ' }),
        headline: fields.text({ label: 'Kalimat utama di beranda', multiline: true }),
        intro: fields.text({ label: 'Paragraf pembuka di beranda', multiline: true }),
        foto: fields.image({
          label: 'Foto profil',
          directory: 'src/assets/profil',
          publicPath: '../../assets/profil/',
        }),
        bio: fields.text({ label: 'Bio lengkap (halaman Tentang)', multiline: true, description: 'Pisahkan paragraf dengan baris kosong' }),
        kredensial: fields.array(fields.text({ label: 'Kredensial' }), {
          label: 'Kredensial & peran',
          itemLabel: (p) => p.value,
        }),
        bidang: fields.array(
          fields.object({
            judul: fields.text({ label: 'Judul' }),
            deskripsi: fields.text({ label: 'Deskripsi singkat', multiline: true }),
          }),
          { label: 'Bidang keahlian', itemLabel: (p) => p.fields.judul.value }
        ),
        email: fields.text({ label: 'Email' }),
        whatsapp: fields.text({ label: 'Nomor WhatsApp', description: 'Format 628xxxxxxxxxx, kosongkan jika tidak ingin ditampilkan' }),
        instagram: fields.text({ label: 'Username Instagram (tanpa @)' }),
        linkedin: fields.url({ label: 'URL LinkedIn' }),
        youtube: fields.url({ label: 'URL YouTube' }),
      },
    }),
  },

  collections: {
    tulisan: collection({
      label: 'Tulisan',
      slugField: 'judul',
      path: 'src/content/tulisan/*',
      format: { contentField: 'isi' },
      entryLayout: 'content',
      columns: ['judul', 'tanggal'],
      schema: {
        judul: fields.slug({ name: { label: 'Judul' } }),
        tanggal: fields.date({ label: 'Tanggal terbit', defaultValue: { kind: 'today' } }),
        kategori: fields.select({
          label: 'Kategori',
          options: [
            { label: 'Parenting', value: 'parenting' },
            { label: 'Komunikasi', value: 'komunikasi' },
            { label: 'Kecerdasan Emosi', value: 'eq' },
            { label: 'NLP', value: 'nlp' },
            { label: 'Neurosains', value: 'neurosains' },
            { label: 'Pengembangan Diri', value: 'pengembangan-diri' },
          ],
          defaultValue: 'pengembangan-diri',
        }),
        ringkasan: fields.text({ label: 'Ringkasan (1–2 kalimat)', multiline: true }),
        sampul: fields.image({
          label: 'Gambar sampul',
          directory: 'src/assets/tulisan',
          publicPath: '../../assets/tulisan/',
        }),
        draft: fields.checkbox({ label: 'Simpan sebagai draft (belum tayang)', defaultValue: false }),
        isi: fields.markdoc({
          label: 'Isi tulisan',
          options: {
            image: { directory: 'src/assets/tulisan', publicPath: '../../assets/tulisan/' },
          },
        }),
      },
    }),

    kegiatan: collection({
      label: 'Kegiatan',
      slugField: 'judul',
      path: 'src/content/kegiatan/*',
      format: { data: 'yaml' },
      columns: ['judul', 'tanggal'],
      schema: {
        judul: fields.slug({ name: { label: 'Nama kegiatan' } }),
        tanggal: fields.date({ label: 'Tanggal', defaultValue: { kind: 'today' } }),
        lokasi: fields.text({ label: 'Lokasi' }),
        penyelenggara: fields.text({ label: 'Penyelenggara / mitra' }),
        deskripsi: fields.text({ label: 'Cerita singkat kegiatan', multiline: true }),
        foto: fields.array(
          fields.object({
            gambar: fields.image({
              label: 'Foto',
              directory: 'src/assets/kegiatan',
              publicPath: '../../assets/kegiatan/',
              validation: { isRequired: true },
            }),
            keterangan: fields.text({ label: 'Keterangan foto' }),
          }),
          { label: 'Foto kegiatan', itemLabel: (p) => p.fields.keterangan.value || 'Foto' }
        ),
      },
    }),
  },
});
