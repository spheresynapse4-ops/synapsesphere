// Featured Courses Data (for homepage)
const featuredCoursesData = [
    {
        id: 1,
        title: "Python Fundamentals",
        category: "Python",
        description: "Master the basics of Python programming from scratch. Learn variables, data types, control structures, and functions.",
        level: "Beginner",
        duration: "8 weeks",
        students: "2.5K",
        price: "FREE",
        icon: "🐍",
        filter: "python",
        comingSoon: false,
        courseUrl: "python-fundamentals.html"
    },
    {
        id: 2,
        title: "Web Development with Flask",
        category: "Web Dev",
        description: "Build modern web applications using Flask framework. Learn routing, templates, databases, and deployment.",
        level: "Intermediate",
        duration: "12 weeks",
        students: "1.2K",
        price: "$89",
        icon: "🌐",
        filter: "web",
        comingSoon: true
    },
    {
        id: 3,
        title: "Data Science with Python",
        category: "Data Science",
        description: "Learn data analysis, visualization, and statistical modeling using NumPy, Pandas, and Matplotlib.",
        level: "Intermediate",
        duration: "16 weeks",
        students: "3.2K",
        price: "$129",
        icon: "📊",
        filter: "data",
        comingSoon: true
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    renderCourses(featuredCoursesData);
    initContactForm();
    initScrollAnimations();
});

// Navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll and active link
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            // Handle courses link to navigate to courses page
            if (targetId === '#courses' || this.textContent === 'Courses') {
                window.location.href = 'courses.html';
                return;
            }

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });

                // Update active link
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// Render courses
function renderCourses(courses) {
    const coursesGrid = document.getElementById('courses-grid');
    if (!coursesGrid) return;

    coursesGrid.innerHTML = '';

    courses.forEach((course, index) => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);

        // Stagger animation
        setTimeout(() => {
            courseCard.classList.add('fade-in-up');
        }, index * 50);
    });
}

// Create course card
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    if (course.comingSoon) {
        card.classList.add('coming-soon');
    }
    card.dataset.filter = course.filter;

    const comingSoonBadge = course.comingSoon ? '<div class="coming-soon-badge">Coming Soon</div>' : '';
    const priceDisplay = course.comingSoon ? '<div class="course-price coming-soon-price">COMING SOON</div>' : `<div class="course-price">${course.price}</div>`;

    card.innerHTML = `
        ${comingSoonBadge}
        <div class="course-image">${course.icon}</div>
        <div class="course-content">
            <span class="course-category">${course.category}</span>
            <h3 class="course-title">${course.title}</h3>
            <p class="course-description">${course.description}</p>
            <div class="course-level">
                <span>📚</span>
                <span>${course.level}</span>
            </div>
            <div class="course-meta">
                <div class="course-info">
                    <span>⏱️ ${course.duration}</span>
                    <span>👥 ${course.students}</span>
                </div>
                ${priceDisplay}
            </div>
        </div>
    `;

    // Add click event
    card.addEventListener('click', async () => {
        if (course.comingSoon) {
            alert('This course is coming soon! 🚀\n\nStay tuned for updates.');
        } else if (course.courseUrl) {
            // Check if user is logged in
            if (typeof auth !== 'undefined' && auth.currentUser) {
                // Check if user is enrolled
                const enrollmentStatus = await checkEnrollment(course.id);
                if (enrollmentStatus.enrolled) {
                    // Redirect to course learning page
                    window.location.href = 'course-learn.html?courseId=' + course.id;
                } else {
                    // Redirect to course details page
                    window.location.href = course.courseUrl;
                }
            } else {
                // Not logged in, go to course details
                window.location.href = course.courseUrl;
            }
        }
    });

    return card;
}

// Check if user is enrolled in a course
async function checkEnrollment(courseId) {
    try {
        if (typeof auth === 'undefined' || !auth.currentUser) {
            return { enrolled: false };
        }

        const userData = await getUserData(auth.currentUser.uid);
        if (userData.success && userData.data.enrolledCourses) {
            const enrolled = userData.data.enrolledCourses.some(c => c.courseId === courseId);
            return { enrolled };
        }
        return { enrolled: false };
    } catch (error) {
        console.error('Error checking enrollment:', error);
        return { enrolled: false };
    }
}

// Contact form
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        console.log('Form submitted:', { name, email, subject, message });
        alert('Thank you for your message! We\'ll get back to you soon.');
        form.reset();
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.feature-card, .stat-item');
    animatedElements.forEach(el => observer.observe(el));
}

// Hero CTA buttons
document.addEventListener('DOMContentLoaded', function () {
    const exploreCourses = document.querySelector('.hero-cta .primary-button');
    const watchDemo = document.querySelector('.hero-cta .secondary-button');

    if (exploreCourses) {
        exploreCourses.addEventListener('click', function () {
            document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (watchDemo) {
        watchDemo.addEventListener('click', function () {
            alert('Demo video coming soon! 🎥\n\nExplore our courses below to get started.');
            document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
        });
    }
});

// Section animations
window.addEventListener('scroll', function () {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight * 0.75) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
});
