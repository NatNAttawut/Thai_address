const API_KEY = "ee1afb46fbmsh0cde067bd741df0p1522ccjsn59b940054634";
const API_HOST = "provinces-of-thailand.p.rapidapi.com";

const provinceEl = document.getElementById("province");
const districtEl = document.getElementById("district");
const subdistrictEl = document.getElementById("subdistrict");
const postcodeEl = document.getElementById("postcode");

const headers = {
  "x-rapidapi-key": API_KEY,
  "x-rapidapi-host": API_HOST
};

const URL_PROVINCE = `https://${API_HOST}/province`;
const URL_DISTRICT_ALL = `https://${API_HOST}/district`;
const URL_SUBDISTRICT_ALL = `https://${API_HOST}/subdistrict`;

// ✅ แหล่ง zip ที่ “มีจริง” และมี zip_code ชัวร์ (v2: api/latest/sub_district.json)
const URL_SUBDISTRICT_ZIP =
  "https://raw.githubusercontent.com/kongvut/thai-province-data/refs/heads/master/api/latest/sub_district.json";

let districtsCache = null;
let subdistrictsCache = null;

// zipMap: key = sub_district_code (เช่น 860101) -> zip_code (เช่น 86000)
let zipMapByCode = null;

// ---------- helpers ----------
function unwrapArray(res) {
  if (Array.isArray(res)) return res;
  if (res && Array.isArray(res.data)) return res.data;
  if (res && Array.isArray(res.results)) return res.results;
  return [];
}

function setPlaceholder(selectEl, text) {
  selectEl.innerHTML = "";
  const o0 = document.createElement("option");
  o0.value = "";
  o0.textContent = text;
  selectEl.appendChild(o0);
}

function setOptions(selectEl, placeholder, items, getVal, getText) {
  setPlaceholder(selectEl, placeholder);
  items.forEach(item => {
    const opt = document.createElement("option");
    opt.value = getVal(item);
    opt.textContent = getText(item);
    selectEl.appendChild(opt);
  });
}

function str(x) {
  return String(x ?? "").trim();
}

// ---------- โหลด zip map ครั้งเดียว ----------
async function loadZipMapOnce() {
  if (zipMapByCode) return zipMapByCode;

  const res = await fetch(URL_SUBDISTRICT_ZIP);
  if (!res.ok) {
    // ไม่ให้พังทั้งระบบ ถ้าโหลด zip ไม่ได้
    console.warn("โหลด zip dataset ไม่ได้:", res.status);
    zipMapByCode = new Map();
    return zipMapByCode;
  }

  const arr = await res.json();
  // arr item schema: { id, zip_code, name_th, district_id, ... } :contentReference[oaicite:1]{index=1}
  zipMapByCode = new Map();
  for (const s of arr) {
    // id ในไฟล์นี้ = รหัสตำบล 6 หลัก (เช่น 100101 / 860101)
    zipMapByCode.set(str(s.id), str(s.zip_code));
  }

  console.log("zipMap loaded:", zipMapByCode.size);
  return zipMapByCode;
}

// ---------- load province ----------
fetch(URL_PROVINCE, { headers })
  .then(r => r.json())
  .then(res => {
    const provinces = unwrapArray(res);

    setOptions(
      provinceEl,
      "เลือกจังหวัด",
      provinces,
      p => p.province_id,
      p => p.province_name
    );

    districtEl.disabled = true;
    subdistrictEl.disabled = true;
    setPlaceholder(districtEl, "เลือกอำเภอ");
    setPlaceholder(subdistrictEl, "เลือกตำบล");
    postcodeEl.value = "";
  })
  .catch(err => console.error("โหลดจังหวัดไม่สำเร็จ:", err));

// ---------- cache districts ----------
async function loadDistrictsOnce() {
  if (districtsCache) return districtsCache;

  const res = await fetch(URL_DISTRICT_ALL, { headers });
  const json = await res.json();
  districtsCache = unwrapArray(json);

  console.log("districtsCache sample:", districtsCache[0]);
  return districtsCache;
}

// ---------- cache subdistricts ----------
async function loadSubdistrictsOnce() {
  if (subdistrictsCache) return subdistrictsCache;

  const res = await fetch(URL_SUBDISTRICT_ALL, { headers });
  const json = await res.json();
  subdistrictsCache = unwrapArray(json);

  console.log("subdistrictsCache sample:", subdistrictsCache[0]);
  return subdistrictsCache;
}

// ---------- province change -> districts ----------
provinceEl.addEventListener("change", async () => {
  postcodeEl.value = "";
  districtEl.disabled = true;
  subdistrictEl.disabled = true;

  setPlaceholder(districtEl, "กำลังโหลดอำเภอ...");
  setPlaceholder(subdistrictEl, "เลือกตำบล");

  const provinceId = provinceEl.value;
  if (!provinceId) {
    setPlaceholder(districtEl, "เลือกอำเภอ");
    return;
  }

  try {
    const allDistricts = await loadDistrictsOnce();
    const filtered = allDistricts.filter(d => str(d.province_id) === str(provinceId));

    districtEl.disabled = false;
    setOptions(
      districtEl,
      "เลือกอำเภอ",
      filtered,
      d => d.district_id,
      d => d.district_name
    );

    subdistrictEl.disabled = true;
    setPlaceholder(subdistrictEl, "เลือกตำบล");
  } catch (e) {
    console.error("โหลด/กรองอำเภอพลาด:", e);
    setPlaceholder(districtEl, "โหลดอำเภอไม่สำเร็จ");
  }
});

// ---------- district change -> subdistricts + postcode ----------
districtEl.addEventListener("change", async () => {
  postcodeEl.value = "";
  subdistrictEl.disabled = true;
  setPlaceholder(subdistrictEl, "กำลังโหลดตำบล...");

  const districtId = districtEl.value;
  if (!districtId) {
    setPlaceholder(subdistrictEl, "เลือกตำบล");
    return;
  }

  try {
    // ✅ โหลดตำบลจาก RapidAPI ก่อน (สำคัญที่สุด)
    const allSubs = await loadSubdistrictsOnce();

    // ✅ โหลด zipMap แยก (โหลดไม่ได้ก็ไม่ให้พัง)
    const zipMap = await loadZipMapOnce();

    // ฟิลด์จริงของ RapidAPI: district_id / sub_district_name / sub_district_code
    const filtered = allSubs.filter(s => str(s.district_id) === str(districtId));

    subdistrictEl.disabled = false;
    setPlaceholder(subdistrictEl, "เลือกตำบล");

    filtered.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s.sub_district_id;           // id ภายใน API
      opt.textContent = s.sub_district_name;   // ชื่อตำบล
      opt.dataset.code = str(s.sub_district_code); // รหัสตำบล 6 หลัก

      // ✅ lookup zip ด้วย “รหัสตำบล” (โคตรแม่น)
      opt.dataset.postcode = zipMap.get(opt.dataset.code) || "";

      subdistrictEl.appendChild(opt);
    });

  } catch (e) {
    console.error("โหลด/กรองตำบลพลาด:", e);
    setPlaceholder(subdistrictEl, "โหลดตำบลไม่สำเร็จ");
  }
});

// ---------- subdistrict change -> postcode ----------
subdistrictEl.addEventListener("change", () => {
  postcodeEl.value =
    subdistrictEl.options[subdistrictEl.selectedIndex]?.dataset.postcode || "";
});
