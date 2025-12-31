class NhanVien {
    constructor(taiKhoan, hoTen, email, matKhau, ngayLam, luongCoBan, chucVu, gioLam) {
        this.taiKhoan = taiKhoan;
        this.hoTen = hoTen;
        this.email = email;
        this.matKhau = matKhau;
        this.ngayLam = ngayLam;
        this.luongCoBan = parseFloat(luongCoBan);
        this.chucVu = chucVu;
        this.gioLam = parseFloat(gioLam);
        this.tongLuong = this.tinhTongLuong();
        this.loaiNhanVien = this.xepLoaiNhanVien();
    }

    tinhTongLuong() {
        let heSo = 1;
        switch (this.chucVu) {
            case "Giám đốc":
                heSo = 3;
                break;
            case "Trưởng Phòng":
                heSo = 2;
                break;
            case "Nhân Viên":
                heSo = 1;
                break;
            default:
                heSo = 1;
        }
        return this.luongCoBan * heSo * (this.gioLam / 160);
    }

    xepLoaiNhanVien() {
        if (this.gioLam >= 192) {
            return "Xuất sắc";
        } else if (this.gioLam >= 176) {
            return "Giỏi";
        } else if (this.gioLam >= 160) {
            return "Khá";
        } else {
            return "Trung bình";
        }
    }
}

let danhSachNhanVien = [];

function formatCurrency(amount) {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(amount);
}

function formatDate(dateString) {
    if (!dateString) return "";
    let date = new Date(dateString);
    let day = String(date.getDate()).padStart(2, "0");
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

function removeVietnameseAccents(str) {
    if (!str) return "";
    str = str.toLowerCase();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
    str = str.replace(/đ/g, "d");
    return str;
}

window.hienThiDanhSachNhanVien = function (filterLoai = "") {
    let tableDanhSach = document.querySelector("#tableDanhSach");
    if (!tableDanhSach) {
        return;
    }

    let danhSachHienThi = danhSachNhanVien;
    if (filterLoai && filterLoai.trim() !== "") {
        let searchTerm = removeVietnameseAccents(filterLoai.trim());
        danhSachHienThi = danhSachNhanVien.filter(function (nv) {
            let loaiNhanVienNormalized = removeVietnameseAccents(nv.loaiNhanVien);
            return loaiNhanVienNormalized.includes(searchTerm);
        });
    }

    let htmlTr = "";
    if (danhSachHienThi.length === 0) {
        htmlTr = `
      <tr>
        <td colspan="8" class="text-center">Không tìm thấy nhân viên nào</td>
      </tr>
    `;
    } else {
        for (let index in danhSachHienThi) {
            let nv = danhSachHienThi[index];
            let indexGoc = danhSachNhanVien.indexOf(nv);
            htmlTr += `
        <tr>
          <td>${nv.taiKhoan}</td>
          <td>${nv.hoTen}</td>
          <td>${nv.email}</td>
          <td>${formatDate(nv.ngayLam)}</td>
          <td>${nv.chucVu}</td>
          <td>${formatCurrency(nv.tongLuong)}</td>
          <td>${nv.loaiNhanVien}</td>
          <td>
            <button class="btn btn-warning btn-sm" onclick="suaNhanVien(${indexGoc})">
              <i class="fa fa-edit"></i>
            </button>
            <button class="btn btn-danger btn-sm" onclick="xoaNhanVien(${indexGoc})">
              <i class="fa fa-trash"></i>
            </button>
          </td>
        </tr>
      `;
        }
    }
    tableDanhSach.innerHTML = htmlTr;
};

function xoaForm() {
    let arrInput = document.querySelectorAll("#form_nhanvien .form-control");
    for (let input of arrInput) {
        input.value = "";
        if (input.style) {
            input.style.color = "#000";
        }
    }
    let select = document.querySelector("#chucvu");
    if (select) {
        select.value = select.options[0].value;
    }
}

document.querySelector("#btnThemNV").onclick = function () {
    let nhanVien = {};
    let arrInput = document.querySelectorAll("#form_nhanvien .form-control");
    for (let input of arrInput) {
        let { id, value, style } = input;
        nhanVien[id] = value;
        if (style) {
            style.color = "#000";
        }
    }

    let nv = new NhanVien(
        nhanVien.tknv || "",
        nhanVien.name || "",
        nhanVien.email || "",
        nhanVien.password || "",
        nhanVien.datepicker || "",
        nhanVien.luongCB || 0,
        nhanVien.chucvu || "",
        nhanVien.gioLam || 0
    );

    danhSachNhanVien.push(nv);
    console.log(nv);
    hienThiDanhSachNhanVien();
    xoaForm();
    $("#myModal").modal("hide");
};

let indexSua = -1;

window.suaNhanVien = function (index) {
    indexSua = index;
    let nv = danhSachNhanVien[index];

    let arrInput = document.querySelectorAll("#form_nhanvien .form-control");
    for (let input of arrInput) {
        let { id } = input;
        if (id === "tknv") input.value = nv.taiKhoan;
        else if (id === "name") input.value = nv.hoTen;
        else if (id === "email") input.value = nv.email;
        else if (id === "password") input.value = nv.matKhau;
        else if (id === "datepicker") input.value = nv.ngayLam;
        else if (id === "luongCB") input.value = nv.luongCoBan;
        else if (id === "chucvu") input.value = nv.chucVu;
        else if (id === "gioLam") input.value = nv.gioLam;
    }

    document.querySelector("#btnThemNV").style.display = "none";
    document.querySelector("#btnCapNhat").style.display = "inline-block";
    document.querySelector("#header-title").textContent = "Cập nhật nhân viên";

    $("#myModal").modal("show");
};

document.querySelector("#btnCapNhat").onclick = function () {
    if (indexSua === -1) return;

    let nv = danhSachNhanVien[indexSua];
    let arrInput = document.querySelectorAll("#form_nhanvien .form-control");

    for (let input of arrInput) {
        let { id, value } = input;
        if (id === "tknv") nv.taiKhoan = value;
        else if (id === "name") nv.hoTen = value;
        else if (id === "email") nv.email = value;
        else if (id === "password") nv.matKhau = value;
        else if (id === "datepicker") nv.ngayLam = value;
        else if (id === "luongCB") nv.luongCoBan = parseFloat(value) || 0;
        else if (id === "chucvu") nv.chucVu = value;
        else if (id === "gioLam") nv.gioLam = parseFloat(value) || 0;
    }

    nv.tongLuong = nv.tinhTongLuong();
    nv.loaiNhanVien = nv.xepLoaiNhanVien();

    hienThiDanhSachNhanVien();
    xoaForm();
    $("#myModal").modal("hide");

    document.querySelector("#btnThemNV").style.display = "inline-block";
    document.querySelector("#btnCapNhat").style.display = "none";
    document.querySelector("#header-title").textContent = "Thêm nhân viên";
    indexSua = -1;
};

window.xoaNhanVien = function (index) {
    if (confirm("Bạn có chắc chắn muốn xóa nhân viên này?")) {
        danhSachNhanVien.splice(index, 1);
        hienThiDanhSachNhanVien();
    }
};

document.querySelector("#btnThem").onclick = function () {
    xoaForm();
    document.querySelector("#btnThemNV").style.display = "inline-block";
    document.querySelector("#btnCapNhat").style.display = "none";
    document.querySelector("#header-title").textContent = "Thêm nhân viên";
    indexSua = -1;
};

document.querySelector("#btnInDanhSach").onclick = function () {
    let printWindow = window.open("", "_blank");
    let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Danh sách nhân viên</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
        }
        h1 {
          text-align: center;
          color: #333;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }
        th, td {
          border: 1px solid #ddd;
          padding: 8px;
          text-align: left;
        }
        th {
          background-color: #4CAF50;
          color: white;
          font-weight: bold;
        }
        tr:nth-child(even) {
          background-color: #f2f2f2;
        }
        @media print {
          body {
            margin: 0;
            padding: 10px;
          }
          @page {
            margin: 1cm;
          }
        }
      </style>
    </head>
    <body>
      <h1>DANH SÁCH NHÂN VIÊN</h1>
      <table>
        <thead>
          <tr>
            <th>STT</th>
            <th>Tài khoản</th>
            <th>Họ và tên</th>
            <th>Email</th>
            <th>Ngày làm</th>
            <th>Chức vụ</th>
            <th>Tổng lương</th>
            <th>Xếp loại</th>
          </tr>
        </thead>
        <tbody>
  `;

    if (danhSachNhanVien.length === 0) {
        htmlContent += `
          <tr>
            <td colspan="8" style="text-align: center;">Chưa có nhân viên nào</td>
          </tr>
    `;
    } else {
        let stt = 1;
        for (let nv of danhSachNhanVien) {
            htmlContent += `
          <tr>
            <td>${stt}</td>
            <td>${nv.taiKhoan}</td>
            <td>${nv.hoTen}</td>
            <td>${nv.email}</td>
            <td>${formatDate(nv.ngayLam)}</td>
            <td>${nv.chucVu}</td>
            <td>${formatCurrency(nv.tongLuong)}</td>
            <td>${nv.loaiNhanVien}</td>
          </tr>
      `;
            stt++;
        }
    }

    htmlContent += `
        </tbody>
      </table>
      <p style="text-align: right; margin-top: 20px;">
        <small>Ngày in: ${new Date().toLocaleDateString("vi-VN")}</small>
      </p>
    </body>
    </html>
  `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(function () {
        printWindow.print();
    }, 250);
};

window.timKiemNhanVien = function () {
    let searchValue = document.querySelector("#searchName").value;
    hienThiDanhSachNhanVien(searchValue);
};

document.querySelector("#btnTimNV").onclick = function () {
    timKiemNhanVien();
};

document.querySelector("#searchName").addEventListener("input", function () {
    timKiemNhanVien();
});

document.querySelector("#searchName").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        timKiemNhanVien();
    }
});

document.querySelector("#btnDong").onclick = function () {
    xoaForm();
    document.querySelector("#btnThemNV").style.display = "inline-block";
    document.querySelector("#btnCapNhat").style.display = "none";
    document.querySelector("#header-title").textContent = "Thêm nhân viên";
    indexSua = -1;
};

$(document).ready(function () {
    hienThiDanhSachNhanVien();
});
