// Single source of truth for office details
export const OFFICE_ADDRESS = [
  "YeşilYurt Mh. MaviBulvar Girişi",
  "Sezer 4 Apartmanı Altı No:13",
  "Seyhan, Adana",
];;

export const OFFICE_LAT = 37.029162790801244;
export const OFFICE_LNG = 35.30987418536411;
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${OFFICE_LAT},${OFFICE_LNG}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${OFFICE_LAT},${OFFICE_LNG}(${encodeURIComponent("Görkem Emlak")})&z=17&output=embed`;

export const PHONES = [
  { label: "Cep", display: "+90 (506) 793 1320", href: "tel:+905067931320" },
  { label: "Ofis", display: "+90 (322) 226 4704", href: "tel:+903222264704" },
];

const WHATSAPP_NUMBER = "905067931320";
const WHATSAPP_MESSAGE =
  "Merhaba Cemal Bey, Görkem Emlak web siteniz üzerinden ilanlarınız hakkında bilgi almak için ulaşıyorum.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;