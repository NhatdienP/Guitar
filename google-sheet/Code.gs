/**
 * J.guitar – Google Sheet làm "database" cho website.
 *
 * Dán toàn bộ file này vào Extensions → Apps Script của Google Sheet, rồi Deploy → Web app
 * (Execute as: Me, Who has access: Anyone). Xem google-sheet/HUONG-DAN.md.
 *
 *   GET  <web app url>            → { ok, products: [...] }   (website đọc danh sách đàn)
 *   POST <web app url>  JSON body → ghi 1 dòng vào tab DonHang (website gửi đơn đặt hàng)
 */

// Mã bí mật: website phải gửi kèm mã này khi ghi đơn. Đặt trong Project Settings → Script Properties
// với tên SECRET (đừng sửa trực tiếp ở đây).
function getSecret_() {
  return PropertiesService.getScriptProperties().getProperty('SECRET') || '';
}

// (Tuỳ chọn) Email nhận thông báo khi có đơn mới. Để trống nếu không cần.
// Đặt trong Script Properties với tên NOTIFY_EMAIL.
function getNotifyEmail_() {
  return PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || '';
}

var PRODUCT_SHEET = 'SanPham';
var ORDER_SHEET = 'DonHang';
var ORDER_HEADERS = [
  'Thời gian', 'Họ và tên', 'Số điện thoại', 'Cây đàn', 'Mã đàn', 'Số lượng',
  'Hình thức nhận', 'Địa chỉ', 'Ghi chú', 'Trạng thái',
];

/** Chạy 1 lần (nút Run) để tạo tab DonHang và dòng tiêu đề. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(ORDER_SHEET) || ss.insertSheet(ORDER_SHEET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(ORDER_HEADERS);
    sh.getRange(1, 1, 1, ORDER_HEADERS.length).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('C:C').setNumberFormat('@'); // giữ số 0 đầu số điện thoại
  }
  if (!ss.getSheetByName(PRODUCT_SHEET)) {
    throw new Error('Chưa có tab "' + PRODUCT_SHEET + '". Hãy import file SanPham.csv và đổi tên tab thành SanPham.');
  }
}

function doGet() {
  try {
    return json_({ ok: true, products: readProducts_() });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var secret = getSecret_();
    if (!secret || body.secret !== secret) return json_({ ok: false, error: 'unauthorized' });

    var o = body.order || {};
    var name = clean_(o.name, 120);
    var phone = clean_(o.phone, 20).replace(/\s/g, '');
    if (!name || !/^0\d{9}$/.test(phone) || !clean_(o.guitar, 2000) || !clean_(o.ship, 60)) {
      return json_({ ok: false, error: 'invalid' });
    }

    var order = {
      time: new Date(),
      name: name,
      phone: phone,
      guitar: clean_(o.guitar, 2000),
      productId: clean_(o.productId, 1000),
      qty: clean_(o.qty, 10) || '1',
      ship: clean_(o.ship, 60),
      addr: clean_(o.addr, 300),
      note: clean_(o.note, 1000),
      // Giỏ hàng: danh sách đàn (tên, giá, số lượng) do website gửi kèm, dùng để trình bày email.
      items: (Array.isArray(o.items) ? o.items : []).slice(0, 30).map(function (it) {
        return {
          id: clean_(it && it.id, 120),
          title: clean_(it && it.title, 200),
          type: clean_(it && it.type, 40),
          priceText: clean_(it && it.priceText, 40),
          lineText: clean_(it && it.lineText, 40),
          qty: clean_(it && it.qty, 4) || '1',
        };
      }).filter(function (it) { return it.title; }),
      totalText: clean_(o.totalText, 40),
    };

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    try {
      var sh = ss.getSheetByName(ORDER_SHEET);
      if (!sh) { setup(); sh = ss.getSheetByName(ORDER_SHEET); }
      sh.appendRow([
        order.time,
        safe_(order.name),
        "'" + order.phone,
        safe_(order.guitar),
        safe_(order.productId),
        safe_(order.qty),
        safe_(order.ship),
        safe_(order.addr),
        safe_(order.note),
        'Mới',
      ]);
      order.no = sh.getLastRow() - 1; // số thứ tự đơn = dòng trong tab DonHang (trừ dòng tiêu đề)
      sortOrders_(sh); // đơn mới lên đầu
    } finally {
      lock.releaseLock();
    }

    // Đơn đã được lưu; lỗi gửi mail không được làm khách tưởng đặt hàng thất bại.
    var to = getNotifyEmail_();
    if (to) {
      try {
        sendOrderEmail_(to, order, ss.getUrl() + '#gid=' + sh.getSheetId());
      } catch (mailErr) {
        console.error('Gửi email thông báo thất bại: ' + mailErr);
      }
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

// ---------------------------------------------------------------------------
// Sắp xếp tab DonHang: theo trạng thái (Mới → Đã gọi xác nhận → Đang giao → Hoàn thành → Huỷ),
// trong mỗi trạng thái đơn mới nhất ở trên. Chạy khi có đơn mới và khi sửa cột Trạng thái / Thời gian.
// ---------------------------------------------------------------------------
var STATUS_ORDER = ['Mới', 'Đã gọi xác nhận', 'Đang giao', 'Hoàn thành', 'Huỷ'];

function statusRank_(s) {
  var i = STATUS_ORDER.indexOf(String(s == null ? '' : s).trim());
  return i < 0 ? 2.5 : i; // trạng thái lạ: xếp sau "Đang giao", trước "Hoàn thành"
}

function sortOrders_(sh) {
  var n = sh.getLastRow() - 1;
  if (n < 2) return;
  var width = ORDER_HEADERS.length;      // A:J
  var statusCol = width;                 // J = Trạng thái
  var keyCol = width + 1;                // K = cột phụ tạm để sắp xếp, xoá ngay sau đó
  var statuses = sh.getRange(2, statusCol, n, 1).getValues();
  var key = sh.getRange(2, keyCol, n, 1);
  key.setValues(statuses.map(function (r) { return [statusRank_(r[0])]; }));
  sh.getRange(2, 1, n, keyCol).sort([{ column: keyCol, ascending: true }, { column: 1, ascending: false }]);
  key.clearContent();
}

/** Tự chạy khi bạn sửa Sheet: đổi Trạng thái hoặc Thời gian của một đơn thì bảng tự sắp xếp lại. */
function onEdit(e) {
  try {
    handleProductEdit_(e); // tab SanPham: tự tạo mã đàn, không cho sửa cột id
  } catch (err) {
    console.error('onEdit id: ' + err);
  }
  try {
    var sh = e && e.range && e.range.getSheet();
    if (!sh || sh.getName() !== ORDER_SHEET || e.range.getRow() < 2) return;
    var c1 = e.range.getColumn(), c2 = e.range.getLastColumn();
    if (c1 <= ORDER_HEADERS.length && c2 >= ORDER_HEADERS.length || c1 === 1) {
      var lock = LockService.getScriptLock();
      if (!lock.tryLock(5000)) return;
      try { sortOrders_(sh); } finally { lock.releaseLock(); }
    }
  } catch (err) {
    console.error('onEdit sort: ' + err);
  }
}

/** Chạy tay (nút Run) để sắp xếp lại toàn bộ bảng đơn hàng ngay. */
function sortOrdersNow() {
  sortOrders_(SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ORDER_SHEET));
}

// ---------------------------------------------------------------------------
// Mã đàn (cột id, tab SanPham): website dùng làm đường dẫn /san-pham/<id> và mã trong giỏ hàng,
// nên mã phải cố định. Mã có dạng chữ + số liền nhau: JG0001, JG0002… tăng dần, không dùng lại
// số của đàn đã xoá. Nhập đàn mới → mã tự tạo; sửa hoặc xoá ô id → tự trả lại mã cũ;
// xoá hết nội dung dòng → mã xoá theo. Cột id được khoá: người khác không sửa được.
// ---------------------------------------------------------------------------
var ID_PREFIX = 'JG';
var ID_DIGITS = 4;
var ID_RE = new RegExp('^' + ID_PREFIX + '(\\d+)$', 'i');
var ID_HEADER_KEYS = ['id', 'ma_dan', 'ma'];

function slugify_(s) {
  return String(s == null ? '' : s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatId_(n) {
  var s = String(n);
  while (s.length < ID_DIGITS) s = '0' + s;
  return ID_PREFIX + s;
}

/** Cột id trong tab SanPham (theo dòng tiêu đề: "id", "Mã đàn" hoặc "Mã"). 0 nếu không có. */
function idCol_(sh) {
  var lastCol = sh.getLastColumn();
  if (!lastCol) return 0;
  var heads = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(function (h) {
    return slugify_(h).replace(/-/g, '_');
  });
  for (var i = 0; i < ID_HEADER_KEYS.length; i++) {
    var c = heads.indexOf(ID_HEADER_KEYS[i]);
    if (c >= 0) return c + 1;
  }
  return 0;
}

/** Dòng có dữ liệu đàn (ngoài cột id) hay không. */
function hasData_(row, idIdx) {
  return row.some(function (v, c) { return c !== idIdx && String(v).trim() !== ''; });
}

/** Số lớn nhất đã từng cấp (nhớ cả số của đàn đã xoá, để không cấp lại). */
function lastIdNo_(ids) {
  var props = PropertiesService.getDocumentProperties();
  var n = Number(props.getProperty('LAST_ID_NO')) || 0;
  ids.forEach(function (v) {
    var m = String(v).trim().match(ID_RE);
    if (m) n = Math.max(n, Number(m[1]));
  });
  return n;
}

function saveLastIdNo_(n) {
  PropertiesService.getDocumentProperties().setProperty('LAST_ID_NO', String(n));
}

/** Cấp mã mới cho các dòng có dữ liệu mà chưa có id. Trả về số mã đã cấp. */
function fillMissingIds_(sh, col) {
  var n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  var rows = sh.getRange(2, 1, n, sh.getLastColumn()).getValues();
  var ids = rows.map(function (r) { return [r[col - 1]]; });
  var no = lastIdNo_(ids.map(function (r) { return r[0]; }));
  var made = 0;
  for (var i = 0; i < n; i++) {
    if (String(ids[i][0]).trim() || !hasData_(rows[i], col - 1)) continue;
    ids[i][0] = formatId_(++no);
    made++;
  }
  if (made) {
    sh.getRange(2, col, n, 1).setValues(ids);
    saveLastIdNo_(no);
  }
  return made;
}

/** Dòng chỉ còn mỗi mã (đàn đã bị xoá nội dung) → xoá luôn mã. */
function clearOrphanIds_(sh, col, fromRow, toRow) {
  var last = Math.min(toRow, sh.getLastRow());
  if (last < fromRow) return 0;
  var rows = sh.getRange(fromRow, 1, last - fromRow + 1, sh.getLastColumn()).getValues();
  var cleared = 0;
  rows.forEach(function (row, i) {
    if (String(row[col - 1]).trim() && !hasData_(row, col - 1)) {
      sh.getRange(fromRow + i, col).setValue('');
      cleared++;
    }
  });
  return cleared;
}

function handleProductEdit_(e) {
  var r = e && e.range;
  var sh = r && r.getSheet();
  if (!sh || sh.getName() !== PRODUCT_SHEET || r.getLastRow() < 2) return;
  var col = idCol_(sh);
  if (!col) return;
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    var oneCell = r.getNumRows() === 1 && r.getNumColumns() === 1;
    if (oneCell && r.getColumn() === col && r.getRow() >= 2) {
      // Gõ / xoá thẳng trong ô id: trả lại mã cũ.
      var cur = String(r.getValue()).trim();
      var old = e.oldValue === undefined ? '' : String(e.oldValue).trim();
      if (cur !== old) {
        r.setValue(old);
        toast_('Mã đàn (cột id) được tạo tự động và không sửa được.');
      }
    }
    clearOrphanIds_(sh, col, Math.max(2, r.getRow()), r.getLastRow());
    fillMissingIds_(sh, col);
  } finally {
    lock.releaseLock();
  }
}

/** Trigger cài bằng setupProductIds: chạy với quyền chủ Sheet, nên vẫn tạo được mã khi người khác nhập đàn. */
function productIdsOnEdit(e) {
  try {
    handleProductEdit_(e);
  } catch (err) {
    console.error('productIdsOnEdit: ' + err);
  }
}

function productSheet_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PRODUCT_SHEET);
  if (!sh) throw new Error('Không tìm thấy tab ' + PRODUCT_SHEET);
  var col = idCol_(sh);
  if (!col) throw new Error('Tab ' + PRODUCT_SHEET + ' cần có cột tiêu đề "id".');
  return { sh: sh, col: col };
}

/**
 * Menu J.guitar → Tạo mã đàn còn thiếu & khoá cột id (chạy 1 lần, chạy lại cũng không sao):
 * dọn mã thừa, cấp mã cho dòng chưa có, khoá cột id (chỉ chủ Sheet sửa được), bật trigger tự tạo mã.
 */
function setupProductIds() {
  var p = productSheet_();
  var cleared = clearOrphanIds_(p.sh, p.col, 2, p.sh.getLastRow());
  var made = fillMissingIds_(p.sh, p.col);
  protectIdColumn_(p.sh, p.col);

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'productIdsOnEdit') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('productIdsOnEdit').forSpreadsheet(ss).onEdit().create();

  toast_('Đã cấp ' + made + ' mã mới, xoá ' + cleared + ' mã thừa và khoá cột id.');
}

/**
 * Menu J.guitar → Đánh số lại toàn bộ mã đàn: đổi mọi mã sang JG0001, JG0002… theo thứ tự dòng.
 * Link cũ của từng cây đàn sẽ đổi theo, nên chỉ dùng 1 lần khi chuyển sang kiểu mã mới.
 */
function renumberAllIds() {
  var ui = SpreadsheetApp.getUi();
  var ok = ui.alert(
    'Đánh số lại toàn bộ mã đàn?',
    'Mọi cây đàn sẽ nhận mã mới JG0001, JG0002… theo thứ tự dòng. Đường dẫn cũ của các trang đàn sẽ không dùng được nữa.',
    ui.ButtonSet.YES_NO
  );
  if (ok !== ui.Button.YES) return;
  var p = productSheet_();
  var n = p.sh.getLastRow() - 1;
  if (n < 1) return;
  var rows = p.sh.getRange(2, 1, n, p.sh.getLastColumn()).getValues();
  var no = 0;
  var ids = rows.map(function (r) { return [hasData_(r, p.col - 1) ? formatId_(++no) : '']; });
  p.sh.getRange(2, p.col, n, 1).setValues(ids);
  saveLastIdNo_(no);
  protectIdColumn_(p.sh, p.col);
  toast_('Đã đánh số lại ' + no + ' mã đàn (JG0001 → ' + formatId_(no) + ').');
}

function protectIdColumn_(sh, col) {
  var desc = 'Mã đàn – tự tạo, không sửa';
  sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function (pr) {
    if (pr.getDescription() === desc) pr.remove();
  });
  var prot = sh.getRange(1, col, sh.getMaxRows(), 1).protect().setDescription(desc);
  prot.setWarningOnly(false);
  var me = Session.getEffectiveUser();
  prot.addEditor(me);
  prot.removeEditors(prot.getEditors().filter(function (u) { return u.getEmail() !== me.getEmail(); }));
  if (prot.canDomainEdit()) prot.setDomainEdit(false);
}

// ---------------------------------------------------------------------------
// Lưu trữ: đơn "Hoàn thành" / "Huỷ" quá ARCHIVE_AFTER_DAYS ngày được chuyển sang tab LuuTru,
// trình bày theo từng tháng (dòng tiêu đề tháng + nhóm thu gọn được). Không xoá đơn nào.
// Chạy tự động mỗi đêm (bật bằng menu J.guitar → Bật tự động lưu trữ), hoặc bấm tay từ menu.
// ---------------------------------------------------------------------------
var ARCHIVE_SHEET = 'LuuTru';
var ARCHIVE_AFTER_DAYS = 30;
var DONE_STATUSES = ['Hoàn thành', 'Huỷ'];
var TZ = 'Asia/Ho_Chi_Minh';

/** Menu "J.guitar" trên thanh công cụ của Sheet. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('J.guitar')
    .addItem('Sắp xếp lại đơn hàng', 'sortOrdersNow')
    .addItem('Lưu trữ đơn đã xong ngay', 'archiveOrders')
    .addSeparator()
    .addItem('Bật tự động lưu trữ mỗi đêm', 'installArchiveTrigger')
    .addSeparator()
    .addItem('Tạo mã đàn còn thiếu & khoá cột id', 'setupProductIds')
    .addItem('Đánh số lại toàn bộ mã đàn (JG0001…)', 'renumberAllIds')
    .addToUi();
}

/** Chạy 1 lần: đặt lịch archiveOrders chạy mỗi đêm khoảng 2–3 giờ sáng (giờ Việt Nam). */
function installArchiveTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'archiveOrders') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('archiveOrders').timeBased().everyDays(1).atHour(2).inTimezone(TZ).create();
  toast_('Đã bật tự động lưu trữ: mỗi đêm khoảng 2–3 giờ sáng.');
}

function archiveOrders() {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(ORDER_SHEET);
    if (!sh) return;
    var ar = ss.getSheetByName(ARCHIVE_SHEET) || createArchiveSheet_(ss, sh);
    var W = ORDER_HEADERS.length;
    var n = sh.getLastRow() - 1;
    if (n < 1) return toast_('Chưa có đơn nào để lưu trữ.');

    var cutoff = Date.now() - ARCHIVE_AFTER_DAYS * 864e5;
    var rows = sh.getRange(2, 1, n, W).getValues();
    var keep = [], moved = [];
    rows.forEach(function (r) {
      if (r.join('') === '') return;
      var done = DONE_STATUSES.indexOf(String(r[W - 1]).trim()) >= 0;
      var old = r[0] instanceof Date && r[0].getTime() < cutoff;
      (done && old ? moved : keep).push(r);
    });
    if (!moved.length) return toast_('Không có đơn Hoàn thành/Huỷ nào cũ hơn ' + ARCHIVE_AFTER_DAYS + ' ngày.');

    // 1) Ghi tab LuuTru trước (nếu lỗi giữa chừng thì đơn vẫn còn ở DonHang, không mất).
    writeArchive_(ar, readArchiveRecords_(ar).concat(moved));

    // 2) Viết lại DonHang chỉ với các đơn còn lại (giữ nguyên thứ tự).
    sh.getRange(2, 1, n, W).clearContent();
    if (keep.length) sh.getRange(2, 1, keep.length, W).setValues(keep.map(sanitizeRow_));
    toast_('Đã chuyển ' + moved.length + ' đơn sang tab ' + ARCHIVE_SHEET + '.');
  } finally {
    lock.releaseLock();
  }
}

/** Các đơn đang có trong LuuTru (bỏ qua dòng tiêu đề tháng). */
function readArchiveRecords_(ar) {
  var W = ORDER_HEADERS.length;
  var m = ar.getLastRow() - 1;
  if (m < 1) return [];
  return ar.getRange(2, 1, m, W).getValues().filter(function (r) { return r[0] instanceof Date; });
}

/** Viết lại toàn bộ LuuTru: mới nhất ở trên, mỗi tháng 1 dòng tiêu đề + nhóm thu gọn. */
function writeArchive_(ar, records) {
  var W = ORDER_HEADERS.length;
  records.sort(function (a, b) { return b[0].getTime() - a[0].getTime(); });

  // Gỡ các nhóm tháng cũ.
  var last = ar.getLastRow();
  if (last > 1) {
    ar.getRange(2, 1, last - 1, 1).getValues().forEach(function (v, i) {
      if (String(v[0]).indexOf('Tháng ') === 0) {
        try { var g = ar.getRowGroup(i + 3, 1); if (g) g.remove(); } catch (e) {}
      }
    });
  }

  var out = [], heads = [], groups = [];
  var i = 0;
  while (i < records.length) {
    var key = Utilities.formatDate(records[i][0], TZ, 'MM/yyyy');
    var j = i, done = 0, cancel = 0;
    while (j < records.length && Utilities.formatDate(records[j][0], TZ, 'MM/yyyy') === key) {
      var st = String(records[j][W - 1]).trim();
      if (st === 'Hoàn thành') done++; else if (st === 'Huỷ') cancel++;
      j++;
    }
    var head = new Array(W).fill('');
    head[0] = 'Tháng ' + key;
    head[1] = (j - i) + ' đơn · ' + done + ' hoàn thành · ' + cancel + ' huỷ';
    heads.push(out.length + 2);
    out.push(head);
    groups.push([out.length + 2, j - i]);
    for (var k = i; k < j; k++) out.push(sanitizeRow_(records[k]));
    i = j;
  }

  var need = out.length + 1;
  if (ar.getMaxRows() < need + 20) ar.insertRowsAfter(ar.getMaxRows(), need + 200 - ar.getMaxRows());
  var body = ar.getRange(2, 1, ar.getMaxRows() - 1, W);
  body.clearContent().clearFormat();
  if (!out.length) return;

  var data = ar.getRange(2, 1, out.length, W);
  data.setValues(out)
    .setFontSize(10).setFontColor('#1c1714').setVerticalAlignment('middle')
    .setWrapStrategy(SpreadsheetApp.WrapStrategy.CLIP);
  ar.getRange(2, 1, out.length, 1).setNumberFormat('dd/MM/yyyy HH:mm').setFontColor('#6b6157');
  ar.getRange(2, 2, out.length, 1).setFontWeight('bold');
  ar.getRange(2, 3, out.length, 1).setFontWeight('bold').setFontColor('#b0471a');
  ar.getRange(2, 5, out.length, 1).setFontSize(9).setFontColor('#74695d');
  ar.getRange(2, 6, out.length, 1).setHorizontalAlignment('center');
  ar.getRange(2, W, out.length, 1).setHorizontalAlignment('center').setFontWeight('bold');
  ar.setRowHeights(2, out.length, 30);

  heads.forEach(function (r) {
    ar.getRange(r, 1, 1, W)
      .setBackground('#efe6d8').setFontWeight('bold').setFontColor('#1c1714')
      .setWrapStrategy(SpreadsheetApp.WrapStrategy.OVERFLOW)
      .setBorder(true, null, true, null, null, null, '#c9bba5', SpreadsheetApp.BorderStyle.SOLID);
    ar.getRange(r, 1).setFontSize(11).setNumberFormat('@');
    ar.getRange(r, 2).setFontWeight('normal').setFontColor('#6b6157').setFontStyle('italic');
    ar.setRowHeight(r, 36);
  });

  ar.setRowGroupControlPosition(SpreadsheetApp.GroupControlTogglePosition.BEFORE);
  groups.forEach(function (g, idx) {
    ar.getRange(g[0], 1, g[1], 1).shiftRowGroupDepth(1);
    if (idx > 0) { try { ar.getRowGroup(g[0], 1).collapse(); } catch (e) {} } // tháng mới nhất mở sẵn
  });
}

function createArchiveSheet_(ss, src) {
  var W = ORDER_HEADERS.length;
  var ar = ss.insertSheet(ARCHIVE_SHEET);
  ar.getRange(1, 1, 1, W).setValues([ORDER_HEADERS]);
  src.getRange(1, 1, 1, W).copyTo(ar.getRange(1, 1, 1, W), { formatOnly: true });
  for (var c = 1; c <= W; c++) ar.setColumnWidth(c, src.getColumnWidth(c));
  ar.setFrozenRows(1);
  ar.getRange('C:C').setNumberFormat('@');
  return ar;
}

/** Ghi lại một dòng đơn an toàn: số điện thoại giữ số 0, chữ bắt đầu bằng = + - @ không thành công thức. */
function sanitizeRow_(r) {
  return r.map(function (v, i) {
    if (i === 2 && v !== '') return "'" + String(v).replace(/^'/, '');
    return typeof v === 'string' ? safe_(v) : v;
  });
}

function toast_(msg) {
  try { SpreadsheetApp.getActiveSpreadsheet().toast(msg, 'J.guitar', 8); } catch (e) {}
}

/** Đọc tab SanPham: dòng 1 là tiêu đề (id, ten, hang, ...), mỗi dòng sau là 1 cây đàn. */
function readProducts_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PRODUCT_SHEET);
  if (!sh) throw new Error('Không tìm thấy tab ' + PRODUCT_SHEET);
  var values = sh.getDataRange().getValues();
  if (values.length < 2) return [];
  var headers = values[0].map(function (h) { return String(h).trim().toLowerCase(); });
  var out = [];
  for (var r = 1; r < values.length; r++) {
    var row = {};
    var empty = true;
    for (var c = 0; c < headers.length; c++) {
      if (!headers[c]) continue;
      var v = values[r][c];
      if (v instanceof Date) v = v.toISOString();
      row[headers[c]] = v;
      if (v !== '' && v !== null) empty = false;
    }
    if (!empty) out.push(row);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Email thông báo đơn mới
// ---------------------------------------------------------------------------

// Địa chỉ website, dùng cho link "Xem đàn trên web". Có thể đổi bằng Script Property SITE_URL.
function getSiteUrl_() {
  return (PropertiesService.getScriptProperties().getProperty('SITE_URL') || 'https://guitar-psi-eight.vercel.app').replace(/\/+$/, '');
}

function sendOrderEmail_(to, order, sheetUrl) {
  // Một cây: "Classic · Matsuoka C-40 4/4 – 4.300.000đ" → loại, tên đàn, giá.
  // Nhiều cây (giỏ hàng): order.items có từng dòng; tiêu đề email ghi cây đầu + "và N cây khác".
  var items = order.items || [];
  var multi = items.length > 1;
  var m = order.guitar.match(/^(.+?) · (.+) – ([\d.]+đ)$/);
  var type = multi ? '' : items.length ? items[0].type : m ? m[1] : '';
  var title = multi ? items[0].title + ' và ' + (items.length - 1) + ' cây khác' : items.length ? items[0].title : m ? m[2] : order.guitar;
  var price = multi ? order.totalText : items.length ? items[0].priceText : m ? m[3] : '';
  var phoneText = order.phone.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
  var when = Utilities.formatDate(order.time, 'Asia/Ho_Chi_Minh', 'HH:mm · dd/MM/yyyy');
  var firstId = items.length ? items[0].id : order.productId.split(',')[0].trim();
  var productUrl = !multi && firstId ? getSiteUrl_() + '/san-pham/' + encodeURIComponent(firstId) : '';
  var shop = /showroom|tại shop/i.test(order.ship);

  var subject = 'Đơn mới #' + order.no + ' · ' + title + ' · ' + order.name;

  var C = { ink: '#1c1714', muted: '#74695d', line: '#e8dfd1', bg: '#f4eee3', card: '#fbf8f2', brand: '#b0471a', zalo: '#0068ff' };
  var row = function (label, value) {
    return '<tr><td style="padding:10px 0;border-bottom:1px solid ' + C.line + ';color:' + C.muted + ';font-size:13px;width:120px;vertical-align:top">' + label +
      '</td><td style="padding:10px 0;border-bottom:1px solid ' + C.line + ';color:' + C.ink + ';font-size:15px;vertical-align:top">' + value + '</td></tr>';
  };
  var button = function (href, text, bg, fg, border) {
    return '<a href="' + esc_(href) + '" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;border-radius:999px;background:' + bg + ';color:' + fg +
      ';border:1px solid ' + (border || bg) + ';font-size:14px;font-weight:700;text-decoration:none">' + text + '</a>';
  };
  var dash = '<span style="color:' + C.muted + '">—</span>';

  var html =
    '<div style="margin:0;padding:24px 12px;background:' + C.bg + ';font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Arial,sans-serif">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:' + C.card + ';border:1px solid ' + C.line + ';border-radius:16px;overflow:hidden">' +
    // header
    '<tr><td style="background:' + C.ink + ';padding:18px 24px">' +
      '<div style="color:#f4eee3;font-size:13px;letter-spacing:.12em;text-transform:uppercase;font-weight:700">J.guitar · Đơn đặt hàng mới</div>' +
      '<div style="color:#c2b2a1;font-size:13px;margin-top:4px">Đơn #' + order.no + ' · ' + when + '</div>' +
    '</td></tr>' +
    // guitar(s)
    (multi
      ? '<tr><td style="padding:22px 24px 6px">' +
          '<div style="color:' + C.muted + ';font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">' + items.length + ' mẫu đàn · ' + esc_(order.qty) + ' sản phẩm</div>' +
          '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px">' +
          items.map(function (it) {
            var url = getSiteUrl_() + '/san-pham/' + encodeURIComponent(it.id);
            return '<tr><td style="padding:10px 0;border-bottom:1px solid ' + C.line + ';font-size:15px;color:' + C.ink + '">' +
              '<a href="' + esc_(url) + '" style="color:' + C.ink + ';font-weight:700;text-decoration:none">' + esc_(it.title) + '</a>' +
              '<div style="color:' + C.muted + ';font-size:13px;margin-top:2px">' + esc_(it.type) + ' · ' + esc_(it.priceText) + ' × ' + esc_(it.qty) + '</div></td>' +
              '<td style="padding:10px 0;border-bottom:1px solid ' + C.line + ';text-align:right;white-space:nowrap;font-weight:800;color:' + C.brand + ';font-size:15px">' + esc_(it.lineText) + '</td></tr>';
          }).join('') +
          '<tr><td style="padding:12px 0 0;font-size:14px;color:' + C.muted + '">Tổng cộng</td>' +
          '<td style="padding:12px 0 0;text-align:right;font-size:20px;font-weight:800;color:' + C.brand + '">' + esc_(order.totalText) + '</td></tr>' +
          '</table></td></tr>'
      : '<tr><td style="padding:22px 24px 6px">' +
          (type ? '<div style="display:inline-block;padding:4px 10px;border-radius:999px;background:#fbe9dd;color:' + C.brand + ';font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">' + esc_(type) + '</div>' : '') +
          '<div style="margin-top:10px;color:' + C.ink + ';font-size:22px;font-weight:800;line-height:1.25">' + esc_(title) + '</div>' +
          '<div style="margin-top:4px;color:' + C.brand + ';font-size:20px;font-weight:800">' + esc_(price) +
            (order.qty !== '1' ? ' <span style="color:' + C.muted + ';font-size:14px;font-weight:600">× ' + esc_(order.qty) + '</span>' : '') + '</div>' +
          (order.qty !== '1' && order.totalText ? '<div style="margin-top:2px;color:' + C.muted + ';font-size:14px">Tổng: <b style="color:' + C.ink + '">' + esc_(order.totalText) + '</b></div>' : '') +
        '</td></tr>') +
    // details
    '<tr><td style="padding:10px 24px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' +
      row('Khách hàng', '<b>' + esc_(order.name) + '</b>') +
      row('Điện thoại', '<a href="tel:' + order.phone + '" style="color:' + C.ink + ';font-weight:700;text-decoration:none">' + phoneText + '</a>') +
      row('Số lượng', esc_(order.qty)) +
      row('Nhận hàng', esc_(order.ship)) +
      row('Địa chỉ', order.addr ? esc_(order.addr) : (shop ? '<span style="color:' + C.muted + '">Khách đến shop</span>' : dash)) +
      row('Ghi chú', order.note ? esc_(order.note).replace(/\n/g, '<br>') : dash) +
    '</table></td></tr>' +
    // actions
    '<tr><td style="padding:18px 24px 14px">' +
      button('tel:' + order.phone, 'Gọi khách', C.brand, '#ffffff') +
      button('https://zalo.me/' + order.phone, 'Nhắn Zalo', C.zalo, '#ffffff') +
      button(sheetUrl, 'Mở bảng đơn hàng', '#ffffff', C.ink, C.line) +
      (productUrl ? button(productUrl, 'Xem đàn trên web', '#ffffff', C.ink, C.line) : '') +
    '</td></tr>' +
    '<tr><td style="padding:14px 24px 20px;border-top:1px solid ' + C.line + ';color:' + C.muted + ';font-size:12px;line-height:1.5">' +
      'Gọi xác nhận cho khách sớm. Cập nhật cột <b>Trạng thái</b> trong bảng đơn hàng sau khi xử lý.' +
    '</td></tr>' +
    '</table></div>';

  var text =
    'J.GUITAR – ĐƠN MỚI #' + order.no + ' (' + when + ')\n\n' +
    (multi
      ? 'Đàn:\n' + items.map(function (it) { return '  - ' + it.title + ' × ' + it.qty + ' – ' + it.lineText; }).join('\n') + '\n' +
        'Tổng:       ' + order.totalText + '\n\n'
      : 'Đàn:        ' + title + (price ? ' – ' + price : '') + '\n' +
        'Số lượng:   ' + order.qty + '\n' + (order.totalText ? 'Tổng:       ' + order.totalText + '\n' : '') + '\n') +
    'Khách:      ' + order.name + '\n' +
    'Điện thoại: ' + phoneText + '\n' +
    'Nhận hàng:  ' + order.ship + '\n' +
    'Địa chỉ:    ' + (order.addr || (shop ? 'Khách đến shop' : '—')) + '\n' +
    'Ghi chú:    ' + (order.note || '—') + '\n\n' +
    'Bảng đơn hàng: ' + sheetUrl + '\n' + (productUrl ? 'Xem đàn: ' + productUrl + '\n' : '');

  MailApp.sendEmail({ to: to, subject: subject, body: text, htmlBody: html, name: 'J.guitar Website' });
}

function esc_(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) {
  return String(v == null ? '' : v).trim().slice(0, max);
}

// Chặn "formula injection": nội dung khách gõ bắt đầu bằng = + - @ sẽ được ghi như chữ thường.
function safe_(s) {
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
