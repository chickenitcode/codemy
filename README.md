# CodeMy - Online Learning Platform

Dự án nền tảng học trực tuyến được xây dựng với React, TypeScript và Tailwind CSS. README này tập trung vào các kịch bản và dữ liệu mẫu được định nghĩa trong `/src/mock-data/index.ts`.

## 📋 Tổng quan

Dự án sử dụng mock data để mô phỏng các tình huống thực tế của một nền tảng học trực tuyến, bao gồm quản lý khóa học, đăng ký, bài tập, thanh toán và chứng chỉ.

## 🎯 Các Kịch Bản Mock Data

### 1. Người Dùng Hiện Tại (Current User)

**File:** `src/mock-data/index.ts` - `currentUser`

```typescript
{
  id: 'user-1',
  email: 'student@codemy.vn',
  role: 'student',
  fullName: 'Nguyen Van An',
  displayName: 'An Nguyen',
  // ... thông tin đầy đủ
}
```

**Kịch bản:** Người dùng là học viên (student) với thông tin đầy đủ bao gồm avatar, ngày sinh, số điện thoại, vị trí hiện tại, và các liên kết mạng xã hội.

**Sử dụng:** 
- Đăng nhập và xác thực
- Hiển thị thông tin cá nhân
- Quản lý hồ sơ người dùng

---

### 2. Danh Mục Khóa Học (Categories)

**File:** `src/mock-data/index.ts` - `categories`

**6 danh mục:**
1. **Business Analysis** - Phân tích nghiệp vụ
2. **Programming** - Lập trình
3. **Data Science** - Khoa học dữ liệu
4. **Design** - Thiết kế
5. **Marketing** - Marketing
6. **Project Management** - Quản lý dự án

**Kịch bản:** Mỗi danh mục có icon và slug riêng để điều hướng và phân loại khóa học.

**Sử dụng:**
- Trang chủ - hiển thị các danh mục nổi bật
- Trang danh sách khóa học - lọc theo danh mục
- Breadcrumb navigation

---

### 3. Giảng Viên (Instructors)

**File:** `src/mock-data/index.ts` - `instructors`

**3 giảng viên:**

1. **Dr. Tran Minh Khoa**
   - Senior Business Analyst
   - Rating: 4.8/5
   - Số học viên: 15,420

2. **Pham Thu Huong**
   - Full Stack Developer
   - Rating: 4.9/5
   - Số học viên: 22,100

3. **Le Hoang Nam**
   - Data Science Lead
   - Rating: 4.7/5
   - Số học viên: 8,950

**Kịch bản:** Mỗi giảng viên có profile đầy đủ với avatar, chức danh, đánh giá và số lượng học viên.

**Sử dụng:**
- Trang chi tiết khóa học - hiển thị thông tin giảng viên
- Trang profile giảng viên
- Tìm kiếm khóa học theo giảng viên

---

### 4. Khóa Học (Courses)

**File:** `src/mock-data/index.ts` - `courses`

**6 khóa học với các trạng thái khác nhau:**

#### 4.1. Complete Business Analysis Masterclass
- **Trạng thái:** Featured, có live sessions
- **Giá:** 2,499,000 VNĐ → 1,999,000 VNĐ (giảm 500,000 VNĐ)
- **Rating:** 4.8/5 (2,340 đánh giá)
- **Học viên:** 15,420
- **Thời lượng:** 42 giờ
- **Cấp độ:** Intermediate
- **Đặc điểm:** 
  - Có 2 sections với 5 lessons
  - 2 lessons đã hoàn thành, 3 chưa hoàn thành
  - Có live session sắp tới (05/12/2025)

**Kịch bản:** Khóa học đang được học viên theo học, có tiến độ 35%, có bài tập và đánh giá.

#### 4.2. Full Stack Web Development with React & Node.js
- **Trạng thái:** Featured
- **Giá:** 2,999,000 VNĐ → 2,499,000 VNĐ
- **Rating:** 4.9/5 (5,678 đánh giá)
- **Cấp độ:** Beginner
- **Đặc điểm:** Khóa học phổ biến nhất với 22,100 học viên

**Kịch bản:** Khóa học nổi bật, phù hợp cho người mới bắt đầu.

#### 4.3. Data Science & Machine Learning with Python
- **Trạng thái:** Featured
- **Giá:** 3,499,000 VNĐ (không giảm giá)
- **Rating:** 4.7/5
- **Cấp độ:** Intermediate

**Kịch bản:** Khóa học chuyên sâu về Data Science, giá cao hơn.

#### 4.4. UI/UX Design Fundamentals
- **Trạng thái:** Không featured
- **Giá:** 1,999,000 VNĐ
- **Rating:** 4.6/5
- **Cấp độ:** Beginner
- **Đặc điểm:** Không có sections/lessons (có thể đang được xây dựng)

**Kịch bản:** Khóa học đã được học viên hoàn thành 100% (xem enrollments).

#### 4.5. Digital Marketing Strategy
- **Trạng thái:** Không featured
- **Giá:** 1,799,000 VNĐ
- **Cấp độ:** Beginner

**Kịch bản:** Khóa học cơ bản về marketing.

#### 4.6. Agile Project Management with Scrum
- **Trạng thái:** Không featured
- **Giá:** 2,199,000 VNĐ
- **Cấp độ:** Intermediate

**Kịch bản:** Khóa học chuyên về quản lý dự án Agile.

**Sử dụng:**
- Trang chủ - hiển thị featured courses
- Trang danh sách khóa học - tất cả khóa học
- Trang chi tiết khóa học - thông tin đầy đủ
- Dashboard - khóa học đã đăng ký

---

### 5. Đăng Ký Khóa Học (Enrollments)

**File:** `src/mock-data/index.ts` - `enrollments`

**3 đăng ký với các trạng thái khác nhau:**

#### 5.1. Business Analysis Masterclass
- **Trạng thái:** `in_progress`
- **Tiến độ:** 35% (2/5 lessons)
- **Ngày đăng ký:** 15/11/2025
- **Truy cập lần cuối:** 01/12/2025

**Kịch bản:** Học viên đang học khóa học, đã hoàn thành 2 bài học đầu tiên.

#### 5.2. UI/UX Design Fundamentals
- **Trạng thái:** `completed`
- **Tiến độ:** 100% (15/15 lessons)
- **Ngày đăng ký:** 01/10/2025
- **Ngày hoàn thành:** 20/11/2025
- **Chứng chỉ:** cert-1

**Kịch bản:** Học viên đã hoàn thành khóa học và nhận được chứng chỉ.

#### 5.3. Agile Project Management with Scrum
- **Trạng thái:** `not_started`
- **Tiến độ:** 0% (0/12 lessons)
- **Ngày đăng ký:** 28/11/2025

**Kịch bản:** Học viên đã đăng ký nhưng chưa bắt đầu học.

**Sử dụng:**
- Dashboard - hiển thị các khóa học đã đăng ký
- Trang học khóa học - kiểm tra tiến độ
- Thống kê học tập

---

### 6. Bài Tập (Assignments)

**File:** `src/mock-data/index.ts` - `assignments`

**2 bài tập:**

#### 6.1. Stakeholder Analysis Document
- **Khóa học:** Business Analysis Masterclass
- **Hạn nộp:** 10/12/2025
- **Điểm tối đa:** 100
- **Tài liệu đính kèm:**
  - Case_Study_Ecommerce.pdf (245 KB)
  - Stakeholder_Analysis_Template.docx (52 KB)

**Kịch bản:** Bài tập chưa nộp, có tài liệu hỗ trợ.

#### 6.2. Process Flow Diagram
- **Khóa học:** Business Analysis Masterclass
- **Hạn nộp:** 05/12/2025
- **Điểm tối đa:** 100
- **Trạng thái:** Đã nộp và được chấm điểm (xem submissions)

**Kịch bản:** Bài tập đã nộp và được giảng viên chấm điểm.

**Sử dụng:**
- Trang danh sách bài tập
- Trang chi tiết bài tập
- Form nộp bài tập

---

### 7. Bài Nộp (Submissions)

**File:** `src/mock-data/index.ts` - `submissions`

**1 bài nộp đã được chấm:**

#### Submission cho Process Flow Diagram
- **Ngày nộp:** 04/12/2025
- **Trạng thái:** `graded`
- **Điểm:** 92/100
- **Feedback:** 
  - Tổng thể: "Excellent work! Your process diagram is clear and well-structured..."
  - Rubric chi tiết:
    - BPMN Notation Accuracy: 25/25
    - Swim Lane Organization: 23/25
    - Process Completeness: 22/25
    - Problem Identification: 22/25
- **Người chấm:** inst-1 (Dr. Tran Minh Khoa)
- **Cho phép nộp lại:** Không

**Kịch bản:** Học viên đã nộp bài và nhận được điểm số cùng feedback chi tiết từ giảng viên.

**Sử dụng:**
- Trang chi tiết bài tập - hiển thị điểm và feedback
- Dashboard - thông báo điểm mới
- Lịch sử nộp bài

---

### 8. Đánh Giá (Reviews)

**File:** `src/mock-data/index.ts` - `reviews`

**2 đánh giá cho khóa học Business Analysis:**

#### Review 1 - Tran Thi Binh
- **Đánh giá tổng thể:** 5/5
- **Chất lượng nội dung:** 5/5
- **Chất lượng giảng viên:** 5/5
- **Tính thực tế:** 4/5
- **Bình luận:** "Khóa học rất chất lượng! Giảng viên giải thích rất rõ ràng..."
- **Hữu ích:** 24 người
- **Ngày:** 28/11/2025

#### Review 2 - Le Van Cuong
- **Đánh giá tổng thể:** 4/5
- **Chất lượng nội dung:** 4/5
- **Chất lượng giảng viên:** 5/5
- **Tính thực tế:** 4/5
- **Bình luận:** "Nội dung hay, giảng viên nhiệt tình. Tuy nhiên mình mong có thêm case study về mảng banking."
- **Hữu ích:** 15 người
- **Ngày:** 25/11/2025

**Kịch bản:** Khóa học có đánh giá tích cực từ học viên với feedback chi tiết về các tiêu chí khác nhau.

**Sử dụng:**
- Trang chi tiết khóa học - hiển thị đánh giá
- Trang danh sách đánh giá
- Tính toán rating trung bình

---

### 9. Giao Dịch (Transactions)

**File:** `src/mock-data/index.ts` - `transactions`

**3 giao dịch với các trạng thái khác nhau:**

#### Transaction 1 - Business Analysis Masterclass
- **Số tiền:** 2,499,000 VNĐ
- **Giảm giá:** 500,000 VNĐ
- **Tổng:** 1,999,000 VNĐ
- **Phương thức:** Credit Card
- **Trạng thái:** `success`
- **Ngày:** 15/11/2025
- **Hóa đơn:** Có (trans-1.pdf)

**Kịch bản:** Giao dịch thành công, có áp dụng mã giảm giá.

#### Transaction 2 - UI/UX Design Fundamentals
- **Số tiền:** 1,999,000 VNĐ
- **Giảm giá:** 0 VNĐ
- **Tổng:** 1,999,000 VNĐ
- **Phương thức:** Momo Wallet
- **Trạng thái:** `success`
- **Ngày:** 01/10/2025
- **Hóa đơn:** Có (trans-2.pdf)

**Kịch bản:** Giao dịch thành công qua ví điện tử Momo.

#### Transaction 3 - Agile Project Management
- **Số tiền:** 2,199,000 VNĐ
- **Giảm giá:** 0 VNĐ
- **Tổng:** 2,199,000 VNĐ
- **Phương thức:** VNPay
- **Trạng thái:** `pending`
- **Ngày:** 28/11/2025
- **Hóa đơn:** Chưa có

**Kịch bản:** Giao dịch đang chờ xử lý, chưa hoàn tất thanh toán.

**Sử dụng:**
- Trang lịch sử thanh toán
- Trang checkout - xác nhận thanh toán
- Tải hóa đơn
- Xử lý thanh toán thất bại/pending

---

### 10. Chứng Chỉ (Certificates)

**File:** `src/mock-data/index.ts` - `certificates`

**1 chứng chỉ:**

#### Certificate cho UI/UX Design Fundamentals
- **Khóa học:** UI/UX Design Fundamentals
- **Giảng viên:** Pham Thu Huong
- **Ngày cấp:** 20/11/2025
- **File:** cert-1.pdf

**Kịch bản:** Học viên đã hoàn thành khóa học và nhận được chứng chỉ.

**Sử dụng:**
- Trang profile - hiển thị chứng chỉ
- Dashboard - thống kê chứng chỉ
- Tải xuống chứng chỉ PDF

---

## 🔄 Các Luồng Kịch Bản Chính

### Kịch Bản 1: Học Viên Mới Đăng Ký Khóa Học

1. **Xem danh sách khóa học** → Chọn "Business Analysis Masterclass"
2. **Xem chi tiết khóa học** → Xem thông tin, đánh giá, curriculum
3. **Thanh toán** → Transaction 1 (Credit Card, có giảm giá)
4. **Đăng ký thành công** → Enrollment 1 (in_progress)
5. **Bắt đầu học** → Hoàn thành 2 lessons đầu
6. **Làm bài tập** → Nộp Process Flow Diagram
7. **Nhận điểm** → Submission với điểm 92/100

### Kịch Bản 2: Học Viên Hoàn Thành Khóa Học

1. **Đăng ký khóa học** → UI/UX Design Fundamentals (Transaction 2)
2. **Học toàn bộ khóa học** → 15/15 lessons
3. **Hoàn thành 100%** → Enrollment 2 (completed)
4. **Nhận chứng chỉ** → Certificate 1

### Kịch Bản 3: Thanh Toán Đang Chờ Xử Lý

1. **Chọn khóa học** → Agile Project Management
2. **Thanh toán qua VNPay** → Transaction 3 (pending)
3. **Đăng ký tạm thời** → Enrollment 3 (not_started)
4. **Chờ thanh toán hoàn tất** → Có thể retry payment

### Kịch Bản 4: Xem và Đánh Giá Khóa Học

1. **Xem trang chi tiết** → Business Analysis Masterclass
2. **Xem đánh giá** → 2 reviews với rating 4.5-5.0
3. **Đọc feedback** → Hiểu về chất lượng khóa học
4. **Quyết định đăng ký** → Dựa trên đánh giá

---

## 📊 Thống Kê Mock Data

- **Tổng số danh mục:** 6
- **Tổng số giảng viên:** 3
- **Tổng số khóa học:** 6
- **Khóa học featured:** 3
- **Khóa học có live sessions:** 1
- **Tổng số đăng ký:** 3 (1 in_progress, 1 completed, 1 not_started)
- **Tổng số bài tập:** 2
- **Tổng số bài nộp:** 1 (đã chấm điểm)
- **Tổng số đánh giá:** 2
- **Tổng số giao dịch:** 3 (2 success, 1 pending)
- **Tổng số chứng chỉ:** 1

---

## 🛠️ Cách Sử Dụng Mock Data

### Import Mock Data

```typescript
import {
  currentUser,
  categories,
  instructors,
  courses,
  enrollments,
  assignments,
  submissions,
  reviews,
  transactions,
  certificates
} from './mock-data';
```

### Ví Dụ Sử Dụng

```typescript
// Lấy khóa học đã đăng ký của user hiện tại
const userEnrollments = enrollments.filter(
  e => e.userId === currentUser.id
);

// Lấy bài tập của một khóa học
const courseAssignments = assignments.filter(
  a => a.courseId === 'course-1'
);

// Lấy đánh giá của một khóa học
const courseReviews = reviews.filter(
  r => r.courseId === 'course-1'
);

// Lấy giao dịch thành công
const successfulTransactions = transactions.filter(
  t => t.status === 'success'
);
```

---

## 🎨 Cấu Trúc Dữ Liệu

Tất cả các mock data đều tuân theo các type definitions trong `src/types/index.ts`:

- `User` - Thông tin người dùng
- `Category` - Danh mục khóa học
- `Instructor` - Thông tin giảng viên
- `Course` - Thông tin khóa học
- `Enrollment` - Đăng ký khóa học
- `Assignment` - Bài tập
- `Submission` - Bài nộp
- `Review` - Đánh giá
- `Transaction` - Giao dịch
- `Certificate` - Chứng chỉ

---

## 🚀 Bắt Đầu

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build cho production
npm run build
```

## 📝 Lưu Ý

- Tất cả dữ liệu là mock data phục vụ cho development
- Các URL video và file là placeholder
- Thanh toán được mô phỏng, không thực sự xử lý
- Live sessions sử dụng mock real-time features
- Các ngày tháng trong mock data có thể cần cập nhật theo thời gian thực

---

