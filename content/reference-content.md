# Nội dung tham chiếu: Thiệp mời chung vui

Nguồn duy nhất cho thông tin đám cưới là ảnh thiệp gốc được dùng khi trích nội dung; file ảnh hiện không có trong thư mục `images/`.
Ngày trích nội dung: 01/11/2026. Thiết kế và luồng tham khảo website tĩnh `thiep-cuoi-online`, không dùng dữ liệu cặp đôi mẫu.

## Thông tin từ ảnh

| Trường | Nội dung |
| --- | --- |
| Chú rể | Phạm Minh Tuấn |
| Cô dâu | Dương Thị Minh Tâm |
| Bố chú rể | Phạm Văn Linh |
| Mẹ chú rể | Nguyễn Thị Khanh |
| Bố cô dâu | Dương Trung Dũng |
| Mẹ cô dâu | Nguyễn Thị Thu Hoàn |
| Ngày dương lịch | Chủ nhật, 03/01/2027 |
| Thời gian | 10 giờ 30, giờ Việt Nam (UTC+07:00) |
| Âm lịch in trên thiệp | Ngày 26 tháng 11 năm Bính Ngọ |
| Địa điểm | Nhà hàng Phố Mới |
| Địa chỉ | Đường Tình Yêu - Xã Tứ Kỳ - TP. Hải Phòng |
| URL chỉ đường hiện dùng | https://maps.app.goo.gl/L41c6qVcyZ3sBKxB6 |

Liên kết chỉ đường hiện dùng do gia đình cung cấp. Ngày âm lịch được chép nguyên theo thiệp, chưa đối chiếu độc lập với lịch âm.

## Lời mời nguyên văn

> TRÂN TRỌNG KÍNH MỜI
>
> TỚI DỰ BỮA CƠM THÂN MẬT
> MỪNG LỄ THÀNH HÔN CÙNG GIA ĐÌNH CHÚNG TÔI
>
> Phạm Minh Tuấn
> & Dương Thị Minh Tâm
>
> VÀO HỒI 10 GIỜ 30, CHỦ NHẬT
> 03.01.2027
> (Tức ngày 26 tháng 11 năm Bính Ngọ)
>
> TẠI: NHÀ HÀNG PHỐ MỚI
> Đường Tình Yêu - Xã Tứ Kỳ - TP. Hải Phòng
>
> Rất hân hạnh được đón Tiếp!

Phần còn lại của thiệp:

> SAVE the DATE - 03/01/2027
>
> Lễ Thành Hôn
>
> Sự hiện diện của Quý vị là niềm vinh hạnh
> cho gia đình chúng tôi!

Dấu `&` giữa tên đôi được dùng để diễn đạt biểu tượng hai trái tim trên thiệp.

## Phạm vi website

- Website `tuantam.love` là thiệp báo hỷ phía nhà trai; lịch tiệc trên đây chỉ dành cho sự kiện nhà trai.
- Tên bố mẹ nhà gái đã có trong ảnh nên được hiển thị đúng theo thiệp. Thời gian, địa điểm sự kiện riêng của nhà gái chưa có; sẽ bổ sung tại repo `tamtuan.love`, không suy đoán hay dùng chung lịch nhà trai.
- Không có số điện thoại, thông tin ngân hàng hoặc nội dung chuyện tình. RSVP nhà trai lưu vào tab riêng `RSVP_GROOM`; endpoint cần được triển khai riêng trước khi bật gửi.
- Chưa có ảnh cưới thật. Dùng ảnh PNG hoạt hình tự tạo `images/couple-default.png`; mã tạo ảnh nằm ở `tools/generate-art.swift`.
- Chưa có nhạc được cung cấp riêng cho website này; không sao chép bản nhạc của thiệp mẫu.

## Thiết kế và luồng

- Đỏ thiệp cưới, nền trắng và hồng nhạt, điểm nhấn lá xanh; chữ serif mềm mại.
- Tên đôi, ngày và minh họa trên màn hình đầu; nút mở thiệp dẫn đến lời mời và hiệu ứng trái tim.
- Lời mời, tên đôi và bố mẹ hai bên; lịch tháng 01/2027 đánh dấu ngày 03; khối giờ và địa điểm; đếm ngược theo múi giờ Việt Nam.
- Chỉ đường bằng liên kết Maps nhà trai cung cấp; tải lịch hẹn `.ics` với thời lượng 3 giờ ước tính (thiệp không ghi giờ kết thúc).
- Nút tự cuộn mặc định tắt; dừng khi khách cuộn tay, dùng bàn phím hoặc mở ảnh. Tôn trọng tùy chọn giảm chuyển động.
- Ảnh thiệp gốc có thể mở lớn; đóng bằng nút, phím Escape hoặc chạm nền bên ngoài.

## Cập nhật sau

1. Lưu ảnh thật vào `images/`, đổi `heroImage` trong `config.js`; ảnh dọc phù hợp khung minh họa hiện tại.
2. Bổ sung gallery khi đã có ảnh cưới thật, không tạo album ảnh giả.
3. Bổ sung liên hệ và QR mừng cưới khi có thông tin chính thức.
4. Tạo website riêng cho nhà gái khi có thiệp hoặc thông tin sự kiện tương ứng.
