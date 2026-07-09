import type { LocaleContent } from "./locales";

export interface LocaleSubPageContent {
  locale: LocaleContent["code"];
  htmlLang: string;
  path: string; // e.g. "/vn/tiktok-downloader"
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  placeholder: string;
  ctaLabel: string;
  intro: string;
  features: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  backLabel: string;
  backTo: string;
}

const VN_TIKTOK: LocaleSubPageContent = {
  locale: "vn",
  htmlLang: "vi",
  path: "/vn/tiktok-downloader",
  title: "Tải video TikTok không logo — MP4 HD miễn phí | SnapTok",
  description:
    "Tải video TikTok không có logo, MP4 HD, miễn phí và không cần cài app. Hoạt động trên iPhone, Android và PC. Dán liên kết TikTok và tải về sau 2 giây.",
  h1: "Tải video TikTok không logo — MP4 HD",
  subtitle:
    "Dán liên kết TikTok bất kỳ và tải video MP4 chất lượng cao mà không có hình mờ. Không cần đăng nhập, không cần ứng dụng.",
  placeholder: "Dán liên kết TikTok tại đây",
  ctaLabel: "Tải về",
  intro:
    "SnapTok là công cụ tải video TikTok nhanh, miễn phí và an toàn nhất năm 2026. Chúng tôi loại bỏ logo TikTok và lưu video gốc MP4 HD trực tiếp về điện thoại hoặc máy tính của bạn.",
  features: [
    { title: "Không có logo TikTok", body: "Video được lưu sạch, không có hình mờ ở góc." },
    { title: "Chất lượng HD", body: "Hỗ trợ độ phân giải gốc lên đến 1080p và 4K khi có." },
    { title: "Miễn phí mãi mãi", body: "Không giới hạn lượt tải, không cần đăng ký tài khoản." },
    { title: "Tương thích mọi thiết bị", body: "Hoạt động trên iPhone, Android, Windows và macOS." },
  ],
  steps: [
    { title: "Sao chép liên kết", body: "Mở TikTok, nhấn Chia sẻ và chọn Sao chép liên kết." },
    { title: "Dán liên kết", body: "Quay lại SnapTok và dán URL vào ô bên trên." },
    { title: "Tải MP4", body: "Nhấn nút Tải về và lưu file MP4 chất lượng cao." },
  ],
  faqs: [
    { q: "Tải video TikTok không logo có miễn phí không?", a: "Có, SnapTok hoàn toàn miễn phí và không giới hạn." },
    { q: "Tôi có cần cài ứng dụng không?", a: "Không, SnapTok hoạt động trực tiếp trên trình duyệt." },
    { q: "Chất lượng video có giảm không?", a: "Không, chúng tôi giữ nguyên độ phân giải gốc của TikTok." },
    { q: "TikTok có thông báo cho người đăng không?", a: "Không, người đăng không nhận được thông báo khi bạn tải." },
  ],
  backLabel: "← Trang chủ tiếng Việt",
  backTo: "/vn",
};

const VN_MP3: LocaleSubPageContent = {
  locale: "vn",
  htmlLang: "vi",
  path: "/vn/to-mp3",
  title: "Chuyển TikTok sang MP3 — Tải nhạc TikTok miễn phí | SnapTok",
  description:
    "Chuyển video TikTok sang MP3 miễn phí. Tải nhạc nền, âm thanh TikTok chất lượng cao 320 kbps về điện thoại hoặc PC.",
  h1: "TikTok sang MP3 — Tải nhạc nền miễn phí",
  subtitle: "Trích xuất âm thanh từ bất kỳ video TikTok nào và lưu thành file MP3 320 kbps.",
  placeholder: "Dán liên kết TikTok để chuyển sang MP3",
  ctaLabel: "Chuyển MP3",
  intro:
    "Công cụ TikTok sang MP3 của SnapTok cho phép bạn lưu nhạc nền yêu thích từ TikTok thành file MP3 chất lượng cao, miễn phí và không cần đăng ký.",
  features: [
    { title: "Âm thanh 320 kbps", body: "Chất lượng MP3 tối đa, không bị nén." },
    { title: "Trích xuất tức thì", body: "Chuyển đổi chỉ trong vài giây." },
    { title: "Miễn phí", body: "Không giới hạn số lượt chuyển." },
    { title: "Bảo mật", body: "Liên kết không được lưu trên máy chủ." },
  ],
  steps: [
    { title: "Sao chép liên kết TikTok", body: "Nhấn Chia sẻ > Sao chép liên kết trên video." },
    { title: "Dán URL", body: "Dán vào ô trên trang này." },
    { title: "Tải MP3", body: "Nhấn nút và lưu file MP3 về thiết bị." },
  ],
  faqs: [
    { q: "Chất lượng MP3 là bao nhiêu?", a: "Lên đến 320 kbps tùy nguồn TikTok." },
    { q: "Có giới hạn không?", a: "Không có giới hạn lượt chuyển đổi." },
    { q: "Có hợp pháp không?", a: "Chỉ sử dụng cho mục đích cá nhân, tôn trọng bản quyền." },
    { q: "Hoạt động trên iPhone?", a: "Có, hoạt động trên Safari iOS và mọi trình duyệt." },
  ],
  backLabel: "← Trang chủ tiếng Việt",
  backTo: "/vn",
};

const VN_STORY: LocaleSubPageContent = {
  locale: "vn",
  htmlLang: "vi",
  path: "/vn/story-downloader",
  title: "Tải Story Instagram ẩn danh — Không cần đăng nhập | SnapTok",
  description:
    "Xem và tải Story Instagram ẩn danh, không cần đăng nhập, không cần app. Người đăng sẽ không biết bạn đã xem.",
  h1: "Tải Story Instagram ẩn danh",
  subtitle:
    "Xem và lưu Story Instagram của bất kỳ tài khoản công khai nào mà không cần đăng nhập. Hoàn toàn ẩn danh.",
  placeholder: "Nhập tên người dùng hoặc liên kết Instagram",
  ctaLabel: "Xem Story",
  intro:
    "Công cụ tải Story Instagram ẩn danh của SnapTok giúp bạn xem và lưu story của tài khoản công khai mà chủ tài khoản không biết.",
  features: [
    { title: "Hoàn toàn ẩn danh", body: "Người đăng không thấy bạn trong danh sách xem." },
    { title: "Không cần đăng nhập", body: "Không cần tài khoản Instagram." },
    { title: "Tải HD", body: "Lưu story ở chất lượng gốc." },
    { title: "Tài khoản công khai", body: "Chỉ hoạt động với tài khoản không khóa." },
  ],
  steps: [
    { title: "Nhập tên người dùng", body: "Gõ @username Instagram vào ô." },
    { title: "Xem story", body: "Tất cả story 24 giờ sẽ hiển thị." },
    { title: "Tải về", body: "Nhấn vào story để lưu MP4 hoặc JPG." },
  ],
  faqs: [
    { q: "Người đăng có biết tôi xem không?", a: "Không, hoàn toàn ẩn danh." },
    { q: "Có thể xem tài khoản riêng tư?", a: "Không, chỉ hoạt động với tài khoản công khai." },
    { q: "Có miễn phí không?", a: "Có, hoàn toàn miễn phí và không giới hạn." },
    { q: "Có cần cài app không?", a: "Không, chỉ cần trình duyệt." },
  ],
  backLabel: "← Trang chủ tiếng Việt",
  backTo: "/vn",
};

const TH_TIKTOK: LocaleSubPageContent = {
  locale: "th",
  htmlLang: "th",
  path: "/th/tiktok-downloader",
  title: "ดาวน์โหลดวิดีโอ TikTok ไม่มีลายน้ำ — MP4 HD ฟรี | SnapTok",
  description:
    "ดาวน์โหลดวิดีโอ TikTok ไม่มีลายน้ำ ฟรี MP4 HD ไม่ต้องติดตั้งแอป ใช้ได้บน iPhone, Android และ PC วางลิงก์แล้วโหลดได้ใน 2 วินาที",
  h1: "ดาวน์โหลด TikTok ไม่มีลายน้ำ — MP4 HD",
  subtitle: "วางลิงก์ TikTok แล้วบันทึกวิดีโอ MP4 คุณภาพสูงโดยไม่มีลายน้ำ ไม่ต้องล็อกอิน ไม่ต้องใช้แอป",
  placeholder: "วางลิงก์ TikTok ที่นี่",
  ctaLabel: "ดาวน์โหลด",
  intro:
    "SnapTok เป็นเครื่องมือดาวน์โหลดวิดีโอ TikTok ที่เร็วและฟรีที่สุดในปี 2026 เราลบลายน้ำ TikTok และบันทึกไฟล์ MP4 HD ต้นฉบับลงในอุปกรณ์ของคุณโดยตรง",
  features: [
    { title: "ไม่มีลายน้ำ TikTok", body: "วิดีโอที่บันทึกไม่มีโลโก้หรือลายน้ำใดๆ" },
    { title: "คุณภาพ HD", body: "รองรับความละเอียดต้นฉบับสูงสุดถึง 1080p และ 4K" },
    { title: "ฟรีตลอดไป", body: "ไม่จำกัดจำนวนครั้ง ไม่ต้องสมัครสมาชิก" },
    { title: "ใช้ได้ทุกอุปกรณ์", body: "iPhone, Android, Windows และ macOS" },
  ],
  steps: [
    { title: "คัดลอกลิงก์", body: "กดแชร์บนแอป TikTok แล้วเลือกคัดลอกลิงก์" },
    { title: "วางลิงก์", body: "กลับมาที่ SnapTok แล้ววาง URL ในช่องด้านบน" },
    { title: "ดาวน์โหลด MP4", body: "กดปุ่มดาวน์โหลดและบันทึกไฟล์ MP4" },
  ],
  faqs: [
    { q: "ดาวน์โหลดฟรีไหม?", a: "ฟรี 100% และไม่จำกัดจำนวนครั้ง" },
    { q: "ต้องติดตั้งแอปไหม?", a: "ไม่ต้อง SnapTok ทำงานบนเบราว์เซอร์" },
    { q: "คุณภาพลดลงไหม?", a: "ไม่ เราเก็บความละเอียดต้นฉบับไว้" },
    { q: "เจ้าของวิดีโอรู้ไหม?", a: "ไม่ ไม่มีการแจ้งเตือนถึงเจ้าของวิดีโอ" },
  ],
  backLabel: "← หน้าแรกภาษาไทย",
  backTo: "/th",
};

const TH_MP3: LocaleSubPageContent = {
  locale: "th",
  htmlLang: "th",
  path: "/th/to-mp3",
  title: "แปลง TikTok เป็น MP3 — โหลดเพลง TikTok ฟรี | SnapTok",
  description:
    "แปลงวิดีโอ TikTok เป็น MP3 ฟรี ดาวน์โหลดเสียงและเพลงประกอบจาก TikTok คุณภาพ 320 kbps ลงในอุปกรณ์ของคุณ",
  h1: "TikTok เป็น MP3 — โหลดเพลงฟรี",
  subtitle: "ดึงเสียงจากวิดีโอ TikTok ใดๆ และบันทึกเป็น MP3 คุณภาพ 320 kbps",
  placeholder: "วางลิงก์ TikTok เพื่อแปลงเป็น MP3",
  ctaLabel: "แปลงเป็น MP3",
  intro:
    "เครื่องมือ TikTok เป็น MP3 ของ SnapTok ช่วยให้คุณบันทึกเพลงโปรดจาก TikTok เป็นไฟล์ MP3 คุณภาพสูงได้ฟรี ไม่ต้องสมัครสมาชิก",
  features: [
    { title: "เสียง 320 kbps", body: "คุณภาพ MP3 สูงสุด ไม่บีบอัด" },
    { title: "แปลงทันที", body: "ใช้เวลาไม่กี่วินาที" },
    { title: "ฟรี", body: "ไม่จำกัดจำนวนการแปลง" },
    { title: "ปลอดภัย", body: "ลิงก์ไม่ถูกเก็บไว้บนเซิร์ฟเวอร์" },
  ],
  steps: [
    { title: "คัดลอกลิงก์ TikTok", body: "กดแชร์ > คัดลอกลิงก์บนวิดีโอ" },
    { title: "วาง URL", body: "วางในช่องด้านบน" },
    { title: "โหลด MP3", body: "กดปุ่มและบันทึก MP3 ลงอุปกรณ์" },
  ],
  faqs: [
    { q: "คุณภาพ MP3 เท่าไหร่?", a: "สูงสุด 320 kbps ตามต้นฉบับ TikTok" },
    { q: "มีข้อจำกัดไหม?", a: "ไม่ ใช้ได้ไม่จำกัด" },
    { q: "ถูกกฎหมายไหม?", a: "ใช้เพื่อส่วนตัวเท่านั้น เคารพลิขสิทธิ์" },
    { q: "ใช้บน iPhone ได้ไหม?", a: "ได้ ใช้ได้บน Safari iOS และเบราว์เซอร์ทุกตัว" },
  ],
  backLabel: "← หน้าแรกภาษาไทย",
  backTo: "/th",
};

const TH_STORY: LocaleSubPageContent = {
  locale: "th",
  htmlLang: "th",
  path: "/th/story-downloader",
  title: "ดาวน์โหลด Story Instagram แบบไม่เปิดเผยตัว | SnapTok",
  description:
    "ดูและดาวน์โหลด Story Instagram แบบไม่เปิดเผยตัว ไม่ต้องล็อกอิน ไม่ต้องใช้แอป เจ้าของบัญชีจะไม่รู้ว่าคุณดู",
  h1: "ดาวน์โหลด Story Instagram แบบนิรนาม",
  subtitle: "ดูและบันทึก Story Instagram ของบัญชีสาธารณะใดๆ โดยไม่ต้องล็อกอิน",
  placeholder: "ใส่ username หรือลิงก์ Instagram",
  ctaLabel: "ดู Story",
  intro:
    "เครื่องมือดาวน์โหลด Story Instagram แบบนิรนามของ SnapTok ช่วยให้คุณดูและบันทึก story ของบัญชีสาธารณะโดยที่เจ้าของบัญชีไม่ทราบ",
  features: [
    { title: "นิรนามเต็มรูปแบบ", body: "เจ้าของบัญชีจะไม่เห็นคุณในรายการผู้ดู" },
    { title: "ไม่ต้องล็อกอิน", body: "ไม่จำเป็นต้องมีบัญชี Instagram" },
    { title: "โหลด HD", body: "บันทึก story ในคุณภาพต้นฉบับ" },
    { title: "บัญชีสาธารณะ", body: "ใช้ได้กับบัญชีที่ไม่ตั้งค่าเป็นส่วนตัว" },
  ],
  steps: [
    { title: "ใส่ username", body: "พิมพ์ @username Instagram ในช่อง" },
    { title: "ดู story", body: "story 24 ชั่วโมงทั้งหมดจะแสดง" },
    { title: "ดาวน์โหลด", body: "แตะ story เพื่อบันทึกเป็น MP4 หรือ JPG" },
  ],
  faqs: [
    { q: "เจ้าของรู้ไหมว่าฉันดู?", a: "ไม่ นิรนามเต็มรูปแบบ" },
    { q: "ดูบัญชีส่วนตัวได้ไหม?", a: "ไม่ ใช้ได้กับบัญชีสาธารณะเท่านั้น" },
    { q: "ฟรีไหม?", a: "ฟรี 100% และไม่จำกัด" },
    { q: "ต้องติดตั้งแอปไหม?", a: "ไม่ ใช้แค่เบราว์เซอร์" },
  ],
  backLabel: "← หน้าแรกภาษาไทย",
  backTo: "/th",
};

const DE_TIKTOK: LocaleSubPageContent = {
  locale: "de",
  htmlLang: "de",
  path: "/de/tiktok-wasserzeichen-entfernen",
  title: "TikTok Wasserzeichen entfernen — HD MP4 kostenlos | SnapTok",
  description:
    "TikTok-Videos ohne Wasserzeichen herunterladen. Kostenlos, HD MP4, ohne App. Funktioniert auf iPhone, Android und PC. Link einfügen und in 2 Sekunden speichern.",
  h1: "TikTok Wasserzeichen entfernen — HD MP4",
  subtitle:
    "Füge einen beliebigen TikTok-Link ein und speichere das Video als MP4 in HD ohne Wasserzeichen. Keine Anmeldung, keine App nötig.",
  placeholder: "TikTok-Link hier einfügen",
  ctaLabel: "Herunterladen",
  intro:
    "SnapTok ist der schnellste und sicherste TikTok-Downloader 2026. Wir entfernen das TikTok-Wasserzeichen und speichern die Original-MP4-Datei direkt auf dein Gerät.",
  features: [
    { title: "Kein TikTok-Logo", body: "Videos werden sauber ohne Wasserzeichen gespeichert." },
    { title: "HD-Qualität", body: "Originalauflösung bis 1080p und 4K wenn verfügbar." },
    { title: "Für immer kostenlos", body: "Unbegrenzte Downloads, keine Registrierung." },
    { title: "Alle Geräte", body: "Funktioniert auf iPhone, Android, Windows und macOS." },
  ],
  steps: [
    { title: "Link kopieren", body: "Tippe in der TikTok-App auf Teilen und wähle Link kopieren." },
    { title: "Link einfügen", body: "Zurück zu SnapTok und URL oben einfügen." },
    { title: "MP4 herunterladen", body: "Klick auf Herunterladen und speichere die MP4-Datei." },
  ],
  faqs: [
    { q: "Ist der TikTok-Downloader kostenlos?", a: "Ja, SnapTok ist 100% kostenlos und unbegrenzt." },
    { q: "Muss ich eine App installieren?", a: "Nein, SnapTok läuft direkt im Browser." },
    { q: "Wird die Qualität reduziert?", a: "Nein, wir behalten die Originalauflösung von TikTok bei." },
    { q: "Wird der Ersteller benachrichtigt?", a: "Nein, niemand wird über deinen Download informiert." },
  ],
  backLabel: "← Deutsche Startseite",
  backTo: "/de",
};

const DE_MP3: LocaleSubPageContent = {
  locale: "de",
  htmlLang: "de",
  path: "/de/zu-mp3",
  title: "TikTok zu MP3 — Musik kostenlos herunterladen | SnapTok",
  description:
    "TikTok-Videos kostenlos in MP3 umwandeln. Lade TikTok-Sounds und Hintergrundmusik in 320 kbps auf dein Gerät.",
  h1: "TikTok zu MP3 — Musik kostenlos",
  subtitle: "Extrahiere Audio aus jedem TikTok-Video und speichere es als MP3 mit 320 kbps.",
  placeholder: "TikTok-Link zum Umwandeln in MP3 einfügen",
  ctaLabel: "In MP3 umwandeln",
  intro:
    "Mit dem TikTok-zu-MP3-Tool von SnapTok speicherst du deine Lieblings-TikTok-Sounds als hochwertige MP3-Datei — kostenlos und ohne Anmeldung.",
  features: [
    { title: "320 kbps Audio", body: "Maximale MP3-Qualität ohne Kompressionsverlust." },
    { title: "Sofortige Umwandlung", body: "Konvertierung in wenigen Sekunden." },
    { title: "Kostenlos", body: "Keine Begrenzung der Umwandlungen." },
    { title: "Sicher", body: "Links werden nicht auf Servern gespeichert." },
  ],
  steps: [
    { title: "TikTok-Link kopieren", body: "Tippe auf Teilen > Link kopieren." },
    { title: "URL einfügen", body: "Im Feld oben einfügen." },
    { title: "MP3 herunterladen", body: "Klick auf den Button und speichere die MP3-Datei." },
  ],
  faqs: [
    { q: "Welche MP3-Qualität wird unterstützt?", a: "Bis zu 320 kbps abhängig vom TikTok-Original." },
    { q: "Gibt es ein Limit?", a: "Nein, unbegrenzte Umwandlungen." },
    { q: "Ist das legal?", a: "Nur für privaten Gebrauch — respektiere Urheberrechte." },
    { q: "Funktioniert es auf iPhone?", a: "Ja, auf Safari iOS und allen Browsern." },
  ],
  backLabel: "← Deutsche Startseite",
  backTo: "/de",
};

const DE_STORY: LocaleSubPageContent = {
  locale: "de",
  htmlLang: "de",
  path: "/de/story-downloader",
  title: "Instagram Stories anonym herunterladen — ohne Login | SnapTok",
  description:
    "Instagram Stories anonym ansehen und herunterladen — ohne Login, ohne App. Der Account-Besitzer erfährt nicht, dass du seine Story angesehen hast.",
  h1: "Instagram Stories anonym herunterladen",
  subtitle: "Sieh und speichere Instagram Stories jedes öffentlichen Accounts — komplett anonym, ohne Login.",
  placeholder: "Instagram-Username oder Link eingeben",
  ctaLabel: "Story anzeigen",
  intro:
    "Mit dem anonymen Story-Downloader von SnapTok kannst du Instagram Stories öffentlicher Accounts ansehen und speichern, ohne dass der Besitzer es bemerkt.",
  features: [
    { title: "Vollständig anonym", body: "Du erscheinst nicht in der Zuschauerliste." },
    { title: "Kein Login nötig", body: "Kein Instagram-Konto erforderlich." },
    { title: "HD-Download", body: "Stories in Originalqualität speichern." },
    { title: "Öffentliche Accounts", body: "Funktioniert nur mit nicht-privaten Profilen." },
  ],
  steps: [
    { title: "Username eingeben", body: "Gib den @username im Feld ein." },
    { title: "Stories ansehen", body: "Alle 24-Stunden-Stories werden angezeigt." },
    { title: "Herunterladen", body: "Tippe auf eine Story, um sie als MP4 oder JPG zu speichern." },
  ],
  faqs: [
    { q: "Erfährt der Besitzer, dass ich seine Story gesehen habe?", a: "Nein, komplett anonym." },
    { q: "Kann ich private Accounts sehen?", a: "Nein, nur öffentliche Accounts." },
    { q: "Ist es kostenlos?", a: "Ja, 100% kostenlos und unbegrenzt." },
    { q: "Muss ich eine App installieren?", a: "Nein, nur ein Browser ist nötig." },
  ],
  backLabel: "← Deutsche Startseite",
  backTo: "/de",
};

const ES_TIKTOK: LocaleSubPageContent = {
  locale: "es",
  htmlLang: "es",
  path: "/es/descargar-tiktok",
  title: "Descargar TikTok sin marca de agua — MP4 HD gratis | SnapTok",
  description:
    "Descarga vídeos de TikTok sin marca de agua, MP4 HD y totalmente gratis. Sin app, sin registro. Funciona en iPhone, Android y PC en 2 segundos.",
  h1: "Descargar TikTok sin marca de agua",
  subtitle:
    "Pega cualquier enlace de TikTok y guarda el vídeo MP4 en HD sin logo. Sin instalar apps, sin iniciar sesión.",
  placeholder: "Pega aquí el enlace de TikTok",
  ctaLabel: "Descargar",
  intro:
    "SnapTok es el descargador de TikTok más rápido y seguro de 2026. Eliminamos la marca de agua y guardamos el MP4 original en HD directamente en tu dispositivo, sin apps ni registro.",
  features: [
    { title: "Sin marca de agua", body: "El vídeo se guarda limpio, sin el logo de TikTok." },
    { title: "Calidad HD", body: "Resolución original hasta 1080p y 4K cuando está disponible." },
    { title: "Gratis para siempre", body: "Descargas ilimitadas sin registro ni suscripción." },
    { title: "Todos los dispositivos", body: "Funciona en iPhone, Android, Windows y macOS." },
  ],
  steps: [
    { title: "Copia el enlace", body: "Toca Compartir en TikTok y elige Copiar enlace." },
    { title: "Pega el enlace", body: "Vuelve a SnapTok y pégalo en el campo de arriba." },
    { title: "Descarga el MP4", body: "Pulsa Descargar y guarda el archivo en tu dispositivo." },
  ],
  faqs: [
    { q: "¿Es gratis descargar TikTok sin marca de agua?", a: "Sí, SnapTok es 100% gratis y sin límites." },
    { q: "¿Necesito instalar una app?", a: "No, SnapTok funciona directamente en el navegador." },
    { q: "¿Se pierde calidad al descargar?", a: "No, mantenemos la resolución original del vídeo de TikTok." },
    { q: "¿El creador recibe una notificación?", a: "No, TikTok no notifica a nadie cuando descargas un vídeo." },
  ],
  backLabel: "← Inicio en español",
  backTo: "/es",
};

const ES_MP3: LocaleSubPageContent = {
  locale: "es",
  htmlLang: "es",
  path: "/es/a-mp3",
  title: "TikTok a MP3 — Descarga música de TikTok gratis | SnapTok",
  description:
    "Convierte cualquier vídeo de TikTok en MP3 gratis a 320 kbps. Descarga sonidos y canciones de TikTok directamente al móvil o al PC.",
  h1: "TikTok a MP3 — descarga música gratis",
  subtitle: "Extrae el audio de cualquier TikTok y guárdalo como MP3 con calidad de 320 kbps.",
  placeholder: "Pega el enlace de TikTok para convertir a MP3",
  ctaLabel: "Convertir a MP3",
  intro:
    "Con la herramienta TikTok a MP3 de SnapTok puedes guardar tus sonidos favoritos como archivo MP3 de alta calidad, gratis y sin registro.",
  features: [
    { title: "Audio 320 kbps", body: "La máxima calidad MP3 sin compresión adicional." },
    { title: "Conversión instantánea", body: "Menos de 3 segundos por archivo." },
    { title: "Gratis y sin límites", body: "Convierte todos los vídeos que quieras." },
    { title: "Seguro", body: "Los enlaces no se guardan en nuestros servidores." },
  ],
  steps: [
    { title: "Copia el enlace de TikTok", body: "Pulsa Compartir > Copiar enlace en el vídeo." },
    { title: "Pega el enlace", body: "Introdúcelo en el campo de arriba." },
    { title: "Descarga el MP3", body: "Toca Convertir y guarda el archivo en tu dispositivo." },
  ],
  faqs: [
    { q: "¿Qué calidad tiene el MP3?", a: "Hasta 320 kbps según la fuente original de TikTok." },
    { q: "¿Hay algún límite?", a: "No, puedes convertir sin límite." },
    { q: "¿Es legal descargar audio de TikTok?", a: "Para uso personal está permitido; respeta los derechos de autor si lo reutilizas." },
    { q: "¿Funciona en iPhone?", a: "Sí, funciona en Safari iOS y en cualquier navegador." },
  ],
  backLabel: "← Inicio en español",
  backTo: "/es",
};

const ES_STORY: LocaleSubPageContent = {
  locale: "es",
  htmlLang: "es",
  path: "/es/story-downloader",
  title: "Descargar Stories de Instagram anónimamente | SnapTok",
  description:
    "Ve y descarga Stories de Instagram de forma anónima, sin iniciar sesión y sin app. El dueño de la cuenta no sabrá que las viste.",
  h1: "Descargar Stories de Instagram anónimamente",
  subtitle:
    "Mira y guarda las Stories de cualquier cuenta pública de Instagram sin iniciar sesión, completamente anónimo.",
  placeholder: "Introduce el @usuario o el enlace de Instagram",
  ctaLabel: "Ver Stories",
  intro:
    "El descargador anónimo de Stories de SnapTok te permite ver y guardar las Stories de cualquier cuenta pública sin que el propietario se entere.",
  features: [
    { title: "Totalmente anónimo", body: "No apareces en la lista de espectadores." },
    { title: "Sin iniciar sesión", body: "No necesitas cuenta de Instagram." },
    { title: "Descarga HD", body: "Guarda las Stories en su calidad original." },
    { title: "Cuentas públicas", body: "Solo funciona con perfiles no privados." },
  ],
  steps: [
    { title: "Introduce el usuario", body: "Escribe el @usuario en el campo de arriba." },
    { title: "Mira las Stories", body: "Se mostrarán todas las Stories de las últimas 24 horas." },
    { title: "Descarga", body: "Toca una Story para guardarla como MP4 o JPG." },
  ],
  faqs: [
    { q: "¿El dueño de la cuenta sabrá que vi su Story?", a: "No, es completamente anónimo." },
    { q: "¿Puedo ver cuentas privadas?", a: "No, solo funciona con cuentas públicas." },
    { q: "¿Es gratis?", a: "Sí, 100% gratis y sin límites." },
    { q: "¿Necesito instalar una app?", a: "No, solo necesitas un navegador." },
  ],
  backLabel: "← Inicio en español",
  backTo: "/es",
};

const ID_TIKTOK: LocaleSubPageContent = {
  locale: "id",
  htmlLang: "id",
  path: "/id/download-tiktok",
  title: "Download TikTok Tanpa Watermark — MP4 HD Gratis | SnapTok",
  description:
    "Download video TikTok tanpa watermark, MP4 HD, gratis. Tanpa aplikasi, tanpa daftar. Bekerja di iPhone, Android, dan PC hanya dalam 2 detik.",
  h1: "Download TikTok tanpa watermark — MP4 HD",
  subtitle:
    "Tempel link TikTok apa saja dan simpan video MP4 HD tanpa logo. Tanpa login, tanpa aplikasi.",
  placeholder: "Tempel link TikTok di sini",
  ctaLabel: "Download",
  intro:
    "SnapTok adalah downloader TikTok tercepat dan teraman di 2026. Kami menghapus watermark TikTok dan menyimpan file MP4 HD asli langsung ke perangkat Anda, tanpa aplikasi atau pendaftaran.",
  features: [
    { title: "Tanpa watermark TikTok", body: "Video tersimpan bersih tanpa logo TikTok." },
    { title: "Kualitas HD", body: "Resolusi asli hingga 1080p dan 4K bila tersedia." },
    { title: "Gratis selamanya", body: "Download tanpa batas, tanpa pendaftaran." },
    { title: "Semua perangkat", body: "Berfungsi di iPhone, Android, Windows, dan macOS." },
  ],
  steps: [
    { title: "Salin link", body: "Buka aplikasi TikTok, tap Bagikan lalu Salin Link." },
    { title: "Tempel link", body: "Kembali ke SnapTok dan tempel URL di kolom atas." },
    { title: "Download MP4", body: "Tap tombol Download dan simpan file MP4 ke perangkat." },
  ],
  faqs: [
    { q: "Apakah download TikTok tanpa watermark gratis?", a: "Ya, SnapTok 100% gratis dan tanpa batas." },
    { q: "Apakah saya perlu menginstal aplikasi?", a: "Tidak, SnapTok berjalan langsung di browser." },
    { q: "Apakah kualitas berkurang?", a: "Tidak, kami menyimpan resolusi asli TikTok." },
    { q: "Apakah pembuat video mendapat notifikasi?", a: "Tidak, TikTok tidak memberi tahu siapa pun saat video di-download." },
  ],
  backLabel: "← Beranda Bahasa Indonesia",
  backTo: "/id",
};

const ID_MP3: LocaleSubPageContent = {
  locale: "id",
  htmlLang: "id",
  path: "/id/ke-mp3",
  title: "TikTok ke MP3 — Download Musik TikTok Gratis | SnapTok",
  description:
    "Konversi video TikTok ke MP3 gratis dengan kualitas 320 kbps. Download suara dan lagu TikTok langsung ke HP atau PC.",
  h1: "TikTok ke MP3 — download musik gratis",
  subtitle: "Ekstrak audio dari video TikTok apa saja dan simpan sebagai MP3 kualitas 320 kbps.",
  placeholder: "Tempel link TikTok untuk konversi ke MP3",
  ctaLabel: "Konversi ke MP3",
  intro:
    "Alat TikTok ke MP3 dari SnapTok memungkinkan Anda menyimpan suara favorit sebagai file MP3 berkualitas tinggi, gratis, tanpa pendaftaran.",
  features: [
    { title: "Audio 320 kbps", body: "Kualitas MP3 maksimum tanpa kompresi tambahan." },
    { title: "Konversi instan", body: "Selesai dalam beberapa detik." },
    { title: "Gratis tanpa batas", body: "Konversi sebanyak yang Anda mau." },
    { title: "Aman", body: "Link tidak disimpan di server kami." },
  ],
  steps: [
    { title: "Salin link TikTok", body: "Tap Bagikan > Salin Link pada video." },
    { title: "Tempel URL", body: "Masukkan ke kolom di atas." },
    { title: "Download MP3", body: "Tap tombol dan simpan file MP3 ke perangkat." },
  ],
  faqs: [
    { q: "Berapa kualitas MP3?", a: "Hingga 320 kbps tergantung sumber TikTok asli." },
    { q: "Apakah ada batas?", a: "Tidak, gunakan tanpa batas." },
    { q: "Apakah legal?", a: "Untuk penggunaan pribadi diperbolehkan, hormati hak cipta." },
    { q: "Berfungsi di iPhone?", a: "Ya, berfungsi di Safari iOS dan semua browser." },
  ],
  backLabel: "← Beranda Bahasa Indonesia",
  backTo: "/id",
};

const ID_STORY: LocaleSubPageContent = {
  locale: "id",
  htmlLang: "id",
  path: "/id/story-downloader",
  title: "Download Story Instagram Anonim — Tanpa Login | SnapTok",
  description:
    "Lihat dan download Story Instagram secara anonim, tanpa login, tanpa aplikasi. Pemilik akun tidak akan tahu Anda melihatnya.",
  h1: "Download Story Instagram anonim",
  subtitle: "Lihat dan simpan Story Instagram dari akun publik mana saja tanpa login — sepenuhnya anonim.",
  placeholder: "Masukkan @username atau link Instagram",
  ctaLabel: "Lihat Story",
  intro:
    "Downloader Story Instagram anonim dari SnapTok memungkinkan Anda melihat dan menyimpan story dari akun publik tanpa pemiliknya mengetahuinya.",
  features: [
    { title: "Sepenuhnya anonim", body: "Anda tidak muncul di daftar penonton." },
    { title: "Tanpa login", body: "Tidak perlu akun Instagram." },
    { title: "Download HD", body: "Simpan story dalam kualitas asli." },
    { title: "Akun publik", body: "Hanya berfungsi untuk akun tidak-privat." },
  ],
  steps: [
    { title: "Masukkan username", body: "Ketik @username Instagram di kolom." },
    { title: "Lihat story", body: "Semua story 24 jam akan ditampilkan." },
    { title: "Download", body: "Tap sebuah story untuk menyimpan MP4 atau JPG." },
  ],
  faqs: [
    { q: "Apakah pemilik tahu saya melihat?", a: "Tidak, sepenuhnya anonim." },
    { q: "Bisakah melihat akun privat?", a: "Tidak, hanya berfungsi untuk akun publik." },
    { q: "Apakah gratis?", a: "Ya, 100% gratis dan tanpa batas." },
    { q: "Perlu instal aplikasi?", a: "Tidak, hanya perlu browser." },
  ],
  backLabel: "← Beranda Bahasa Indonesia",
  backTo: "/id",
};

export const LOCALE_SUBPAGES = {
  "/vn/tiktok-downloader": VN_TIKTOK,
  "/vn/to-mp3": VN_MP3,
  "/vn/story-downloader": VN_STORY,
  "/th/tiktok-downloader": TH_TIKTOK,
  "/th/to-mp3": TH_MP3,
  "/th/story-downloader": TH_STORY,
  "/de/tiktok-wasserzeichen-entfernen": DE_TIKTOK,
  "/de/zu-mp3": DE_MP3,
  "/de/story-downloader": DE_STORY,
  "/es/descargar-tiktok": ES_TIKTOK,
  "/es/a-mp3": ES_MP3,
  "/es/story-downloader": ES_STORY,
  "/id/download-tiktok": ID_TIKTOK,
  "/id/ke-mp3": ID_MP3,
  "/id/story-downloader": ID_STORY,
} as const;
