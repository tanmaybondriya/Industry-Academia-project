import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for demo
let users = [
  { id: 1, name: 'John Doe', email: 'john@company.com', role: 'CTO', company: 'TechCorp' },
  { id: 2, name: 'Dr. Smith', email: 'smith@iit.ac.in', role: 'Faculty', institution: 'IIT Delhi', department: 'Computer Science' },
  { id: 3, name: 'MIT Admin', email: 'admin@mit.edu', role: 'Institution', institution: 'MIT' },
  { id: 4, name: 'Platform Admin', email: 'admin@platform.com', role: 'Admin' }
];

let problems = [
  {
    id: 1,
    title: 'AI-powered Supply Chain Optimization',
    description: 'Need machine learning solution to optimize supply chain logistics and reduce costs by 20%',
    postedBy: 'John Doe',
    companyId: 1,
    status: 'open',
    confidential: false,
    skills: ['Machine Learning', 'Operations Research', 'Python'],
    budget: 50000,
    deadline: '2025-12-31',
    createdAt: '2025-01-15'
  },
  {
    id: 2,
    title: 'Blockchain Security Protocol',
    description: 'Develop secure blockchain protocol for financial transactions with quantum resistance',
    postedBy: 'John Doe',
    companyId: 1,
    status: 'assigned',
    confidential: true,
    assignedTo: 2,
    skills: ['Blockchain', 'Cryptography', 'Security'],
    budget: 75000,
    deadline: '2025-11-30',
    createdAt: '2025-01-10'
  }
];

let collaborations = [
  {
    id: 1,
    problemId: 2,
    facultyId: 2,
    companyId: 1,
    status: 'active',
    progress: 35,
    milestones: [
      { id: 1, title: 'Research Phase', completed: true, date: '2025-02-01' },
      { id: 2, title: 'Prototype Development', completed: true, date: '2025-03-15' },
      { id: 3, title: 'Testing & Validation', completed: false, date: '2025-04-30' },
      { id: 4, title: 'Final Implementation', completed: false, date: '2025-06-15' }
    ],
    startDate: '2025-01-20',
    documents: []
  }
];

let institutions = [
  {
    id: 101,
    name: 'IIT Delhi',
    type: 'IIT',
    location: 'New Delhi',
    website: 'https://www.iitd.ac.in',
    isApproved: true
  },
  {
    id: 201,
    name: 'IIT Bombay',
    type: 'IIT',
    location: 'Mumbai',
    website: 'https://www.iitb.ac.in',
    isApproved: true
  },
  {
    id: 301,
    name: 'IIM Ahmedabad',
    type: 'IIM',
    location: 'Ahmedabad',
    website: 'https://www.iima.ac.in',
    isApproved: true
  },
  {
    id: 401,
    name: 'IISc Bangalore',
    type: 'IISc',
    location: 'Bangalore',
    website: 'https://www.iisc.ac.in',
    isApproved: true
  }
];

// Faculty for verification (updated with new ID system)
let faculty = [
  // IIT Delhi faculty (institution_id = 101)
  { id: 1, facultyId: 10101, institutionId: 101, fullName: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@iitd.ac.in', department: 'Computer Science', designation: 'Professor' },
  { id: 2, facultyId: 10102, institutionId: 101, fullName: 'Dr. Priya Sharma', email: 'priya.sharma@iitd.ac.in', department: 'Electrical Engineering', designation: 'Associate Professor' },
  { id: 3, facultyId: 10103, institutionId: 101, fullName: 'Dr. Amit Singh', email: 'amit.singh@iitd.ac.in', department: 'Mechanical Engineering', designation: 'Assistant Professor' },

  // IIT Bombay faculty (institution_id = 201)
  { id: 4, facultyId: 20101, institutionId: 201, fullName: 'Dr. Meera Patel', email: 'meera.patel@iitb.ac.in', department: 'Computer Science', designation: 'Professor' },
  { id: 5, facultyId: 20102, institutionId: 201, fullName: 'Dr. Arjun Nair', email: 'arjun.nair@iitb.ac.in', department: 'Chemical Engineering', designation: 'Professor' },

  // IIM Ahmedabad faculty (institution_id = 301)
  { id: 6, facultyId: 30101, institutionId: 301, fullName: 'Dr. Vikram Agarwal', email: 'vikram.agarwal@iima.ac.in', department: 'Management', designation: 'Professor' },

  // IISc Bangalore faculty (institution_id = 401)
  { id: 7, facultyId: 40101, institutionId: 401, fullName: 'Dr. Karthik Raman', email: 'karthik.raman@iisc.ac.in', department: 'Computer Science', designation: 'Professor' },
  { id: 8, facultyId: 40102, institutionId: 401, fullName: 'Dr. Lakshmi Narayan', email: 'lakshmi.narayan@iisc.ac.in', department: 'Physics', designation: 'Professor' }
];

// CTOs for verification (simplified structure)
let ctos = [
  { id: 1, ctoId: 'CTO001', fullName: 'John Doe' },
  { id: 2, ctoId: 'CTO002', fullName: 'Sarah Johnson' },
  { id: 3, ctoId: 'CTO003', fullName: 'Rahul Mehta' },
  { id: 4, ctoId: 'CTO004', fullName: 'Anita Desai' },
  { id: 5, ctoId: 'CTO005', fullName: 'Sunil Reddy' },
  { id: 6, ctoId: 'CTO006', fullName: 'Kavya Iyer' }
];

// Pending registrations storage
let pendingRegistrations = [];

// Verification Routes - Using MySQL Database
app.post('/api/verify/institution', async (req, res) => {
  const { institutionId, institutionName } = req.body;

  if (!institutionId || !institutionName) {
    return res.status(400).json({
      success: false,
      message: 'Institution ID and Name are required'
    });
  }

  try {
    // Query institutions table from database
    const [institutionRows] = await db.query(
      'SELECT * FROM institutions WHERE id = ? AND LOWER(name) = LOWER(?)',
      [parseInt(institutionId), institutionName]
    );

    if (institutionRows.length > 0) {
      const institution = institutionRows[0];

      // Check if institution is already registered
      const [existingUsers] = await db.query(
        'SELECT id FROM institution_users WHERE institution_id = ?',
        [parseInt(institutionId)]
      );

      if (existingUsers.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'This institution is already registered'
        });
      }

      res.json({
        success: true,
        message: 'Institution verification successful',
        institution: {
          id: institution.id,
          name: institution.name,
          type: institution.type,
          location: institution.location
        }
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Incorrect Institution ID or Name. Please verify your credentials.'
      });
    }
  } catch (error) {
    console.error('Institution verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Database error during verification'
    });
  }
});

app.post('/api/verify/faculty', async (req, res) => {
  const { facultyId, fullName } = req.body;

  if (!facultyId || !fullName) {
    return res.status(400).json({
      success: false,
      message: 'Faculty ID and Full Name are required'
    });
  }

  try {
    // Query faculty table from database
    const [facultyRows] = await db.query(
      'SELECT f.*, i.name as institution_name FROM faculty f LEFT JOIN institutions i ON f.institution_id = i.id WHERE f.faculty_id = ? AND LOWER(f.full_name) = LOWER(?)',
      [parseInt(facultyId), fullName]
    );

    if (facultyRows.length > 0) {
      const facultyMember = facultyRows[0];
      res.json({
        success: true,
        message: 'Faculty verification successful',
        faculty: {
          id: facultyMember.id,
          facultyId: facultyMember.faculty_id,
          name: facultyMember.full_name,
          institution: facultyMember.institution_name || 'Unknown',
          institutionId: facultyMember.institution_id,
          department: facultyMember.department,
          designation: facultyMember.designation
        }
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Faculty verification failed. Please check your Faculty ID and Full Name'
      });
    }
  } catch (error) {
    console.error('Faculty verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Database error during verification'
    });
  }
});

app.post('/api/verify/cto', async (req, res) => {
  const { ctoId, fullName } = req.body;

  if (!ctoId || !fullName) {
    return res.status(400).json({
      success: false,
      message: 'CTO ID and Full Name are required'
    });
  }

  try {
    // Query cto table from database
    const [ctoRows] = await db.query(
      'SELECT * FROM cto WHERE cto_id = ? AND LOWER(full_name) = LOWER(?)',
      [ctoId, fullName]
    );

    if (ctoRows.length > 0) {
      const ctoMember = ctoRows[0];
      res.json({
        success: true,
        message: 'CTO verification successful',
        cto: {
          id: ctoMember.id,
          ctoId: ctoMember.cto_id,
          name: ctoMember.full_name
        }
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'CTO verification failed. Please check your CTO ID and Full Name'
      });
    }
  } catch (error) {
    console.error('CTO verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Database error during verification'
    });
  }
});

// Get institutions list for dropdown - Using MySQL
app.get('/api/institutions/list', async (req, res) => {
  try {
    const [institutions] = await db.query(
      'SELECT id, name, type, location FROM institutions WHERE is_approved = TRUE'
    );
    res.json(institutions);
  } catch (error) {
    console.error('Error fetching institutions:', error);
    res.status(500).json({ error: 'Failed to fetch institutions' });
  }
});

// Enhanced registration with verification - Using MySQL
app.post('/api/auth/register-verified', async (req, res) => {
  const {
    fullName,
    email,
    phone,
    role,
    password,
    facultyId,
    ctoId,
    institutionId,
    institutionName,
    department,
    designation,
    bio
  } = req.body;

  try {
    // Hash password (in production, use bcrypt)
    const passwordHash = `hashed_${password}`;

    // Handle Institution registration separately
    if (role === 'Institution') {
      // Check if institution already registered
      const [existingInstitution] = await db.query(
        'SELECT id FROM institution_users WHERE institution_id = ?',
        [parseInt(institutionId)]
      );

      if (existingInstitution.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'Institution already registered'
        });
      }

      // Insert into institution_users table
      const [result] = await db.query(
        `INSERT INTO institution_users (institution_id, institution_name, password_hash, email, phone)
         VALUES (?, ?, ?, ?, ?)`,
        [parseInt(institutionId), institutionName, passwordHash, email || null, phone || null]
      );

      const newInstitutionUserId = result.insertId;

      // Fetch the created institution user
      const [newInstitutionUser] = await db.query(
        'SELECT id, institution_id, institution_name, email, phone FROM institution_users WHERE id = ?',
        [newInstitutionUserId]
      );

      return res.json({
        success: true,
        message: 'Institution registration successful',
        user: {
          ...newInstitutionUser[0],
          role: 'Institution'
        },
        token: 'mock-jwt-token'
      });
    }

    // Handle Faculty registration separately
    if (role === 'Faculty') {
      // Check if faculty already registered
      const [existingFaculty] = await db.query(
        'SELECT id FROM faculty_users WHERE faculty_id = ? AND institution_id = ?',
        [parseInt(facultyId), parseInt(institutionId)]
      );

      if (existingFaculty.length > 0) {
        return res.status(409).json({
          success: false,
          message: 'Faculty already registered'
        });
      }

      // Get faculty details from faculty table for verification
      const [facultyData] = await db.query(
        'SELECT id, full_name, department FROM faculty WHERE faculty_id = ? AND institution_id = ?',
        [parseInt(facultyId), parseInt(institutionId)]
      );

      if (facultyData.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Faculty not found in the selected institution'
        });
      }

      const faculty = facultyData[0];

      // Insert into faculty_users table - use faculty.id as the foreign key
      const [result] = await db.query(
        `INSERT INTO faculty_users (faculty_id, institution_id, name, email, phone, department, password_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [faculty.id, parseInt(institutionId), faculty.full_name, email, phone, faculty.department, passwordHash]
      );

      const newFacultyUserId = result.insertId;

      // Fetch the created faculty user with the actual faculty_id from faculty table
      const [newFacultyUser] = await db.query(
        `SELECT fu.id, f.faculty_id, fu.institution_id, fu.name, fu.email, fu.phone, fu.department
         FROM faculty_users fu
         JOIN faculty f ON fu.faculty_id = f.id
         WHERE fu.id = ?`,
        [newFacultyUserId]
      );

      return res.json({
        success: true,
        message: 'Faculty registration successful',
        user: {
          ...newFacultyUser[0],
          role: 'Faculty'
        },
        token: 'mock-jwt-token'
      });
    }

    // For Faculty and CTO roles - use the users table
    // Check if email already exists
    const [existingUsers] = await db.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Get institution_id for Faculty role
    let finalInstitutionId = null;
    if (role === 'Faculty' && facultyId) {
      const [facultyRows] = await db.query(
        'SELECT institution_id FROM faculty WHERE faculty_id = ?',
        [parseInt(facultyId)]
      );
      if (facultyRows.length > 0) {
        finalInstitutionId = facultyRows[0].institution_id;
      }
    }

    // Insert new user into database
    const [result] = await db.query(
      `INSERT INTO users (name, email, password_hash, phone, role, faculty_id, cto_id, institution_id, department, designation, bio, is_active, email_verified)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE, TRUE)`,
      [
        fullName,
        email,
        passwordHash,
        phone,
        role,
        role === 'Faculty' ? parseInt(facultyId) : null,
        role === 'CTO' ? ctoId : null,
        finalInstitutionId,
        department,
        designation,
        bio
      ]
    );

    const newUserId = result.insertId;

    // Fetch the created user
    const [newUserRows] = await db.query(
      'SELECT id, name, email, phone, role, faculty_id, cto_id, institution_id, department, designation FROM users WHERE id = ?',
      [newUserId]
    );

    res.json({
      success: true,
      message: 'Registration successful',
      user: newUserRows[0],
      token: 'mock-jwt-token'
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Database error during registration'
    });
  }
});

// Auth Routes - Using MySQL Database
// Institution Login
app.post('/api/auth/login-institution', async (req, res) => {
  const { institutionId, institutionName, password } = req.body;

  if (!institutionId || !institutionName || !password) {
    return res.status(400).json({
      success: false,
      message: 'Institution ID, Name and Password are required'
    });
  }

  try {
    // Query institution_users table
    const [institutionUsers] = await db.query(
      'SELECT * FROM institution_users WHERE institution_id = ? AND LOWER(institution_name) = LOWER(?)',
      [parseInt(institutionId), institutionName]
    );

    if (institutionUsers.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Institution ID or Name'
      });
    }

    const institutionUser = institutionUsers[0];

    // Check password
    const expectedPassword = `hashed_${password}`;
    if (institutionUser.password_hash !== expectedPassword) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect password'
      });
    }

    // Login successful - return institution user data
    res.json({
      success: true,
      user: {
        id: institutionUser.id,
        institution_id: institutionUser.institution_id,
        institution_name: institutionUser.institution_name,
        email: institutionUser.email,
        phone: institutionUser.phone,
        role: 'Institution'
      },
      token: 'mock-jwt-token'
    });

  } catch (error) {
    console.error('Institution login error:', error);
    res.status(500).json({
      success: false,
      message: 'Database error during login'
    });
  }
});

// Faculty Login
app.post('/api/auth/login-faculty', async (req, res) => {
  const { institutionId, email, password } = req.body;

  if (!institutionId || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Institution, Email and Password are required'
    });
  }

  try {
    // Query faculty_users table with institution verification
    const [facultyUsers] = await db.query(
      'SELECT * FROM faculty_users WHERE email = ? AND institution_id = ?',
      [email, parseInt(institutionId)]
    );

    if (facultyUsers.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or not registered with the selected institution'
      });
    }

    const facultyUser = facultyUsers[0];

    // Check password
    const expectedPassword = `hashed_${password}`;
    if (facultyUser.password_hash !== expectedPassword) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect password'
      });
    }

    // Get institution name and faculty_id from faculty table
    const [institutions] = await db.query(
      'SELECT name FROM institutions WHERE id = ?',
      [facultyUser.institution_id]
    );

    const [facultyInfo] = await db.query(
      'SELECT faculty_id FROM faculty WHERE id = ?',
      [facultyUser.faculty_id]
    );

    // Login successful - return faculty user data
    res.json({
      success: true,
      user: {
        id: facultyUser.id,
        faculty_id: facultyInfo[0]?.faculty_id || facultyUser.faculty_id,
        faculty_table_id: facultyUser.faculty_id, // This is the faculty table's id
        faculty_user_id: facultyUser.id,
        institution_id: facultyUser.institution_id,
        institution_name: institutions[0]?.name || '',
        name: facultyUser.name,
        email: facultyUser.email,
        phone: facultyUser.phone,
        department: facultyUser.department,
        role: 'Faculty'
      },
      token: 'mock-jwt-token'
    });

  } catch (error) {
    console.error('Faculty login error:', error);
    res.status(500).json({
      success: false,
      message: 'Database error during login'
    });
  }
});

// Regular User Login (CTO, Admin)
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required'
    });
  }

  try {
    // Query user from database
    const [users] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const user = users[0];

    // Check password (simple comparison with mock hashing for now)
    const expectedPassword = `hashed_${password}`;
    if (user.password_hash !== expectedPassword) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect password'
      });
    }

    // Login successful - return user data
    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        cto_id: user.cto_id,
        faculty_id: user.faculty_id,
        institution_id: user.institution_id,
        department: user.department,
        designation: user.designation
      },
      token: 'mock-jwt-token'
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Database error during login'
    });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, role, company, institution, department } = req.body;
  const newUser = {
    id: users.length + 1,
    name,
    email,
    role,
    company: role === 'CTO' ? company : undefined,
    institution: role === 'Faculty' || role === 'Institution' ? institution : undefined,
    department: role === 'Faculty' ? department : undefined
  };
  users.push(newUser);
  res.json({ success: true, user: newUser, token: 'mock-jwt-token' });
});

// Problems Routes - Using MySQL
// Get all problems for a specific CTO
app.get('/api/problems/my-problems/:ctoId', async (req, res) => {
  const { ctoId } = req.params;

  try {
    const [problems] = await db.query(
      `SELECT p.*, i.name as institution_name
       FROM problems p
       LEFT JOIN institutions i ON p.institution_id = i.id
       WHERE p.posted_by_cto_id = ?
       ORDER BY p.created_at DESC`,
      [ctoId]
    );
    res.json(problems);
  } catch (error) {
    console.error('Error fetching problems:', error);
    res.status(500).json({ error: 'Failed to fetch problems' });
  }
});

// Get single problem by ID
app.get('/api/problems/:id', async (req, res) => {
  try {
    const [problems] = await db.query(
      `SELECT p.*, i.name as institution_name
       FROM problems p
       LEFT JOIN institutions i ON p.institution_id = i.id
       WHERE p.id = ?`,
      [req.params.id]
    );

    if (problems.length > 0) {
      res.json(problems[0]);
    } else {
      res.status(404).json({ error: 'Problem not found' });
    }
  } catch (error) {
    console.error('Error fetching problem:', error);
    res.status(500).json({ error: 'Failed to fetch problem' });
  }
});

// Create new problem
app.post('/api/problems', async (req, res) => {
  const { title, description, requiredSkills, institutionId, postedByCtoId, postedByName } = req.body;

  if (!title || !description || !institutionId || !postedByCtoId || !postedByName) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // Convert skills array to JSON string
    const skillsJson = JSON.stringify(requiredSkills);

    const [result] = await db.query(
      `INSERT INTO problems (title, description, required_skills, institution_id, posted_by_cto_id, posted_by_name, status)
       VALUES (?, ?, ?, ?, ?, ?, 'Open')`,
      [title, description, skillsJson, institutionId, postedByCtoId, postedByName]
    );

    // Fetch the created problem
    const [newProblem] = await db.query(
      `SELECT p.*, i.name as institution_name
       FROM problems p
       LEFT JOIN institutions i ON p.institution_id = i.id
       WHERE p.id = ?`,
      [result.insertId]
    );

    res.json(newProblem[0]);
  } catch (error) {
    console.error('Error creating problem:', error);
    res.status(500).json({ error: 'Failed to create problem' });
  }
});

// Update problem
app.put('/api/problems/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, requiredSkills, institutionId, status } = req.body;

  try {
    const skillsJson = JSON.stringify(requiredSkills);

    await db.query(
      `UPDATE problems
       SET title = ?, description = ?, required_skills = ?, institution_id = ?, status = ?
       WHERE id = ?`,
      [title, description, skillsJson, institutionId, status, id]
    );

    // Fetch updated problem
    const [updatedProblem] = await db.query(
      `SELECT p.*, i.name as institution_name
       FROM problems p
       LEFT JOIN institutions i ON p.institution_id = i.id
       WHERE p.id = ?`,
      [id]
    );

    res.json(updatedProblem[0]);
  } catch (error) {
    console.error('Error updating problem:', error);
    res.status(500).json({ error: 'Failed to update problem' });
  }
});

// Delete problem
app.delete('/api/problems/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM problems WHERE id = ?', [req.params.id]);
    res.json({ message: 'Problem deleted successfully' });
  } catch (error) {
    console.error('Error deleting problem:', error);
    res.status(500).json({ error: 'Failed to delete problem' });
  }
});

// Get problems for specific institution
app.get('/api/problems/institution/:institutionId', async (req, res) => {
  const { institutionId } = req.params;

  try {
    const [problems] = await db.query(
      `SELECT p.*, i.name as institution_name, f.full_name as assigned_faculty_name
       FROM problems p
       LEFT JOIN institutions i ON p.institution_id = i.id
       LEFT JOIN faculty f ON p.assigned_to_faculty_id = f.id
       WHERE p.institution_id = ?
       ORDER BY p.created_at DESC`,
      [parseInt(institutionId)]
    );
    res.json(problems);
  } catch (error) {
    console.error('Error fetching institution problems:', error);
    res.status(500).json({ error: 'Failed to fetch problems' });
  }
});

// Get faculties for specific institution
app.get('/api/faculty/institution/:institutionId', async (req, res) => {
  const { institutionId } = req.params;

  try {
    const [faculties] = await db.query(
      `SELECT id, faculty_id, full_name, email, department, designation
       FROM faculty
       WHERE institution_id = ?
       ORDER BY full_name`,
      [parseInt(institutionId)]
    );
    res.json(faculties);
  } catch (error) {
    console.error('Error fetching faculties:', error);
    res.status(500).json({ error: 'Failed to fetch faculties' });
  }
});

// Assign problem to faculty
app.post('/api/problems/:problemId/assign', async (req, res) => {
  const { problemId } = req.params;
  const { facultyId } = req.body;

  if (!facultyId) {
    return res.status(400).json({ error: 'Faculty ID is required' });
  }

  try {
    // Update problem status and assign to faculty
    await db.query(
      `UPDATE problems
       SET assigned_to_faculty_id = ?, status = 'Assigned'
       WHERE id = ?`,
      [parseInt(facultyId), parseInt(problemId)]
    );

    // Fetch updated problem
    const [updatedProblem] = await db.query(
      `SELECT p.*, i.name as institution_name, f.full_name as assigned_faculty_name
       FROM problems p
       LEFT JOIN institutions i ON p.institution_id = i.id
       LEFT JOIN faculty f ON p.assigned_to_faculty_id = f.id
       WHERE p.id = ?`,
      [parseInt(problemId)]
    );

    res.json(updatedProblem[0]);
  } catch (error) {
    console.error('Error assigning problem:', error);
    res.status(500).json({ error: 'Failed to assign problem' });
  }
});

// User Routes
app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

app.put('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...req.body };
    res.json(users[userIndex]);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

// Problem Routes
app.get('/api/problems', (req, res) => {
  const { role, userId } = req.query;
  let filteredProblems = problems;

  if (role === 'Faculty') {
    // Faculty can only see non-confidential problems or ones assigned to them
    filteredProblems = problems.filter(p => !p.confidential || p.assignedTo === parseInt(userId));
  }

  res.json(filteredProblems);
});

app.get('/api/problems/:id', (req, res) => {
  const problem = problems.find(p => p.id === parseInt(req.params.id));
  if (problem) {
    res.json(problem);
  } else {
    res.status(404).json({ message: 'Problem not found' });
  }
});

app.post('/api/problems', (req, res) => {
  const newProblem = {
    id: problems.length + 1,
    ...req.body,
    status: 'open',
    createdAt: new Date().toISOString().split('T')[0]
  };
  problems.push(newProblem);
  res.json(newProblem);
});

app.put('/api/problems/:id', (req, res) => {
  const problemId = parseInt(req.params.id);
  const problemIndex = problems.findIndex(p => p.id === problemId);
  if (problemIndex !== -1) {
    problems[problemIndex] = { ...problems[problemIndex], ...req.body };
    res.json(problems[problemIndex]);
  } else {
    res.status(404).json({ message: 'Problem not found' });
  }
});

app.delete('/api/problems/:id', (req, res) => {
  const problemId = parseInt(req.params.id);
  const problemIndex = problems.findIndex(p => p.id === problemId);
  if (problemIndex !== -1) {
    problems.splice(problemIndex, 1);
    res.json({ message: 'Problem deleted successfully' });
  } else {
    res.status(404).json({ message: 'Problem not found' });
  }
});

// Collaboration Routes
app.get('/api/collaborations', (req, res) => {
  const { userId, role } = req.query;
  let filteredCollabs = collaborations;

  if (role === 'Faculty') {
    filteredCollabs = collaborations.filter(c => c.facultyId === parseInt(userId));
  } else if (role === 'CTO') {
    filteredCollabs = collaborations.filter(c => c.companyId === parseInt(userId));
  }

  res.json(filteredCollabs);
});

app.post('/api/collaborations', (req, res) => {
  const newCollab = {
    id: collaborations.length + 1,
    ...req.body,
    status: 'active',
    progress: 0,
    startDate: new Date().toISOString().split('T')[0],
    documents: []
  };
  collaborations.push(newCollab);
  res.json(newCollab);
});

app.put('/api/collaborations/:id', (req, res) => {
  const collabId = parseInt(req.params.id);
  const collabIndex = collaborations.findIndex(c => c.id === collabId);
  if (collabIndex !== -1) {
    collaborations[collabIndex] = { ...collaborations[collabIndex], ...req.body };
    res.json(collaborations[collabIndex]);
  } else {
    res.status(404).json({ message: 'Collaboration not found' });
  }
});

// Institution Routes
app.get('/api/institutions', (req, res) => {
  res.json(institutions);
});

app.get('/api/institutions/:id', (req, res) => {
  const institution = institutions.find(i => i.id === parseInt(req.params.id));
  if (institution) {
    res.json(institution);
  } else {
    res.status(404).json({ message: 'Institution not found' });
  }
});

app.post('/api/institutions', (req, res) => {
  const newInstitution = {
    id: institutions.length + 1,
    ...req.body
  };
  institutions.push(newInstitution);
  res.json(newInstitution);
});

// Faculty Routes
app.get('/api/faculty', (req, res) => {
  const faculty = users.filter(u => u.role === 'Faculty');
  res.json(faculty);
});

app.get('/api/faculty/:id/profile', (req, res) => {
  const facultyId = parseInt(req.params.id);
  const faculty = users.find(u => u.id === facultyId && u.role === 'Faculty');
  if (faculty) {
    const profile = {
      ...faculty,
      expertise: ['Machine Learning', 'Data Science', 'Algorithms'],
      publications: 45,
      hIndex: 12,
      projects: collaborations.filter(c => c.facultyId === facultyId).length,
      students: 8
    };
    res.json(profile);
  } else {
    res.status(404).json({ message: 'Faculty not found' });
  }
});

// Dashboard Stats Routes
app.get('/api/dashboard/stats', (req, res) => {
  const { role, userId } = req.query;

  if (role === 'Admin') {
    res.json({
      totalUsers: users.length,
      totalProblems: problems.length,
      activeCollaborations: collaborations.filter(c => c.status === 'active').length,
      totalInstitutions: institutions.length
    });
  } else if (role === 'CTO') {
    const userProblems = problems.filter(p => p.companyId === parseInt(userId));
    res.json({
      postedProblems: userProblems.length,
      activeCollaborations: collaborations.filter(c => c.companyId === parseInt(userId) && c.status === 'active').length,
      averageProgress: 42
    });
  } else if (role === 'Faculty') {
    const userCollabs = collaborations.filter(c => c.facultyId === parseInt(userId));
    res.json({
      activeProjects: userCollabs.length,
      completedProjects: 3,
      totalEarnings: 125000
    });
  }
});

// File Upload Routes
app.post('/api/upload', (req, res) => {
  // Mock file upload
  res.json({
    success: true,
    filename: 'document.pdf',
    url: '/uploads/document.pdf',
    uploadedAt: new Date().toISOString()
  });
});

// Faculty - Get assigned problems with solution status
app.get('/api/faculty/:facultyId/assigned-problems', async (req, res) => {
  const { facultyId } = req.params;

  try {
    const [problems] = await db.query(
      `SELECT p.*, i.name as institution_name, c.full_name as cto_name,
              s.id as solution_id, s.status as solution_status, s.revision_number as solution_revision
       FROM problems p
       LEFT JOIN institutions i ON p.institution_id = i.id
       LEFT JOIN cto c ON p.posted_by_cto_id = c.cto_id
       LEFT JOIN solutions s ON p.id = s.problem_id AND s.faculty_id = ?
       WHERE p.assigned_to_faculty_id = ?
       ORDER BY p.created_at DESC`,
      [parseInt(facultyId), parseInt(facultyId)]
    );
    res.json(problems);
  } catch (error) {
    console.error('Error fetching assigned problems:', error);
    res.status(500).json({ error: 'Failed to fetch assigned problems' });
  }
});

// Solutions Routes
// Create solution (draft or submit)
app.post('/api/solutions', async (req, res) => {
  const { problemId, facultyId, facultyUserId, solutionText, attachments, status } = req.body;

  try {
    const [result] = await db.query(
      `INSERT INTO solutions (problem_id, faculty_id, faculty_user_id, solution_text, attachments, status, submitted_at)
       VALUES (?, ?, ?, ?, ?, ?, ${status === 'Submitted' ? 'NOW()' : 'NULL'})`,
      [problemId, facultyId, facultyUserId, solutionText, attachments || null, status || 'Draft']
    );

    const [newSolution] = await db.query(
      'SELECT * FROM solutions WHERE id = ?',
      [result.insertId]
    );

    res.json({ success: true, solution: newSolution[0] });
  } catch (error) {
    console.error('Error creating solution:', error);
    res.status(500).json({ error: 'Failed to create solution' });
  }
});

// Get solution by problem ID
app.get('/api/solutions/problem/:problemId', async (req, res) => {
  const { problemId } = req.params;

  try {
    const [solutions] = await db.query(
      `SELECT s.*, f.full_name as faculty_name, f.department
       FROM solutions s
       LEFT JOIN faculty f ON s.faculty_id = f.id
       WHERE s.problem_id = ?
       ORDER BY s.updated_at DESC`,
      [parseInt(problemId)]
    );
    res.json(solutions);
  } catch (error) {
    console.error('Error fetching solutions:', error);
    res.status(500).json({ error: 'Failed to fetch solutions' });
  }
});

// Get solutions by faculty user ID
app.get('/api/solutions/faculty/:facultyUserId', async (req, res) => {
  const { facultyUserId } = req.params;

  try {
    const [solutions] = await db.query(
      `SELECT s.*, p.title as problem_title, p.description as problem_description,
              i.name as institution_name
       FROM solutions s
       LEFT JOIN problems p ON s.problem_id = p.id
       LEFT JOIN institutions i ON p.institution_id = i.id
       WHERE s.faculty_user_id = ?
       ORDER BY s.updated_at DESC`,
      [parseInt(facultyUserId)]
    );
    res.json(solutions);
  } catch (error) {
    console.error('Error fetching faculty solutions:', error);
    res.status(500).json({ error: 'Failed to fetch solutions' });
  }
});

// Update solution
app.put('/api/solutions/:id', async (req, res) => {
  const { id } = req.params;
  const { solutionText, attachments, status } = req.body;

  try {
    // Increment revision number if status is being changed to Submitted
    const revisionIncrement = status === 'Submitted' ? ', revision_number = revision_number + 1, submitted_at = NOW()' : '';

    await db.query(
      `UPDATE solutions
       SET solution_text = ?, attachments = ?, status = ? ${revisionIncrement}
       WHERE id = ?`,
      [solutionText, attachments || null, status, parseInt(id)]
    );

    const [updatedSolution] = await db.query(
      'SELECT * FROM solutions WHERE id = ?',
      [parseInt(id)]
    );

    res.json({ success: true, solution: updatedSolution[0] });
  } catch (error) {
    console.error('Error updating solution:', error);
    res.status(500).json({ error: 'Failed to update solution' });
  }
});

// Delete solution (only drafts)
app.delete('/api/solutions/:id', async (req, res) => {
  const { id } = req.params;

  try {
    // Check if solution is draft
    const [solution] = await db.query(
      'SELECT status FROM solutions WHERE id = ?',
      [parseInt(id)]
    );

    if (solution.length === 0) {
      return res.status(404).json({ error: 'Solution not found' });
    }

    if (solution[0].status !== 'Draft') {
      return res.status(403).json({ error: 'Can only delete draft solutions' });
    }

    await db.query('DELETE FROM solutions WHERE id = ?', [parseInt(id)]);
    res.json({ success: true, message: 'Solution deleted successfully' });
  } catch (error) {
    console.error('Error deleting solution:', error);
    res.status(500).json({ error: 'Failed to delete solution' });
  }
});

// Get all solutions for institution review
app.get('/api/solutions/institution/:institutionId', async (req, res) => {
  const { institutionId } = req.params;

  try {
    const [solutions] = await db.query(
      `SELECT s.*, p.title as problem_title, p.description as problem_description,
              f.full_name as faculty_name, f.department, c.full_name as cto_name
       FROM solutions s
       LEFT JOIN problems p ON s.problem_id = p.id
       LEFT JOIN faculty f ON s.faculty_id = f.id
       LEFT JOIN cto c ON p.posted_by_cto_id = c.cto_id
       WHERE p.institution_id = ?
       ORDER BY s.updated_at DESC`,
      [parseInt(institutionId)]
    );
    res.json(solutions);
  } catch (error) {
    console.error('Error fetching institution solutions:', error);
    res.status(500).json({ error: 'Failed to fetch solutions' });
  }
});

// Update solution status (for institution review)
app.put('/api/solutions/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const updateFields = status === 'Approved by Institution'
      ? 'status = ?, reviewed_by_institution = TRUE, institution_review_date = NOW()'
      : 'status = ?';

    await db.query(
      `UPDATE solutions SET ${updateFields} WHERE id = ?`,
      [status, parseInt(id)]
    );

    const [updatedSolution] = await db.query(
      'SELECT * FROM solutions WHERE id = ?',
      [parseInt(id)]
    );

    res.json({ success: true, solution: updatedSolution[0] });
  } catch (error) {
    console.error('Error updating solution status:', error);
    res.status(500).json({ error: 'Failed to update solution status' });
  }
});

// Get approved solutions for CTO
app.get('/api/solutions/cto/:ctoId', async (req, res) => {
  const { ctoId } = req.params;

  try {
    const [solutions] = await db.query(
      `SELECT s.*, p.title as problem_title, p.description as problem_description,
              p.id as problem_id, f.full_name as faculty_name, f.department,
              i.name as institution_name
       FROM solutions s
       LEFT JOIN problems p ON s.problem_id = p.id
       LEFT JOIN faculty f ON s.faculty_id = f.id
       LEFT JOIN institutions i ON p.institution_id = i.id
       WHERE p.posted_by_cto_id = ? AND s.status = 'Approved by Institution'
       ORDER BY s.updated_at DESC`,
      [ctoId]
    );
    res.json(solutions);
  } catch (error) {
    console.error('Error fetching CTO solutions:', error);
    res.status(500).json({ error: 'Failed to fetch solutions' });
  }
});

// Leaderboard Routes
app.get('/api/leaderboard', (req, res) => {
  const leaderboard = [
    { rank: 1, name: 'Dr. Smith', institution: 'IIT Delhi', projects: 12, rating: 4.9 },
    { rank: 2, name: 'Dr. Johnson', institution: 'IIT Bombay', projects: 10, rating: 4.8 },
    { rank: 3, name: 'Dr. Kumar', institution: 'IISc Bangalore', projects: 8, rating: 4.7 }
  ];
  res.json(leaderboard);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('API endpoints available for Postman testing:');
  console.log('- Authentication: POST /api/auth/login, POST /api/auth/register');
  console.log('- Users: GET /api/users, GET /api/users/:id, PUT /api/users/:id');
  console.log('- Problems: GET /api/problems, POST /api/problems, PUT /api/problems/:id');
  console.log('- Collaborations: GET /api/collaborations, POST /api/collaborations');
  console.log('- Institutions: GET /api/institutions, POST /api/institutions');
  console.log('- Dashboard: GET /api/dashboard/stats');
  console.log('- Leaderboard: GET /api/leaderboard');
});