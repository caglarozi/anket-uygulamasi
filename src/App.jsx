// Firestore bağlantısı
import { addDoc, collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { useEffect, useState } from 'react';

const App = () => {
  const [sayfa, setSayfa] = useState("anket"); // "anket" veya "sonuclar"
  const [cevaplar, setCevaplar] = useState({
    isim: "",
    yas: "",
    sehir: "",
    meslek: "",
    hobiler: "",
    memnuniyet: ""
  });
  const [kayitliCevaplar, setKayitliCevaplar] = useState([]);

  useEffect(() => {
    cevaplariGetir();
  }, []);

  // Firestore'dan cevapları getirme
  const cevaplariGetir = async () => {
    const snapshot = await getDocs(collection(db, "anketler"));
    const tempData = snapshot.docs.map((doc) => {
      return (
        {
          id: doc.id,
          ...doc.data()
        }
      )
    }
    );
    setKayitliCevaplar(tempData);
  }

  // localStorage'a kaydetme
  const localStorageKaydet = (veri) => {
    const mevcutVeriler = JSON.parse(localStorage.getItem("anketCevaplari") || "[]");
    mevcutVeriler.push(veri);
    localStorage.setItem("anketCevaplari", JSON.stringify(mevcutVeriler));
  }

  // Form gönderme
  const formGonder = async (e) => {
    e.preventDefault();
    if (!cevaplar.isim.trim() || !cevaplar.memnuniyet) return;

    // Firestore'a kaydetme
    await addDoc(collection(db, "anketler"), cevaplar);

    // localStorage'a kaydetme
    localStorageKaydet(cevaplar);

    // Cevapları yeniden getir
    await cevaplariGetir();

    // Formu sıfırla
    setCevaplar({
      isim: "",
      yas: "",
      sehir: "",
      meslek: "",
      hobiler: "",
      memnuniyet: ""
    });

    alert("Anket cevaplarınız başarıyla kaydedildi!");
  }

  return (
    <div className="container" style={{ maxWidth: "700px" }}>
      <h2 className="text-center mt-4">Mini Anket Uygulaması</h2>
      <p className="text-center text-muted mb-4">Lütfen aşağıdaki soruları cevaplayınız</p>

      {/* Sayfa geçiş butonları */}
      <div className="d-flex justify-content-center mb-4">
        <button
          className={`btn ${sayfa === "anket" ? "btn-primary" : "btn-outline-primary"} me-2`}
          onClick={() => setSayfa("anket")}
        >Anket Formu</button>
        <button
          className={`btn ${sayfa === "sonuclar" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => setSayfa("sonuclar")}
        >Sonuçları Görüntüle</button>
      </div>

      {/* Anket Formu Sayfası */}
      {sayfa === "anket" && (
        <form onSubmit={formGonder}>
          <div className="mb-3">
            <label className="form-label">Adınız Soyadınız</label>
            <input
              type="text"
              placeholder="Adınızı giriniz"
              className="form-control"
              value={cevaplar.isim}
              onChange={(e) => setCevaplar({ ...cevaplar, isim: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Yaşınız</label>
            <input
              type="number"
              placeholder="Yaşınızı giriniz"
              className="form-control"
              value={cevaplar.yas}
              onChange={(e) => setCevaplar({ ...cevaplar, yas: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Şehir</label>
            <select
              className="form-select"
              value={cevaplar.sehir}
              onChange={(e) => setCevaplar({ ...cevaplar, sehir: e.target.value })}
            >
              <option value="">Şehir seçiniz</option>
              <option value="İstanbul">İstanbul</option>
              <option value="Ankara">Ankara</option>
              <option value="İzmir">İzmir</option>
              <option value="Bursa">Bursa</option>
              <option value="Antalya">Antalya</option>
              <option value="Diğer">Diğer</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Mesleğiniz</label>
            <input
              type="text"
              placeholder="Mesleğinizi giriniz"
              className="form-control"
              value={cevaplar.meslek}
              onChange={(e) => setCevaplar({ ...cevaplar, meslek: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Hobileriniz</label>
            <textarea
              placeholder="Hobilerinizi yazınız"
              className="form-control"
              rows="3"
              value={cevaplar.hobiler}
              onChange={(e) => setCevaplar({ ...cevaplar, hobiler: e.target.value })}
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Genel Memnuniyet Düzeyiniz</label>
            <div>
              {["Çok Memnun", "Memnun", "Kararsız", "Memnun Değil", "Hiç Memnun Değil"].map((secim) => (
                <div className="form-check" key={secim}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name="memnuniyet"
                    value={secim}
                    checked={cevaplar.memnuniyet === secim}
                    onChange={(e) => setCevaplar({ ...cevaplar, memnuniyet: e.target.value })}
                  />
                  <label className="form-check-label">{secim}</label>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 mb-4">Anketi Gönder</button>
        </form>
      )}

      {/* Sonuçlar Sayfası */}
      {sayfa === "sonuclar" && (
        <div>
          <h4 className="text-center mb-3">Kayıtlı Anket Sonuçları ({kayitliCevaplar.length} kişi)</h4>
          {kayitliCevaplar.length === 0 ? (
            <p className="text-center text-muted">Henüz anket cevabı bulunmamaktadır.</p>
          ) : (
            <ul className="list-group mb-4">
              {
                kayitliCevaplar.map((row) => {
                  const { id, isim, yas, sehir, meslek, hobiler, memnuniyet } = row;
                  return (
                    <li key={id} className="list-group-item">
                      <strong>{isim}</strong> - {yas} yaşında - {sehir}
                      <br />
                      <small>Meslek: {meslek} | Hobiler: {hobiler}</small>
                      <br />
                      <span className="badge bg-info">{memnuniyet}</span>
                    </li>
                  )
                })
              }
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

export default App
