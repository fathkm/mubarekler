// Fotoğraftan ölçülen renk düzeltmesi: adı verilen malzemelerin rengi [kırmızı, yeşil, mavi] çarpanlarıyla kaydırılır.
// Çarpan, aynı yüzeyin fotoğraftaki ve modeldeki ortalama renginden çıkarılır; malzeme önbellekte kalırsa ikinci kez uygulanmaz.
export const renkAyar = (o, T) => {
  const eski = o.icMalzeme;
  o.icMalzeme = function (...a) { const m = eski.apply(this, a); for (const k in T) { const q = m?.[k]; if (!q?.color || q.userData.renk31) continue; q.color.r *= T[k][0]; q.color.g *= T[k][1]; q.color.b *= T[k][2]; q.userData.renk31 = 1; } return m; };
  return o;
};
