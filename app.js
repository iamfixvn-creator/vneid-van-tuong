
const data = window.VNEID_DATA;
const icons = ["▤","▣","◈","▦","✚","↗","▰","▧","⌂","▥","₫","♡"];
let filter = "all";
const $ = s => document.querySelector(s);

const guides = {
  birth: {
    title: "Hướng dẫn tích hợp Giấy khai sinh",
    steps: [
      "Mở ứng dụng VNeID trên điện thoại và đăng nhập tài khoản định danh điện tử mức độ 2.",
      "Tại màn hình Trang chủ, nếu xuất hiện thông báo chờ xác nhận tích hợp, chọn Truy cập chức năng và tích hợp Giấy khai sinh nếu có.",
      "Cập nhật thủ công: Tại màn hình chính, chọn Nhóm dịch vụ → Dịch vụ khác.",
      "Chọn Cung cấp thông tin cho CQNN (Cơ quan nhà nước).",
      "Xác thực bằng mật khẩu Passcode 6 chữ số hoặc phương thức xác thực được ứng dụng yêu cầu.",
      "Chọn Tạo mới (nếu có), sau đó chọn loại thông tin Giấy khai sinh.",
      "Nhập đầy đủ thông tin theo yêu cầu như ngày cấp, nơi cấp và các thông tin liên quan.",
      "Chụp hoặc tải lên ảnh Giấy khai sinh rõ nét, đầy đủ các góc.",
      "Kiểm tra lại thông tin, xác nhận nội dung kê khai chính xác và nhấn Gửi yêu cầu.",
      "Theo dõi kết quả xử lý trên ứng dụng VNeID. Khi được phê duyệt, kiểm tra lại thông tin giấy tờ."
    ],
    note: "Ảnh giấy khai sinh cần rõ nét, không bị mất góc hoặc lóa sáng. Hướng dẫn này áp dụng cho giấy khai sinh của người đứng tên tài khoản; trường hợp trẻ em cần thực hiện theo hướng dẫn dành cho người đại diện hợp pháp.",
    source: "https://sabinh.quangngai.gov.vn/tin-tuc/-huong-dan-tich-hop-giay-khai-sinh-tren-ung-dung-vneid.html",
    sourceName: "UBND xã Sa Bình – Quảng Ngãi"
  },

  bank: {
    title: "Hướng dẫn tích hợp Tài khoản thanh toán",
    steps: [
      "Mở ứng dụng VNeID và đăng nhập tài khoản định danh điện tử mức độ 2.",
      "Tại màn hình chính, chọn Ví giấy tờ.",
      "Chọn Tích hợp giấy tờ.",
      "Chọn Tạo mới yêu cầu.",
      "Tại mục loại thông tin, chọn Tài khoản thanh toán.",
      "Chọn ngân hàng hoặc đơn vị cung cấp dịch vụ tương ứng.",
      "Nhập số tài khoản, số thẻ hoặc thông tin ví điện tử theo yêu cầu.",
      "Kiểm tra lại thông tin đã khai báo, tích chọn xác nhận thông tin chính xác.",
      "Nhấn Gửi yêu cầu và chờ hệ thống tra cứu, xác thực.",
      "Sau khi được phê duyệt, vào Ví giấy tờ → Tài khoản thanh toán để kiểm tra thông tin."
    ],
    note: "Sử dụng tài khoản thanh toán của chính mình và nhập đúng thông tin. Tuyệt đối không cung cấp mật khẩu ngân hàng, mã PIN, mã OTP cho người khác hoặc người tự xưng hỗ trợ tích hợp.",
    source: "https://baochinhphu.vn/nguoi-dan-co-the-tich-hop-tai-khoan-thanh-toan-tai-khoan-nhan-an-sinh-xa-hoi-tren-vneid-102260811095627774.htm",
    sourceName: "Báo Điện tử Chính phủ"
  },

  social: {
    title: "Hướng dẫn tích hợp Tài khoản hưởng an sinh xã hội",
    steps: [
      "Mở ứng dụng VNeID và đăng nhập tài khoản định danh điện tử mức độ 2.",
      "Tại màn hình chính, chọn An sinh xã hội.",
      "Chọn Tài khoản hưởng an sinh xã hội.",
      "Nhập số tài khoản ngân hàng hoặc tài khoản Mobile Money dùng để nhận tiền.",
      "Nhập Passcode VNeID gồm 6 chữ số khi ứng dụng yêu cầu.",
      "Điền đầy đủ thông tin cá nhân theo biểu mẫu hiển thị.",
      "Đọc nội dung chia sẻ dữ liệu, tích chọn Tôi đã đọc mục đích chia sẻ... và nhấn Tiếp tục.",
      "Thực hiện các bước tiếp theo theo hướng dẫn trên ứng dụng.",
      "Nhấn Gửi thông tin và chờ thông báo xác nhận đăng ký thành công."
    ],
    note: "Cần có tài khoản VNeID mức độ 2 và tài khoản ngân hàng hoặc Mobile Money phù hợp. Kiểm tra kỹ số tài khoản trước khi gửi. Không cung cấp mật khẩu hoặc mã OTP ngân hàng cho bất kỳ ai.",
    source: "https://xaydungchinhsach.chinhphu.vn/huong-dan-tich-hop-tai-khoan-huong-an-sinh-xa-hoi-tren-vneid-119260313092010222.htm",
    sourceName: "Báo Điện tử Chính phủ"
  },

  phone: {
    title: "Hướng dẫn xác nhận Số thuê bao di động",
    steps: [
      "Mở ứng dụng VNeID và đăng nhập tài khoản.",
      "Tại màn hình Trang chủ, nếu xuất hiện thông báo chờ xác nhận tích hợp số điện thoại, chọn Truy cập chức năng.",
      "Xác thực bằng Passcode, vân tay hoặc khuôn mặt theo yêu cầu.",
      "Chọn Số điện thoại.",
      "Chọn yêu cầu tích hợp để xem chi tiết số thuê bao và thông tin liên quan.",
      "Kiểm tra số điện thoại và thông tin thuê bao được hiển thị.",
      "Nếu đúng là số mình đang sử dụng, chọn Đang sử dụng số thuê bao hoặc lựa chọn xác nhận thông tin chính xác theo giao diện hiển thị, sau đó nhấn Xác nhận.",
      "Nếu không phải số mình đang sử dụng, chọn Không sử dụng số thuê bao và xác nhận theo hướng dẫn.",
      "Sau khi hoàn tất, có thể vào Ví giấy tờ → Số điện thoại để kiểm tra thông tin đã xác nhận."
    ],
    note: "Chỉ xác nhận những số điện thoại thực tế mình đang sử dụng. Không xác nhận số lạ hoặc số của người khác. Nếu thông tin thuê bao không chính xác, liên hệ nhà mạng để được kiểm tra, cập nhật.",
    source: "https://xaydungchinhsach.chinhphu.vn/huong-dan-tu-xac-thuc-sim-chinh-phu-tren-vneid-119260414101626007.htm",
    sourceName: "Báo Điện tử Chính phủ"
  },

  health: {
    title: "Hướng dẫn sử dụng Sổ sức khỏe điện tử",
    steps: [
      "Cài đặt hoặc cập nhật ứng dụng VNeID lên phiên bản mới nhất.",
      "Mở ứng dụng và đăng nhập tài khoản định danh điện tử mức độ 2.",
      "Nếu chưa tích hợp thẻ BHYT, vào Ví giấy tờ → Tích hợp giấy tờ → Tạo mới yêu cầu.",
      "Chọn Thẻ bảo hiểm y tế, nhập đơn vị cấp thẻ và số thẻ BHYT theo yêu cầu.",
      "Kiểm tra thông tin, xác nhận chính xác và nhấn Gửi yêu cầu. Chờ hệ thống xác thực.",
      "Quay về màn hình chính, chọn Hồ sơ sức khỏe → Sổ sức khỏe điện tử.",
      "Nhập Passcode hoặc xác thực theo yêu cầu của ứng dụng.",
      "Chọn Cập nhật dữ liệu nếu có chức năng này để đồng bộ thông tin khám, chữa bệnh.",
      "Chọn khoảng thời gian cần tra cứu để xem lịch sử khám bệnh, kết quả xét nghiệm và thông tin y tế được cập nhật."
    ],
    note: "Sổ sức khỏe điện tử hiển thị dữ liệu đã được cơ sở khám, chữa bệnh cập nhật và liên thông. Nếu chưa thấy lịch sử khám bệnh, người dân nên kiểm tra lại sau hoặc liên hệ cơ sở y tế. Việc tích hợp thẻ BHYT là bước hỗ trợ khai thác dữ liệu, không có nghĩa mọi dữ liệu khám chữa bệnh đều xuất hiện ngay.",
    source: "https://chiminh.haiphong.gov.vn/tin-tuc-su-kien/huong-dan-tich-hop-va-truy-cap-so-suc-khoe-dien-tu-tren-ung-dung-vneid-879871",
    sourceName: "Hướng dẫn của cơ quan nhà nước"
  }
};

// Tạo vùng hướng dẫn trong cửa sổ QR
const modalBox = $(".modal-box");
let guideBox = $("#modalSteps");

if (!guideBox) {
  guideBox = document.createElement("div");
  guideBox.id = "modalSteps";
  $("#modalDesc").after(guideBox);
}

const guideStyle = document.createElement("style");
guideStyle.textContent = `
.modal-box {
  max-height: 92vh;
  overflow-y: auto;
}
#modalSteps {
  text-align: left;
  margin: 18px 0;
}
#modalSteps h4 {
  color: #123b62;
  font-size: 16px;
  margin: 16px 0 12px;
}
#modalSteps ol {
  padding-left: 27px;
  margin: 0;
}
#modalSteps li {
  color: #40566d;
  font-size: 14px;
  line-height: 1.8;
  padding: 0 0 10px 5px;
}
#modalSteps li::marker {
  color: #0b568a;
  font-weight: 800;
}
#modalSteps .guide-note {
  background: #fff8e9;
  border-left: 3px solid #d1ad5e;
  padding: 12px;
  margin: 15px 0;
  color: #765f32;
  font-size: 13px;
  line-height: 1.8;
}
#modalSteps .guide-source {
  display: inline-block;
  color: #0b568a;
  font-size: 13px;
  font-weight: 700;
  margin: 5px 0 12px;
}
#modalQr {
  width: 200px;
  height: 200px;
}
@media(max-width:600px) {
  .modal-box { padding: 22px 17px; }
  #modalSteps li { font-size: 14px; }
}
`;
document.head.appendChild(guideStyle);

function card(item, index) {
  const qr = item.qr
    ? `<span class="doc-link">Xem mã QR / hướng dẫn <span>↗</span></span>`
    : `<span class="doc-link">Mở cổng thông tin liên quan <span>↗</span></span>`;

  return `
    <article class="doc-card" tabindex="0" role="button" data-id="${item.id}">
      <div class="doc-icon">${icons[index % icons.length]}</div>
      <div class="doc-content">
        <div class="doc-top">
          <h4>${item.name}</h4>
          <span class="tag">${item.tag}</span>
        </div>
        <p>${item.desc}</p>
        ${qr}
      </div>
    </article>`;
}

function render() {
  const q = $("#search").value.trim().toLocaleLowerCase("vi");

  const list = data.items.filter(x =>
    (filter === "all" || x.group === filter) &&
    (`${x.name} ${x.desc}`).toLocaleLowerCase("vi").includes(q)
  );

  $("#basicCards").innerHTML = list
    .filter(x => x.group === "basic")
    .map(x => card(x, data.items.indexOf(x))).join("");

  $("#otherCards").innerHTML = list
    .filter(x => x.group === "other")
    .map(x => card(x, data.items.indexOf(x))).join("");

  document.querySelector(".group-title").style.display =
    (filter === "other" || !list.some(x => x.group === "basic")) ? "none" : "flex";

  document.querySelector(".other-title").style.display =
    (filter === "basic" || !list.some(x => x.group === "other")) ? "none" : "flex";

  $("#empty").hidden = list.length !== 0;

  document.querySelectorAll(".doc-card").forEach(el => {
    el.addEventListener("click", () => openItem(el.dataset.id));
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openItem(el.dataset.id);
      }
    });
  });
}

function openItem(id) {
  const item = data.items.find(x => x.id === id);
  if (!item) return;

  if (!item.qr) {
    window.open(item.url, "_blank", "noopener");
    return;
  }

  $("#modalTitle").textContent = item.name;
  $("#modalDesc").textContent = item.desc;
  $("#modalQr").src = "assets/qr/" + encodeURIComponent(item.qr);
  $("#openDrive").href = item.url;

  // Hiển thị hướng dẫn bằng chữ nếu là 1 trong 05 mục cơ bản
  const guide = guides[id];
  guideBox.replaceChildren();

  if (guide) {
    const heading = document.createElement("h4");
    heading.textContent = guide.title;
    guideBox.appendChild(heading);

    const ol = document.createElement("ol");

    guide.steps.forEach(step => {
      const li = document.createElement("li");
      li.textContent = step;
      ol.appendChild(li);
    });

    guideBox.appendChild(ol);

    const note = document.createElement("div");
    note.className = "guide-note";
    note.textContent = "LƯU Ý: " + guide.note;
    guideBox.appendChild(note);

    const source = document.createElement("a");
    source.className = "guide-source";
    source.href = guide.source;
    source.target = "_blank";
    source.rel = "noopener";
    source.textContent = "Nguồn tham khảo: " + guide.sourceName + " ↗";
    guideBox.appendChild(source);
  }

  guideBox.style.display = guide ? "block" : "none";

  $("#saveQr").onclick = () => {
    const a = document.createElement("a");
    a.href = $("#modalQr").src;
    a.download = item.qr;
    a.click();
  };

  $("#qrModal").classList.add("show");
  $("#qrModal").setAttribute("aria-hidden", "false");
}

document.querySelectorAll(".tab").forEach(b => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    filter = b.dataset.filter;
    render();
  });
});

$("#search").addEventListener("input", render);

document.querySelectorAll("[data-close]").forEach(x => {
  x.addEventListener("click", () => {
    $("#qrModal").classList.remove("show");
    $("#qrModal").setAttribute("aria-hidden", "true");
  });
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    $("#qrModal").classList.remove("show");
    $("#qrModal").setAttribute("aria-hidden", "true");
  }
});

$("#menuBtn").addEventListener("click", () => {
  document.querySelector(".nav nav").classList.toggle("open");
});

render();
