type Course = {
    id: number;
    code: string;
    title: string;
    credits: number;
    isOpen: boolean;
};

export default function CoursePage() {
    const courses: Course[] = [
        { id: 1, code: "10301231", title: "Web Technology", credits: 3, isOpen: true },
        { id: 2, code: "10301232", title: "Database Systems", credits: 3, isOpen: false },
        { id: 3, code: "10301233", title: "Mobile Application Development", credits: 3, isOpen: true },
        { id: 4, code: "10301234", title: "Software Engineering", credits: 3, isOpen: true },
        { id: 5, code: "10301235", title: "Computer Networks", credits: 3, isOpen: true },
    ];

    return (
        <main className="page">
            <h1>หลักสูตร</h1>
            <p>จำนวนรายวิชาทั้งหมด: {courses.length} วิชา</p>

            <div className="courseGrid">
                {courses.map((course, index) => (
                    <article key={course.id} className="courseCard">
                        <h2>{index + 1}. {course.title}</h2>
                        <p>รหัสวิชา: {course.code}</p>
                        <p>{course.credits} หน่วยกิต</p>
                        <p>
                            สถานะ: {course.isOpen ? <span className="status-open">เปิดลงทะเบียน</span> : <span className="status-closed">ปิดลงทะเบียน</span>}
                        </p>
                    </article>
                ))}
            </div>
        </main>
    );
}