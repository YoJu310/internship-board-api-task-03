const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = process.env.DB_FILE || 'internships.db';

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

const db = new sqlite3.Database(DB_FILE, (err) => {
    if (err) {
        console.error('❌ Database error:', err);
        process.exit(1);
    }
    console.log('✅ Connected to SQLite');
    initializeDatabase();
});

const dbRun = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function(err) {
            if (err) reject(err);
            else resolve({ id: this.lastID, changes: this.changes });
        });
    });
};

const dbGet = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
};

const dbAll = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
};

async function initializeDatabase() {
    try {
        await dbRun(`
            CREATE TABLE IF NOT EXISTS internships (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                company TEXT NOT NULL,
                domain TEXT NOT NULL,
                mode TEXT NOT NULL,
                location TEXT,
                duration TEXT,
                stipend TEXT,
                openings INTEGER,
                description TEXT,
                skills TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        console.log('✅ Tables created');
        seedDatabase();
    } catch (error) {
        console.error('❌ DB init error:', error);
    }
}

async function seedDatabase() {
    try {
        const count = await dbGet('SELECT COUNT(*) as count FROM internships');
        
        if (count.count === 0) {
            console.log('📥 Seeding database with 12 internships...');
            
            const sampleData = [
                {
                    id: 'INT-001',
                    title: 'Frontend Intern',
                    company: 'TechCorp',
                    domain: 'Full Stack Development',
                    mode: 'Remote',
                    location: 'India',
                    duration: '3 months',
                    stipend: '₹15,000/month',
                    openings: 3,
                    description: 'Join our frontend team to build responsive web applications using React and Vue.js. You will work on real projects and learn modern web development practices.',
                    skills: 'HTML,CSS,JavaScript,React'
                },
                {
                    id: 'INT-002',
                    title: 'Backend Engineer',
                    company: 'DataFlow Systems',
                    domain: 'Backend Development',
                    mode: 'On-site',
                    location: 'Bangalore',
                    duration: '6 months',
                    stipend: '₹20,000/month',
                    openings: 2,
                    description: 'Help build scalable backend services using Node.js and Python. Experience with databases, APIs, and microservices architecture.',
                    skills: 'Node.js,Python,MongoDB,PostgreSQL'
                },
                {
                    id: 'INT-003',
                    title: 'UI/UX Designer',
                    company: 'CreativeStudio',
                    domain: 'UI/UX Design',
                    mode: 'Hybrid',
                    location: 'Mumbai',
                    duration: '4 months',
                    stipend: '₹12,000/month',
                    openings: 1,
                    description: 'Design beautiful user interfaces and conduct user research. Work with Figma, Adobe XD, and modern design systems.',
                    skills: 'Figma,User Research,Prototyping,UI Design'
                },
                {
                    id: 'INT-004',
                    title: 'Data Analyst',
                    company: 'InsightLabs',
                    domain: 'Data Analytics',
                    mode: 'Remote',
                    location: 'India',
                    duration: '3 months',
                    stipend: '₹18,000/month',
                    openings: 5,
                    description: 'Analyze datasets using Python and SQL. Create dashboards and insights reports for business decisions.',
                    skills: 'Python,SQL,Tableau,Excel'
                },
                {
                    id: 'INT-005',
                    title: 'Cybersecurity Specialist',
                    company: 'SecureNet',
                    domain: 'Cyber Security',
                    mode: 'On-site',
                    location: 'Delhi',
                    duration: '6 months',
                    stipend: '₹25,000/month',
                    openings: 2,
                    description: 'Work on penetration testing, vulnerability assessment, and security protocols. Learn real-world cybersecurity practices.',
                    skills: 'Linux,Networking,Penetration Testing,Security'
                },
                {
                    id: 'INT-006',
                    title: 'Data Science Intern',
                    company: 'ML Innovations',
                    domain: 'Data Science',
                    mode: 'Remote',
                    location: 'India',
                    duration: '5 months',
                    stipend: '₹22,000/month',
                    openings: 3,
                    description: 'Build machine learning models and work with large datasets. Experience with TensorFlow, scikit-learn, and data visualization.',
                    skills: 'Python,Machine Learning,TensorFlow,Data Analysis'
                },
                {
                    id: 'INT-007',
                    title: 'Full Stack Developer',
                    company: 'WebForce',
                    domain: 'Full Stack Development',
                    mode: 'Hybrid',
                    location: 'Hyderabad',
                    duration: '4 months',
                    stipend: '₹19,000/month',
                    openings: 2,
                    description: 'Develop full-stack web applications using React, Node.js, and MongoDB. Learn the complete development lifecycle.',
                    skills: 'React,Node.js,MongoDB,Docker'
                },
                {
                    id: 'INT-008',
                    title: 'Frontend Developer',
                    company: 'PixelStudio',
                    domain: 'Frontend Development',
                    mode: 'Remote',
                    location: 'India',
                    duration: '3 months',
                    stipend: '₹16,000/month',
                    openings: 4,
                    description: 'Create interactive web interfaces with modern frameworks. Focus on performance, accessibility, and responsive design.',
                    skills: 'React,TypeScript,CSS,Webpack'
                },
                {
                    id: 'INT-009',
                    title: 'Quality Assurance Engineer',
                    company: 'QualityFirst',
                    domain: 'Full Stack Development',
                    mode: 'On-site',
                    location: 'Pune',
                    duration: '3 months',
                    stipend: '₹14,000/month',
                    openings: 3,
                    description: 'Test software applications and identify bugs. Learn automation testing with Selenium and manual testing methodologies.',
                    skills: 'Selenium,Testing,JavaScript,SQL'
                },
                {
                    id: 'INT-010',
                    title: 'Product Manager',
                    company: 'InnovateTech',
                    domain: 'Backend Development',
                    mode: 'Remote',
                    location: 'India',
                    duration: '6 months',
                    stipend: '₹21,000/month',
                    openings: 1,
                    description: 'Manage product roadmap and work with cross-functional teams. Learn product strategy and customer insights.',
                    skills: 'Product Strategy,Analytics,Communication,Leadership'
                },
                {
                    id: 'INT-011',
                    title: 'Mobile App Developer',
                    company: 'AppCrafters',
                    domain: 'Frontend Development',
                    mode: 'Hybrid',
                    location: 'Bangalore',
                    duration: '5 months',
                    stipend: '₹20,000/month',
                    openings: 2,
                    description: 'Develop iOS and Android applications using React Native. Build features and optimize app performance for users.',
                    skills: 'React Native,JavaScript,iOS,Android'
                },
                {
                    id: 'INT-012',
                    title: 'DevOps Engineer',
                    company: 'CloudOps',
                    domain: 'Backend Development',
                    mode: 'Remote',
                    location: 'India',
                    duration: '4 months',
                    stipend: '₹23,000/month',
                    openings: 2,
                    description: 'Manage cloud infrastructure and CI/CD pipelines. Work with AWS, Docker, and Kubernetes for deployment automation.',
                    skills: 'AWS,Docker,Kubernetes,CI/CD'
                }
            ];

            for (const data of sampleData) {
                await dbRun(
                    `INSERT INTO internships (id, title, company, domain, mode, location, duration, stipend, openings, description, skills) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                    [data.id, data.title, data.company, data.domain, data.mode, data.location, data.duration, data.stipend, data.openings, data.description, data.skills]
                );
            }
            console.log('✅ Database seeded with 12 internships');
        } else {
            console.log(`✅ Database already has ${count.count} internships`);
        }
    } catch (error) {
        console.error('❌ Seeding error:', error);
    }
}

app.get('/api/internships', async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(50, parseInt(req.query.limit) || 6);
        const offset = (page - 1) * limit;
        
        const domain = req.query.domain ? `%${req.query.domain}%` : '%';
        const mode = req.query.mode ? `%${req.query.mode}%` : '%';
        const search = req.query.search ? `%${req.query.search}%` : '%';

        const internships = await dbAll(`
            SELECT * FROM internships 
            WHERE domain LIKE ? AND mode LIKE ? 
            AND (title LIKE ? OR company LIKE ? OR description LIKE ?)
            LIMIT ? OFFSET ?
        `, [domain, mode, search, search, search, limit, offset]);

        const countResult = await dbGet(`
            SELECT COUNT(*) as total FROM internships 
            WHERE domain LIKE ? AND mode LIKE ? 
            AND (title LIKE ? OR company LIKE ? OR description LIKE ?)
        `, [domain, mode, search, search, search]);

        const total = countResult.total;
        const pages = Math.ceil(total / limit);

        res.json({
            status: 'success',
            data: internships,
            pagination: {
                page,
                limit,
                total,
                pages,
                hasMore: page < pages
            }
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ status: 'error', message: 'Failed to fetch' });
    }
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'success', message: 'API running' });
});

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════╗
║       🚀 BACKEND API SERVER RUNNING 🚀                    ║
╠════════════════════════════════════════════════════════════╣
║  ✅ Server: http://localhost:${PORT}                             ║
║  ✅ API: http://localhost:${PORT}/api/internships                ║
║  ✅ Health: http://localhost:${PORT}/api/health                   ║
║  ✅ Database: ${DB_FILE}                                    ║
║                                                            ║
║  12 INTERNSHIPS LOADED ✅                                  ║
║  6 PER PAGE = 2 PAGES TOTAL ✅                            ║
║                                                            ║
║  NOW RUN IN ANOTHER TERMINAL:                            ║
║  python -m http.server 8000                              ║
║  Then open: http://localhost:8000                        ║
╚════════════════════════════════════════════════════════════╝
    `);
});

process.on('SIGINT', () => {
    console.log('\n✅ Closing...');
    db.close(() => process.exit(0));
});