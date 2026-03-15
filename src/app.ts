interface Course {
    id: number;
    title: string;
    code: string;
    days: number;
    cost: number;
    type: string; 
    imageUrl: string;
    date: string;
}

interface Booking {
    courseId: number;
    courseTitle: string;
    customerName: string;
    address: string;
    email: string;
    phone: string;
}

let courses: Course[] = [
    {
        id: 1,
        title: "Systemutveckling Webb",
        code: "WEB-2026",
        days: 20,
        cost: 45000,
        type: "Klassrum & Distans",
        imageUrl: "https://edgeca.se/wp-content/uploads/sites/10/2020/01/systemutveckling.jpg",
        date: "2026-09-01"
    },
    {
        id: 2,
        title: "Systemutveckling Mobil",
        code: "MOB-2026",
        days: 20,
        cost: 45000,
        type: "Klassrum & Distans",
        imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400",
        date: "2026-10-01"
    },
    {
        id: 3,
        title: "Systemutveckling Backend",
        code: "BE-2026",
        days: 20,
        cost: 45000,
        type: "Klassrum & Distans",
        imageUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400",
        date: "2026-11-01"
    },
    {
        id: 4,
        title: "Systemutveckling Frontend",
        code: "FE-2026",
        days: 20,
        cost: 45000,
        type: "Klassrum & Distans",
        imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400",
        date: "2026-12-01"
    },
    {
        id: 5,
        title: "Systemutveckling Fullstack",
        code: "FS-2026",
        days: 20,
        cost: 45000,
        type: "Klassrum & Distans",
        imageUrl: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?w=400",
        date: "2027-01-01"
    },
    {
        id: 6,
        title: "Systemutveckling DevOps",
        code: "DO-2026",
        days: 20,
        cost: 45000,
        type: "Klassrum & Distans",
        imageUrl: "https://innowise.com/wp-content/cloud/Images_for_services_680x250/devops-ci-cd-loop.png",
        date: "2027-02-01"
    },
    {
        id: 7,
        title: "Systemutveckling AI",
        code: "AI-2026",
        days: 20,
        cost: 45000,
        type: "Klassrum & Distans",
        imageUrl: "https://www.zabala.eu/wp-content/uploads/2023/11/Artificial-intelligente-and-consultancy-1200x675.jpg",
        date: "2027-03-01"
    },
    {
        id: 8,
        title: "Systemutveckling Cloud",
        code: "CL-2026",
        days: 20,
        cost: 45000,
        type: "Klassrum & Distans",
        imageUrl: "https://cdn.prod.website-files.com/646ca7c9fd3557f32b9144f5/6848404a946ee17456e8d929_ai-generated-8988761_1280.jpg",
        date: "2027-04-01"
    }
];

let bookings: Booking[] = [];

const renderCourses = (): void => {
    const grid = document.getElementById('course-grid');
    if (!grid) return;

    grid.innerHTML = courses.map(course => `
        <article class="card">
            <img src="${course.imageUrl}" alt="${course.title}">
            <div class="card-body">
                <h3>${course.title}</h3>
                <p>Kursnummer: ${course.code}</p>
                <p>Längd: ${course.days} dagar</p>
                <p>Pris: ${course.cost} SEK</p>
                <a href="details.html" class="btn" onclick="saveSelectedCourse(${course.id})">Läs mer & Boka</a>
            </div>
        </article>
    `).join('');
};

const renderCourseDetails = (): void => {
    const courseData = localStorage.getItem('selectedCourse');
    if (!courseData) return;

    const course: Course = JSON.parse(courseData);

    const imgElement = document.getElementById('detail-img') as HTMLImageElement;
    if (imgElement) {
        imgElement.src = course.imageUrl;
        imgElement.alt = course.title;
    }

    const titleElement = document.getElementById('detail-title');
    if (titleElement) titleElement.innerText = course.title;

    const codeElement = document.getElementById('detail-code');
    if (codeElement) codeElement.innerText = course.code;

    const daysElement = document.getElementById('detail-days');
    if (daysElement) daysElement.innerText = course.days.toString();

    const dateElement = document.getElementById('detail-date');
    if (dateElement) dateElement.innerText = course.date;
};

const renderAdminBookings = () => {
    const tableBody = document.querySelector('#customer-list tbody');
    if (!tableBody) return;

    if (bookings.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="empty-list-msg">Inga bokningar hittades</td></tr>';
        return;
    }

    tableBody.innerHTML = bookings.map((b, index) => `
        <tr>
            <td>${b.courseTitle}</td>
            <td>${b.customerName}</td>
            <td>${b.email}</td>
            <td><span class="status-indicator">●</span> Bokad</td>
            <td>
                <button class="btn-delete" onclick="deleteBooking(${index})">
                    Ta bort
                </button>
            </td>
        </tr>
    `).join('');
};

const handleAddCourse = (e: Event): void => {
    e.preventDefault();
    
    const newCourse: Course = {
        id: Date.now(),
        title: (document.getElementById('new-title') as HTMLInputElement).value,
        code: (document.getElementById('new-code') as HTMLInputElement).value,
        days: parseInt((document.getElementById('new-days') as HTMLInputElement).value),
        cost: parseInt((document.getElementById('new-cost') as HTMLInputElement).value),
        type: "Klassrum & Distans",
        imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
        date: "2026-TBD"
    };

    courses.push(newCourse);
    saveData();
    renderCourses(); 
    (e.target as HTMLFormElement).reset();
    alert("Kursen har sparats!");
};


(window as any).deleteBooking = (index: number): void => {
    if (confirm("Vill du verkligen ta bort denna bokning?")) {
        bookings.splice(index, 1);
        saveData();
        renderAdminBookings();
    }
};

(window as any).saveSelectedCourse = (id: number): void => {
    const course = courses.find(c => c.id === id);
    if (course) {
        localStorage.setItem('selectedCourse', JSON.stringify(course));
    }
};

const saveData = (): void => {
    localStorage.setItem('wc_courses', JSON.stringify(courses));
    localStorage.setItem('wc_bookings', JSON.stringify(bookings));
};

const loadData = (): void => {
    const coursesData = localStorage.getItem('wc_courses');
    const bookingsData = localStorage.getItem('wc_bookings');

    if (coursesData) courses = JSON.parse(coursesData);
    if (bookingsData) bookings = JSON.parse(bookingsData);
}

document.addEventListener('DOMContentLoaded', () => {
    loadData();
    renderCourses();
    renderAdminBookings();
    renderCourseDetails();
    
    const addForm = document.getElementById('add-course-form');
    if (addForm) addForm.addEventListener('submit', handleAddCourse);

    const bookingForm = document.getElementById('booking-form') as HTMLFormElement;
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const courseData = localStorage.getItem('selectedCourse');
            if (!courseData) return;
            const course: Course = JSON.parse(courseData);

            const newBooking: Booking = {
                courseId: course.id,
                courseTitle: course.title,
                customerName: (bookingForm.querySelectorAll('input')[0] as HTMLInputElement).value,
                address: (bookingForm.querySelectorAll('input')[1] as HTMLInputElement).value,
                email: (bookingForm.querySelectorAll('input')[2] as HTMLInputElement).value,
                phone: (bookingForm.querySelectorAll('input')[3] as HTMLInputElement).value
            };

            bookings.push(newBooking);
            saveData();
            alert(`Tack! Din bokning på ${course.title} är mottagen.`);
            window.location.href = 'index.html';
        });
    }
});