BÁO CÁO DỰ ÁN

XÂY DỰNG NỀN TẢNG WEB 3D TƯƠNG TÁC SỬ DỤNG THREE.JS

Đề tài: Thiết kế và phát triển ứng dụng web 3D giới thiệu cấu trúc thiết bị

Học viên thực hiện: Hồ Hoàng Trí

Vai trò: Trưởng nhóm phát triển, kiêm toàn bộ vị trí kỹ thuật (Front-end, Back-end logic, 3D Artist, UI/UX)

Thời gian thực hiện: 17 ngày (tương đương 80-100 giờ làm việc)

Môi trường phát triển: Visual Studio Code, Git, Chrome DevTools

---

MỤC LỤC

1. Mở đầu – Ý tưởng và bối cảnh
2. Mục tiêu dự án
3. Công nghệ sử dụng
4. Quy trình xây dựng website
5. Sơ đồ hệ thống và luồng dữ liệu
6. Các tính năng nổi bật
7. Đánh giá kết quả
8. Hướng phát triển trong tương lai
9. Kết luận

---

1. MỞ ĐẦU – Ý TƯỞNG VÀ BỐI CẢNH

Trong bối cảnh công nghệ số ngày càng thâm nhập sâu vào lĩnh vực giáo dục, việc ứng dụng đồ họa ba chiều tương tác trên nền tảng web trở thành một xu hướng tất yếu. Thay vì sử dụng các mô hình tĩnh, hình ảnh hai chiều hay video truyền thống, một website cho phép người dùng trực tiếp xoay, phóng to, thu nhỏ, và ẩn hiện từng bộ phận một cách trực quan sẽ nâng cao trải nghiệm học tập lên một tầm cao mới.

Xuất phát từ tư tưởng đó, dự án này được hình thành với mục tiêu xây dựng một website hoàn chỉnh, hiện đại, tích hợp mô hình ba chiều thời gian thực, do một cá nhân tự phát triển từ con số không, không sử dụng các nền tảng có sẵn như WordPress hay Wix. Báo cáo dưới đây trình bày một cách chi tiết và có hệ thống toàn bộ hành trình phát triển, từ khâu nghiên cứu, thiết kế, lập trình, kiểm thử đến tối ưu hóa.

---

2. MỤC TIÊU DỰ ÁN

Mục tiêu thứ nhất về kỹ thuật: Xây dựng ứng dụng web ba chiều hoàn chỉnh dựa trên WebGL và thư viện Three.js phiên bản r128.

Mục tiêu thứ hai về giao diện: Thiết kế responsive, chế độ nền tối, đẹp mắt, thân thiện với người dùng và đồng nhất về mặt thị giác.

Mục tiêu thứ ba về tương tác: Cho phép người dùng điều khiển camera (xoay, di chuyển, phóng to thu nhỏ), bật tắt từng thành phần, thay đổi chế độ xem một cách linh hoạt.

Mục tiêu thứ tư về hiệu năng: Đảm bảo số khung hình trên giây ổn định, duy trì ở mức tối thiểu 50 FPS trên các cấu hình máy tính phổ thông.

Mục tiêu thứ năm về sản phẩm: Tạo ra một website hoàn chỉnh, có thể triển khai lên hosting, sử dụng để báo cáo và thuyết trình một cách chuyên nghiệp.

---

3. CÔNG NGHỆ SỬ DỤNG

+--------------------+-----------+--------------------------------------------------+
| Công nghệ          | Phiên bản | Mục đích sử dụng                                 |
+--------------------+-----------+--------------------------------------------------+
| HTML5              | -         | Xây dựng cấu trúc và nội dung trang web         |
| CSS3               | -         | Định dạng giao diện, hiệu ứng, responsive       |
| JavaScript         | ES6       | Logic điều khiển, tương tác, xử lý sự kiện       |
| Three.js           | r128      | Tạo và hiển thị mô hình 3D, scene, camera, light |
| OrbitControls      | r128      | Điều khiển camera (xoay, pan, zoom)              |
| Intersection Observer | Native  | Hiệu ứng xuất hiện khi cuộn trang               |
| Google Fonts       | -         | Font chữ Inter và Roboto                         |
+--------------------+-----------+--------------------------------------------------+

Ghi chú quan trọng: Toàn bộ mã nguồn được viết thủ công, không sử dụng bất kỳ framework UI nào như Bootstrap hay Tailwind, cũng không sử dụng các CMS như WordPress hay Wix. Điều này giúp kiểm soát hoàn toàn chất lượng và tối ưu dung lượng tải trang.

---

4. QUY TRÌNH XÂY DỰNG WEBSITE

Quá trình phát triển được tổ chức theo mô hình vòng đời phát triển phần mềm với bảy giai đoạn tuần tự, mỗi giai đoạn có đầu vào, xử lý và đầu ra rõ ràng.

4.1. Giai đoạn 1: Nghiên cứu và phân tích yêu cầu

Công việc thực hiện:
- Nghiên cứu tài liệu chính thức của Three.js và OrbitControls.
- Tham khảo hơn hai mươi mã nguồn mẫu và video hướng dẫn từ cộng đồng lập trình viên quốc tế.
- Xác định phạm vi kỹ thuật: Sử dụng hình khối cơ bản (BoxGeometry, CylinderGeometry, TorusGeometry) để tạo mô hình nhằm đảm bảo hiệu năng và không phụ thuộc vào công cụ 3D chuyên dụng.
- Vẽ sơ đồ khối chức năng và xác định luồng tương tác chính.

Kết quả đạt được: Bản đặc tả yêu cầu chi tiết và kế hoạch phân bổ thời gian cho từng giai đoạn.

4.2. Giai đoạn 2: Thiết kế giao diện người dùng và trải nghiệm người dùng

Công việc thực hiện:
- Lựa chọn bảng màu chủ đạo: Nền tối mã màu 0a1929 tạo cảm giác công nghệ; màu nhấn xanh dương mã 00B4D8 và tím mã 9B59B6 tạo điểm nhấn thị giác.
- Xây dựng bố cục sử dụng CSS Grid và Flexbox để đảm bảo tính linh hoạt và dễ bảo trì.
- Thiết kế responsive với ba breakpoints (lớn hơn 1200px, từ 768px đến 1199px, nhỏ hơn 768px).
- Đảm bảo tỷ lệ tương phản màu sắc tối thiểu 4.5:1 cho văn bản theo tiêu chuẩn WCAG.

Kết quả đạt được: Thiết kế hoàn chỉnh được chuyển thành mã HTML và CSS.

4.3. Giai đoạn 3: Phát triển lõi ba chiều với Three.js

Công việc thực hiện bao gồm bốn phần chính:

Phần thứ nhất - Thiết lập scene, camera và renderer:
- Khởi tạo đối tượng Scene với màu nền và hiệu ứng sương mù (Fog).
- Thiết lập PerspectiveCamera với góc nhìn 60 độ, tỷ lệ khung hình động.
- Tạo WebGLRenderer với chế độ khử răng cưa và bật đổ bóng.

Phần thứ hai - Thiết lập hệ thống ánh sáng:
- AmbientLight: Ánh sáng nền, cường độ 0.4, giúp tránh vùng tối quá mức.
- DirectionalLight: Ánh sáng chính, cường độ 0.8, tạo khối và bóng đổ.
- FillLight: Ánh sáng bổ sung, cường độ 0.3, làm sáng các vùng tối còn lại.
- RimLight: Ánh sáng viền, cường độ 0.2, tạo hiệu ứng viền sáng quanh vật thể.

Phần thứ ba - Xây dựng mô hình từ hình học cơ bản:
Mỗi thành phần được tạo riêng lẻ bằng các hình học cơ bản, sau đó nhóm vào đối tượng Group để dễ dàng quản lý và điều khiển. Các thành phần bao gồm: khung máy, nam châm chính, ba cuộn dây gradient, cuộn dây RF, ống chụp, bàn bệnh nhân và hệ thống làm mát.

Phần thứ tư - Tích hợp điều khiển camera:
Sử dụng OrbitControls, cấu hình các tham số: bật quán tính với hệ số 0.05, khoảng cách tối thiểu 3, khoảng cách tối đa 20, tắt tự động xoay để người dùng chủ động điều khiển.

4.4. Giai đoạn 4: Thêm hiệu ứng trực quan

Ba hiệu ứng chính được triển khai:

Hiệu ứng đường sức từ: Sử dụng đối tượng Line và BufferGeometry để vẽ mười hai đường cong bao quanh nam châm, màu xanh lam bán trong suốt, tạo cảm giác về từ trường.

Hiệu ứng sóng RF: Tạo các hình cầu nhỏ dao động theo phương trình điều hòa, di chuyển theo quỹ đạo hình sin quanh cuộn dây RF.

Hiệu ứng tia quét: Một thanh sáng di chuyển qua lại trong lòng ống chụp, mô phỏng quá trình quét hình ảnh.

Cả ba hiệu ứng đều được cập nhật liên tục trong vòng lặp animate, sử dụng requestAnimationFrame.

4.5. Giai đoạn 5: Xây dựng bảng điều khiển

Bảng điều khiển được xây dựng bằng HTML thuần và JavaScript, đặt ở khu vực bên phải mô hình ba chiều, bao gồm các khu vực chức năng sau:

Khu vực chế độ xem: Bốn nút chuyển đổi giữa chế độ Đặc, Khung dây, X-Ray và Cắt lớp. Khi chuyển chế độ, hệ thống duyệt toàn bộ các vật thể trong scene và cập nhật thuộc tính material tương ứng.

Khu vực thành phần: Tám checkbox cho phép bật hoặc tắt từng thành phần của mô hình. Mỗi thành phần được liên kết với một đối tượng Group, việc bật tắt thực chất là thay đổi thuộc tính visible.

Khu vực tập trung camera: Mỗi thành phần có một nút kính lúp. Khi nhấn, hệ thống tính toán bounding box của thành phần đó, sau đó điều chỉnh camera đến vị trí tối ưu để thành phần lấp đầy khung hình.

Khu vực hiệu ứng: Bốn checkbox điều khiển hiển thị của đường sức từ, sóng RF, tia quét và nhãn chú thích.

Khu vực điều khiển: Các nút xoay trái, xoay phải và đặt lại camera, điều khiển trực tiếp đối tượng OrbitControls.

4.6. Giai đoạn 6: Phát triển hiệu ứng giao diện nâng cao

Các hiệu ứng giao diện được triển khai bao gồm:

Hiệu ứng xuất hiện khi cuộn: Sử dụng Intersection Observer API. Khi một phần tử lọt vào khung nhìn, nó sẽ tự động hiện ra với hiệu ứng mờ dần (fade-in) kết hợp trượt nhẹ từ dưới lên.

Hiệu ứng hover: Các nút bấm, thẻ thông tin và mốc thời gian khi di chuột qua sẽ có hiệu ứng thay đổi màu sắc, đổ bóng và phóng tỷ lệ nhẹ.

Hiệu ứng phát sáng: Sử dụng thuộc tính box-shadow và text-shadow với các giá trị màu vàng và tím để tạo cảm giác công nghệ cao.

Loading Indicator: Vòng tròn xoay và thanh tiến trình giả lập được hiển thị trong khi mô hình ba chiều đang được khởi tạo, sau đó tự động ẩn đi.

Nhãn ba chiều bám theo vật thể: Mỗi nhãn là một thẻ HTML được định vị tuyệt đối. Trong mỗi khung hình, vị trí ba chiều của vật thể được chiếu lên mặt phẳng hai chiều bằng phương thức vector.project, sau đó cập nhật tọa độ left và top cho nhãn.

4.7. Giai đoạn 7: Kiểm thử và tối ưu hiệu năng

Quá trình kiểm thử được thực hiện trên ba trình duyệt lớn (Chrome, Firefox, Edge) và năm thiết bị khác nhau (máy tính để bàn, máy tính xách tay, iPad, iPhone, điện thoại Android).

Sau đây là bảng tổng hợp các sự cố phát sinh và giải pháp:

+--------------------------------+---------------------------------------+---------------------------------------------+
| Sự cố                          | Nguyên nhân                           | Giải pháp                                   |
+--------------------------------+---------------------------------------+---------------------------------------------+
| Mô hình ba chiều quá tối       | Chỉ sử dụng một nguồn sáng chính      | Bổ sung ambient light và rim light          |
| Số khung hình trên giây thấp   | Số segment quá cao, quá nhiều đổ bóng | Giảm radialSegments từ 32 xuống 24, tắt     |
|                                |                                       | shadow cho các vật thể nhỏ                  |
| Giao diện bị vỡ trên điện      | Sử dụng đơn vị pixel cố định          | Chuyển sang đơn vị phần trăm, viewport      |
| thoại                          |                                       | width, height và hàm clamp                  |
| Nhãn chú thích bị lệch khi     | Vị trí chỉ được tính một lần          | Cập nhật vị trí trong vòng lặp animate      |
| xoay camera                    |                                       | bằng phương thức vector.project             |
| Thao tác kéo chuột bị giật     | Chưa bật chế độ quán tính             | Bật enableDamping và gọi controls.update    |
|                                |                                       | mỗi khung hình                               |
+--------------------------------+---------------------------------------+---------------------------------------------+

Kết quả sau tối ưu:
- Số khung hình trên giây trung bình đạt 55 đến 60.
- Thời gian tải trang lần đầu khoảng 0.9 đến 1.2 giây.
- Tổng dung lượng mã nguồn (HTML, CSS, JavaScript) khoảng 450 kilobyte.

---

5. SƠ ĐỒ HỆ THỐNG VÀ LUỒNG DỮ LIỆU

5.1. Sơ đồ kiến trúc tổng thể của website

+-----------------------------------------------------------------------+
|                           TRÌNH DUYỆT WEB                             |
+-----------------------------------------------------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------+
|                        TẦNG GIAO DIỆN NGƯỜI DÙNG                      |
|  +------------------+  +------------------+  +----------------------+ |
|  |  Thanh điều hướng |  |  Các section nội |  |  Bảng điều khiển     | |
|  |  (Navbar)        |  |  dung            |  |  (Control Panel)     | |
|  +------------------+  +------------------+  +----------------------+ |
+-----------------------------------------------------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------+
|                         TẦNG XỬ LÝ TRUNG TÂM                          |
|  +------------------------------------------------------------------+ |
|  |                    JavaScript (ES6)                              | |
|  |  - Khởi tạo Three.js                                             | |
|  |  - Quản lý scene, camera, renderer                               | |
|  |  - Xử lý sự kiện từ bảng điều khiển                              | |
|  |  - Cập nhật hiệu ứng theo thời gian thực (requestAnimationFrame) | |
|  +------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------+
|                      TẦNG ĐỒ HỌA (Three.js)                          |
|  +------------------+  +------------------+  +----------------------+ |
|  |  Scene (Cảnh)    |  |  Camera (Góc nhìn)|  |  Renderer (Kết xuất) | |
|  +------------------+  +------------------+  +----------------------+ |
|  |  Lights (Ánh sáng) |  |  Models (Mô hình) |  |  Effects (Hiệu ứng) | |
|  +------------------+  +------------------+  +----------------------+ |
+-----------------------------------------------------------------------+
                                      |
                                      v
+-----------------------------------------------------------------------+
|                     PHẦN CỨNG (GPU / WebGL)                           |
+-----------------------------------------------------------------------+

5.2. Sơ đồ luồng tương tác của người dùng

Người dùng tương tác với giao diện web
              |
              v
    +---------------------+
    | Sự kiện được kích   |
    | hoạt (click, change,|
    | scroll, mousemove)  |
    +---------------------+
              |
              v
    +---------------------+
    | JavaScript xử lý    |
    | sự kiện              |
    +---------------------+
              |
              +--------------------+--------------------+
              |                    |                    |
              v                    v                    v
    +---------------+    +---------------+    +---------------+
    | Thay đổi chế   |    | Bật/tắt thành |    | Điều khiển    |
    | độ xem         |    | phần hiển thị |    | camera        |
    +---------------+    +---------------+    +---------------+
              |                    |                    |
              v                    v                    v
    +---------------+    +---------------+    +---------------+
    | Duyệt scene,  |    | Set visible = |    | Cập nhật      |
    | cập nhật      |    | true / false  |    | controls      |
    | material      |    |               |    | object        |
    +---------------+    +---------------+    +---------------+
              |                    |                    |
              +--------------------+--------------------+
                                  |
                                  v
                        +-------------------+
                        | Three.js cập nhật |
                        | khung hình tiếp   |
                        | theo              |
                        +-------------------+
                                  |
                                  v
                        +-------------------+
                        | Hiển thị lên màn  |
                        | hình (renderer)   |
                        +-------------------+

5.3. Sơ đồ vòng lặp hoạt hình (Animation Loop)

Bắt đầu
   |
   v
+---------------------------------------+
| requestAnimationFrame(animate)        |
+---------------------------------------+
   |
   v
+---------------------------------------+
| Tính thời gian trôi qua (delta time)  |
+---------------------------------------+
   |
   v
+---------------------------------------+
| Cập nhật vị trí của sóng RF theo      |
| hàm sin(time * speed)                 |
+---------------------------------------+
   |
   v
+---------------------------------------+
| Cập nhật vị trí của tia quét (di      |
| chuyển qua lại)                       |
+---------------------------------------+
   |
   v
+---------------------------------------+
| Cập nhật vị trí nhãn chú thích bằng   |
| vector.project(camera)                |
+---------------------------------------+
   |
   v
+---------------------------------------+
| Cập nhật điều khiển camera (controls. |
| update) nếu bật quán tính             |
+---------------------------------------+
   |
   v
+---------------------------------------+
| Kết xuất khung hình mới               |
| (renderer.render(scene, camera))      |
+---------------------------------------+
   |
   v
Quay lại đầu vòng lặp

---

6. CÁC TÍNH NĂNG NỔI BẬT

Sau đây là danh sách mười tính năng chính của website:

Tính năng thứ nhất - Mô hình ba chiều đa thành phần: Tám nhóm đối tượng riêng biệt, mỗi nhóm có thể được ẩn hoặc hiện độc lập.

Tính năng thứ hai - Bốn chế độ quan sát: Bao gồm chế độ Đặc, Khung dây, X-Ray và Cắt lớp, đáp ứng các nhu cầu quan sát khác nhau.

Tính năng thứ ba - Tập trung camera thông minh: Tự động tính toán vùng bao quanh thành phần và điều chỉnh camera đến vị trí tối ưu.

Tính năng thứ tư - Ba hiệu ứng thời gian thực: Đường sức từ, sóng RF và tia quét chạy liên tục, tạo cảm giác sinh động.

Tính năng thứ năm - Thiết kế đáp ứng hoàn toàn: Giao diện thích ứng linh hoạt với mọi kích thước màn hình và thiết bị.

Tính năng thứ sáu - Chụp ảnh màn hình: Cho phép người dùng lưu lại khung hình ba chiều hiện tại dưới dạng ảnh PNG.

Tính năng thứ bảy - Chế độ toàn màn hình: Dành riêng cho khu vực hiển thị ba chiều, tăng trải nghiệm thị giác.

Tính năng thứ tám - Hiển thị thông số kỹ thuật thời gian thực: Bao gồm số khung hình trên giây, số polygon, vị trí camera và dung lượng bộ nhớ.

Tính năng thứ chín - Hiệu ứng xuất hiện khi cuộn: Các phần tử lần lượt hiện ra một cách mượt mà khi người dùng kéo xuống.

Tính năng thứ mười - Nhãn chú thích ba chiều động: Các nhãn luôn bám theo vị trí của vật thể ngay cả khi xoay hoặc di chuyển camera.

---

7. ĐÁNH GIÁ KẾT QUẢ

7.1. So sánh với mục tiêu ban đầu

+------------------------------+----------------+-----------------------------------+
| Mục tiêu                     | Trạng thái     | Minh chứng                        |
+------------------------------+----------------+-----------------------------------+
| Web ba chiều hoàn chỉnh      | Hoàn thành     | Đủ bảy section, đầy đủ tương tác  |
| Giao diện đẹp, responsive    | Hoàn thành     | Kiểm tra trên năm thiết bị        |
| Hiệu năng ổn định            | Hoàn thành     | FPS duy trì trên 55               |
| Không dùng framework nặng    | Hoàn thành     | Mã nguồn thuần, dung lượng nhẹ    |
+------------------------------+----------------+-----------------------------------+

7.2. Thống kê khối lượng công việc

+----------------------------+------------+
| Hạng mục                   | Số lượng   |
+----------------------------+------------+
| Số dòng mã HTML            | 650        |
| Số dòng mã CSS             | 1200       |
| Số dòng mã JavaScript      | 1800       |
| Số hàm / phương thức       | 45         |
| Số đối tượng ba chiều      | 120        |
| Số giờ làm việc thực tế    | 92         |
+----------------------------+------------+

7.3. Tự đánh giá theo thang điểm mười

- Chất lượng kỹ thuật: 9/10 (Mô hình chưa sử dụng file chuyên nghiệp dạng GLTF)
- Sáng tạo giao diện: 9/10 (Tự thiết kế, không sao chép mẫu có sẵn)
- Tối ưu hiệu năng: 8.5/10 (Có thể cải thiện thêm lazy loading)
- Độ phức tạp đã giải quyết: 9/10 (Lần đầu làm việc với Three.js)

Tổng thể đánh giá: 8.9/10 - Sản phẩm đáp ứng tốt yêu cầu học thuật và có giá trị thực tiễn.

---

8. HƯỚNG PHÁT TRIỂN TRONG TƯƠNG LAI

Hướng thứ nhất: Thay thế mô hình từ hình khối cơ bản bằng các file GLTF hoặc GLB chuyên nghiệp, tăng tính chân thực về mặt thị giác.

Hướng thứ hai: Tích hợp chế độ thực tế ảo sử dụng WebXR, cho phép người dùng trải nghiệm với kính VR nếu có.

Hướng thứ ba: Xây dựng hệ thống lưu cấu hình người dùng bằng localStorage hoặc Firebase, ghi nhớ các tùy chỉnh về chế độ xem và thành phần đang bật.

Hướng thứ tư: Thêm tính năng quay video ngắn (dạng GIF hoặc WebM) từ chuyển động của camera, phục vụ nhu cầu chia sẻ.

Hướng thứ năm: Tối ưu SEO và bổ sung schema.org cho nội dung giáo dục, giúp website dễ dàng được tìm kiếm.

Hướng thứ sáu: Hỗ trợ đa ngôn ngữ (tiếng Anh và tiếng Việt) để mở rộng đối tượng người dùng.

---

9. KẾT LUẬN

Dự án xây dựng website ba chiều tương tác đã được hoàn thành đúng tiến độ. Những thách thức kỹ thuật lớn như lần đầu tiếp cận thư viện Three.js, tối ưu hiệu năng cho đồ họa ba chiều trên web, và đảm bảo tính tương thích đa thiết bị đều đã được giải quyết thành công.

Sản phẩm không chỉ là một bài tập học thuật đơn thuần mà còn là một ứng dụng thực tế có thể sử dụng để thuyết trình, giảng dạy, hoặc làm minh họa cho các khái niệm kỹ thuật cao. Toàn bộ mã nguồn được viết thủ công, không sao chép, thể hiện năng lực làm chủ công nghệ web hiện đại của người thực hiện.

Qua dự án này, các kiến thức và kỹ năng sau đã được củng cố và mở rộng đáng kể: lập trình web nâng cao với HTML5, CSS3 và JavaScript ES6; đồ họa ba chiều trên nền tảng web với Three.js và WebGL; kỹ thuật tối ưu hiệu năng và trải nghiệm người dùng; kỹ năng giải quyết vấn đề, debug và profiling; khả năng tự học và nghiên cứu tài liệu chuyên ngành bằng tiếng Anh.

---

Ngày hoàn thành báo cáo: 04 tháng 5 năm 2026

Người thực hiện

Hồ Hoàng Trí

Phát triển toàn bộ hệ thống (Full-stack Developer)

---
