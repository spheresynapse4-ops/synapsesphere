// All Courses Data
const allCoursesData = [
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
        title: "Advanced Python Programming",
        category: "Python",
        description: "Deep dive into advanced Python concepts including OOP, decorators, generators, and async programming.",
        level: "Advanced",
        duration: "10 weeks",
        students: "1.8K",
        price: "$79",
        icon: "🚀",
        filter: "python",
        comingSoon: true
    },
    {
        id: 3,
        title: "Python for Automation",
        category: "Python",
        description: "Automate repetitive tasks with Python. Learn web scraping, file handling, and task scheduling.",
        level: "Beginner",
        duration: "6 weeks",
        students: "1.9K",
        price: "$59",
        icon: "⚙️",
        filter: "python",
        comingSoon: true
    },
    {
        id: 4,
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
        id: 5,
        title: "Django Full Stack Development",
        category: "Web Dev",
        description: "Create powerful web applications with Django. Master models, views, templates, and REST APIs.",
        level: "Intermediate",
        duration: "14 weeks",
        students: "2.1K",
        price: "$99",
        icon: "🎯",
        filter: "web",
        comingSoon: true
    },
    {
        id: 6,
        title: "Full Stack JavaScript",
        category: "Web Dev",
        description: "Master modern web development with React, Node.js, Express, and MongoDB.",
        level: "Intermediate",
        duration: "18 weeks",
        students: "2.6K",
        price: "$139",
        icon: "💻",
        filter: "web",
        comingSoon: true
    },
    {
        id: 7,
        title: "Python API Development",
        category: "Web Dev",
        description: "Build RESTful APIs with FastAPI and Flask. Learn authentication, testing, and documentation.",
        level: "Intermediate",
        duration: "10 weeks",
        students: "1.7K",
        price: "$99",
        icon: "🔌",
        filter: "web",
        comingSoon: true
    },
    {
        id: 8,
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
    },
    {
        id: 9,
        title: "Data Visualization Mastery",
        category: "Data Science",
        description: "Create stunning visualizations with Plotly, Seaborn, and D3.js. Tell stories with data.",
        level: "Intermediate",
        duration: "8 weeks",
        students: "1.4K",
        price: "$79",
        icon: "📈",
        filter: "data",
        comingSoon: true
    },
    {
        id: 10,
        title: "Machine Learning Fundamentals",
        category: "AI/ML",
        description: "Introduction to machine learning algorithms, supervised and unsupervised learning with scikit-learn.",
        level: "Intermediate",
        duration: "12 weeks",
        students: "2.8K",
        price: "$149",
        icon: "🤖",
        filter: "ai",
        comingSoon: true
    },
    {
        id: 11,
        title: "Deep Learning with TensorFlow",
        category: "AI/ML",
        description: "Build neural networks and deep learning models. Learn CNNs, RNNs, and transfer learning.",
        level: "Advanced",
        duration: "16 weeks",
        students: "1.5K",
        price: "$179",
        icon: "🧠",
        filter: "ai",
        comingSoon: true
    },
    {
        id: 12,
        title: "Natural Language Processing",
        category: "AI/ML",
        description: "Process and analyze text data. Learn sentiment analysis, text classification, and chatbots.",
        level: "Advanced",
        duration: "14 weeks",
        students: "1.1K",
        price: "$159",
        icon: "💬",
        filter: "ai",
        comingSoon: true
    }
];

// Initialize the courses page
document.addEventListener('DOMContentLoaded', function () {
    renderAllCourses(allCoursesData);
    initFilters();
});

// Render all courses
function renderAllCourses(courses) {
    const coursesGrid = document.getElementById('all-courses-grid');
    if (!coursesGrid) return;

    coursesGrid.innerHTML = '';

    courses.forEach((course, index) => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);

        // Stagger animation
        setTimeout(() => {
            courseCard.classList.add('fade-in-up');
        }, index * 30);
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
    card.addEventListener('click', () => {
        if (course.comingSoon) {
            alert('This course is coming soon! 🚀\n\nStay tuned for updates.');
        } else if (course.courseUrl) {
            window.location.href = course.courseUrl;
        }
    });

    return card;
}

// Filter functionality
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter courses
            const filter = this.dataset.filter;
            filterCourses(filter);
        });
    });
}

// Filter courses
function filterCourses(filter) {
    const courseCards = document.querySelectorAll('.course-card');

    courseCards.forEach((card, index) => {
        if (filter === 'all' || card.dataset.filter === filter) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 30);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}
