export const SITE = {
  name: 'Cakrawala Batu',
  tagline: 'Outbound · Kota Batu',
  legalName: 'PT Cakrawala Wisata Nusantara',
  phoneDisplay: '+62 812-3456-7890',
  phoneRaw: '6281234567890',
  email: 'halo@cakrawalabatu.id',
  address: 'Jl. Raya Selecta No. 48, Tulungrejo, Kec. Bumiaji, Kota Batu, Jawa Timur 65336',
  addressShort: 'Jl. Raya Selecta No. 48, Tulungrejo, Kota Batu 65336',
  hours: 'Buka Setiap Hari • 07.00 – 17.00 WIB',
  copyright: '© 2026 Cakrawala Batu. Hak cipta dilindungi.',
  defaultWaText: 'Halo Cakrawala Batu, saya ingin konsultasi paket outbound.',
} as const;

export function buildWaUrl(text: string = SITE.defaultWaText): string {
  return `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(text)}`;
}
