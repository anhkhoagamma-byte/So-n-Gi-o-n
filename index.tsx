import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

const App = () => {
    const [subject, setSubject] = useState('');
    const [grade, setGrade] = useState('');
    const [lesson, setLesson] = useState('');
    const [periods, setPeriods] = useState('');
    const [prompt, setPrompt] = useState('');
    const [copied, setCopied] = useState(false);

    const handleGeneratePrompt = () => {
        if (!subject || !grade || !lesson || !periods) {
            setPrompt("Vui lòng điền đầy đủ thông tin vào các ô trên để tạo prompt.");
            return;
        }

        const template = `Soạn giáo án cho môn ${subject} lớp ${grade}, bài "${lesson}", dạy trong ${periods} tiết.

Yêu cầu giáo án phải được soạn theo đúng cấu trúc của Công văn 5512 của Bộ Giáo dục và Đào tạo, bao gồm các phần sau:

1. MỤC TIÊU BÀI HỌC:
   - Kiến thức: [Nêu rõ kiến thức học sinh cần đạt được sau bài học]
   - Kỹ năng: [Nêu rõ các kỹ năng học sinh hình thành và rèn luyện được]
   - Phẩm chất: [Nêu rõ các phẩm chất cần hình thành cho học sinh]
   - Năng lực: [Nêu rõ các năng lực chung và năng lực đặc thù môn học cần phát triển]

2. PHƯƠNG PHÁP VÀ KỸ THUẬT DẠY HỌC:
   - Phương pháp chủ đạo: [Ví dụ: Dạy học giải quyết vấn đề, dạy học theo dự án...]
   - Kỹ thuật dạy học: [Ví dụ: Kỹ thuật khăn trải bàn, sơ đồ tư duy, đặt câu hỏi...]

3. ĐỒ DÙNG, THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU:
   - Giáo viên: [Liệt kê đồ dùng, thiết bị, học liệu của giáo viên]
   - Học sinh: [Liệt kê đồ dùng, học liệu của học sinh]

4. CÁC HOẠT ĐỘNG DẠY HỌC CHỦ YẾU:
   (Trình bày dưới dạng bảng 3 cột)

   | Thời gian | Hoạt động của GV | Hoạt động của HS |
   |-----------|--------------------|--------------------|
   | [tgian 1] | [Nội dung hđ 1 của GV] | [Nội dung hđ 1 của HS] |
   | [tgian 2] | [Nội dung hđ 2 của GV] | [Nội dung hđ 2 của HS] |
   | ...       | ...                | ...                |
`;
        setPrompt(template);
        setCopied(false);
    };

    const handleCopyToClipboard = () => {
        if (!prompt || prompt === "Vui lòng điền đầy đủ thông tin vào các ô trên để tạo prompt.") {
            return;
        }
        navigator.clipboard.writeText(prompt).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="app-container">
            <h1>Trình tạo Prompt Soạn Giáo Án</h1>
            <p className="suggestion">Nhập thông tin bài học để tạo prompt mẫu theo Công văn 5512.</p>
            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="subject">Môn học</label>
                    <input type="text" id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="VD: Ngữ Văn" aria-label="Môn học"/>
                </div>
                <div className="form-group">
                    <label htmlFor="grade">Lớp</label>
                    <input type="text" id="grade" value={grade} onChange={(e) => setGrade(e.target.value)} placeholder="VD: 10" aria-label="Lớp"/>
                </div>
                <div className="form-group">
                    <label htmlFor="lesson">Tên bài học</label>
                    <input type="text" id="lesson" value={lesson} onChange={(e) => setLesson(e.target.value)} placeholder="VD: Tấm Cám" aria-label="Tên bài học"/>
                </div>
                <div className="form-group">
                    <label htmlFor="periods">Số tiết</label>
                    <input type="number" id="periods" value={periods} onChange={(e) => setPeriods(e.target.value)} placeholder="VD: 2" aria-label="Số tiết"/>
                </div>
            </div>
            <button className="generate-button" onClick={handleGeneratePrompt}>
                Tạo Prompt
            </button>

            {prompt && (
                <div className="result-container">
                    <textarea value={prompt} readOnly aria-label="Prompt đã tạo"/>
                    <button className="copy-button" onClick={handleCopyToClipboard} aria-label="Sao chép prompt">
                        {copied ? 'Đã chép!' : 'Chép Prompt'}
                    </button>
                    <span role="status" className={`copy-feedback ${copied ? 'visible' : ''}`}>
                        Đã sao chép vào clipboard!
                    </span>
                </div>
            )}
        </div>
    );
};

const container = document.getElementById('root');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<React.StrictMode><App /></React.StrictMode>);
}
