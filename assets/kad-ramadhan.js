/* Kad kutipan semasa dan kiraan detik Ramadhan. Diisi ke dalam setiap <div class="kad-ram" data-kad>. */
(() => {
  // URL sama seperti API_URL dalam infaq.html. Kedua-duanya perlu ditukar serentak.
  const API = 'https://script.google.com/macros/s/AKfycbx-ZVhswQM7gUrRVk47kinQtwb5hc3imLQ_eq668lHYa0I_BflmD_BFWMEK05C6DZNlFw/exec';
  const MULA = new Date('2027-02-08T00:00:00+08:00'), TEKS_MULA = 'Isnin, 8 Februari 2027', HARI = 30;
  const kad = document.querySelectorAll('[data-kad]'), mini = document.querySelector('[data-kad-mini]');
  const rm = n => 'RM' + n.toLocaleString('en-MY');
  const isi = (k, v) => kad.forEach(c => { c.querySelector('[data-k="' + k + '"]').textContent = v; });

  kad.forEach(c => {
    c.innerHTML = `
      <h3 class="kr-tajuk">Ihya Ramadhan 2027</h3>
      <div class="kr-top"><span>Kutipan Sekarang</span><em data-k="live" hidden>Langsung</em></div>
      <div class="kr-rm" data-k="rm">RM–</div>
      <div class="kr-bar"><i></i></div>
      <div class="kr-sasar"><span data-k="pct">Memuatkan…</span><span data-k="sasar"></span></div>
      <div class="kr-kira">
        <p data-k="tajuk">🌙 Menjelang Ramadhan 1448H</p>
        <div class="kr-masa">
          <div><b data-k="d">–</b><small>Hari</small></div><div><b data-k="h">–</b><small>Jam</small></div>
          <div><b data-k="m">–</b><small>Minit</small></div><div><b data-k="s">–</b><small>Saat</small></div>
        </div>
        <div class="kr-tarikh"><span>1 Ramadhan</span><b>${TEKS_MULA}</b></div>
      </div>
      <a class="btn btn-gold btn-lg" href="infaq.html">Taja Sekarang →</a>`;
  });

  function detik() {
    const beza = MULA - Date.now();
    if (beza <= 0) {
      clearInterval(jam);
      const ke = Math.floor(-beza / 864e5) + 1;
      kad.forEach(c => {
        if (ke > HARI) c.querySelector('.kr-kira').hidden = true;
        else c.querySelector('.kr-masa').hidden = true;
      });
      isi('tajuk', '🌙 Ramadhan Kareem 1448H');
      return;
    }
    const s = Math.floor(beza / 1000), dua = n => String(n).padStart(2, '0');
    isi('d', Math.floor(s / 86400)); isi('h', dua(Math.floor(s / 3600) % 24));
    isi('m', dua(Math.floor(s / 60) % 60)); isi('s', dua(s % 60));
  }
  const jam = setInterval(detik, 1000);
  detik();

  let ada = false;
  async function muat() {
    if (document.hidden) return;
    try {
      const d = await (await fetch(API, { cache: 'no-store' })).json();
      if (!d.ok) throw new Error();
      const jumlah = d.tarikh.length * d.maks;
      const ambil = jumlah - d.tarikh.reduce((a, x) => a + x.baki, 0);
      const pct = jumlah ? ambil / jumlah * 100 : 0;
      isi('rm', rm(ambil * d.harga));
      isi('pct', pct.toFixed(1) + '% daripada sasaran');
      isi('sasar', 'Sasaran ' + rm(jumlah * d.harga));
      kad.forEach(c => { c.querySelector('.kr-bar i').style.width = pct + '%'; c.querySelector('[data-k=live]').hidden = false; });
      if (mini) mini.textContent = rm(ambil * d.harga) + ' terkumpul · taja iftar & moreh';
      ada = true;
    } catch (e) {
      kad.forEach(c => { c.querySelector('[data-k=live]').hidden = true; });
      if (!ada) isi('pct', 'Jumlah kutipan tidak dapat dimuatkan buat masa ini.');
    }
  }
  muat();
  setInterval(muat, 120000);
})();
