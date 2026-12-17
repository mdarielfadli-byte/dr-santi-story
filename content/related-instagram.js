const matches = {
  "leadership-starts-when-young|kepemimpinan-dimulai-sejak-usia-muda": [
    {"id":"DgNFduNIjLo","kind":"reel","account":"drsantistory","en":"Reading and literacy at Labschool Kebayoran","idTitle":"Membaca dan literasi di Labschool Kebayoran"}
  ],
  "what-i-learned-after-reading-800-pages|yang-saya-pelajari-setelah-membaca-800-halaman": [
    {"id":"DfzYqttGPut","kind":"p","account":"drsantistory","en":"Cartea’s Reading Corner podcast","idTitle":"Podcast Reading Corner di Cartea"},
    {"id":"Dfw6Py1k4bm","kind":"p","account":"yassinbintang","en":"A conversation with Dr Yassin Bintang","idTitle":"Percakapan bersama Dr Yassin Bintang"}
  ],
  "is-it-possible-to-attract-your-spouse-to-start-reading|bisakah-kita-mengajak-pasangan-untuk-mulai-membaca": [
    {"id":"DfuFGNWOgFm","kind":"reel","account":"drsantistory","en":"When your spouse gives you books","idTitle":"Ketika pasangan memberi hadiah buku"}
  ],
  "health-misinformation-in-indonesia|hoaks-kesehatan-di-indonesia": [
    {"id":"DX6lUm5OwPp","kind":"reel","account":"drsantistory","en":"Why do we believe hoaxes?","idTitle":"Mengapa kita mudah percaya hoaks?"}
  ],
  "gotong-royong-crowds-and-mental-immunity|gotong-royong-kerumunan-dan-kekebalan-mental": [
    {"id":"DfFDfp2uZP4","kind":"reel","account":"drsantistory","en":"Ask questions and look for evidence","idTitle":"Biasakan bertanya dan mencari bukti"}
  ],
  "fatherless-children-and-the-unseen-leaders-at-home|fatherless-children-dan-pemimpin-tak-terlihat-di-rumah-tangga": [
    {"id":"DTQFPeeE4ar","kind":"reel","account":"drsantistory","en":"Learning Dutch with Dad’s records","idTitle":"Belajar bahasa Belanda lewat piringan hitam Ayah"}
  ],
  "before-children-follow-our-career-paths-they-learn-from-how-we-live|sebelum-anak-mengikuti-jejak-karier-kita-mereka-belajar-dari-cara-kita-hidup": [
    {"id":"DbIsUH9uavY","kind":"reel","account":"drsantistory","en":"Leading by example at home","idTitle":"Memberi teladan di rumah"}
  ],
  "whatever-life-asks-of-you-keep-making-room-for-your-own-dreams|meski-jalan-hidup-berubah-beri-ruang-untuk-mimpi-sendiri|leading-yourself-through-a-portable-career|memimpin-diri-sendiri-dalam-membangun-karier-yang-fleksibel|why-first-time-managers-need-more-than-a-promotion|mengapa-manajer-baru-membutuhkan-lebih-dari-sekadar-promosi": [
    {"id":"DcJE3xwzkuN","kind":"reel","account":"drsantistory","en":"Tantia Dian on her career journey","idTitle":"Tantia Dian bercerita tentang perjalanan kariernya"}
  ],
  "from-personal-experience-to-purpose|dari-pengalaman-pribadi-ke-tujuan": [
    {"id":"DQyUcP1kyc7","kind":"p","account":"drsantistory","en":"Meet Dr Santi’s Story","idTitle":"Berkenalan dengan Dr Santi’s Story"}
  ],
  "reading-habit-starts-from-parents|membangun-kebiasaan-membaca-dimulai-dari-orang-tua": [
    {"id":"DdRJFmpzbfh","kind":"reel","account":"drsantistory","en":"Reading and curiosity at Fantasia","idTitle":"Membaca dan merawat rasa ingin tahu di Fantasia"}
  ],
  "kebiasaan-membaca-anak": [
    {"id":"DWoWY8dE_fF","kind":"reel","account":"drsantistory","en":"Finding books for your child’s age","idTitle":"Memilih buku sesuai usia anak"},
    {"id":"DV8c1DWASIk","kind":"reel","account":"drsantistory","en":"A literacy activity for children","idTitle":"Kegiatan literasi untuk anak"}
  ]
};

const postsBySlug = new Map(Object.entries(matches).flatMap(([slugs, posts]) =>
  slugs.split('|').map(slug => [slug, posts])
));

function renderRelatedInstagram(slug, language, escapeHtml) {
  const posts = postsBySlug.get(slug);
  if (!posts?.length) return '';

  const indonesian = language === 'id';
  const heading = indonesian ? 'Konten terkait di Instagram' : 'Related content on Instagram';
  const action = indonesian ? 'Lihat di Instagram' : 'View on Instagram';
  const cards = posts.map(post => {
    const title = escapeHtml(indonesian ? post.idTitle : post.en);
    const url = `https://www.instagram.com/${post.account}/${post.kind}/${post.id}/`;
    return `<article class="related-instagram-card">
      <div class="related-instagram-cover"><img src="/assets/instagram/${post.id}.webp" alt="" loading="lazy" decoding="async"></div>
      <div class="related-instagram-copy">
        <p class="related-instagram-account">@${post.account}</p>
        <h3>${title}</h3>
        <a class="button button-primary" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${action} — ${title}">${action} <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
  }).join('');

  return `<section class="related-instagram section-shell" aria-labelledby="related-instagram-title">
    <h2 id="related-instagram-title">${heading}</h2>
    <div class="related-instagram-grid">${cards}</div>
  </section>`;
}

module.exports = {renderRelatedInstagram};
