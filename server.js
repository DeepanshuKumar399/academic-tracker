const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

// Enable CORS for frontend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/academic_tracker')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Schema
const UserSchema = new mongoose.Schema({
  name: String,
  subjects: [
    {
      name: String,
      worksheets: [
        {
          title: String,
          checked: Boolean
        }
      ]
    }
  ]
});

const User = mongoose.model('User', UserSchema);

// AUTO CREATE USER (ONE TIME)
let CURRENT_USER_ID = null;

async function createUserIfNotExists() {
  const users = await User.find();
  if (users.length === 0) {
    const user = await User.create({ name: "Deepanshu", subjects: [] });
    CURRENT_USER_ID = user._id;
    console.log("User Created:", CURRENT_USER_ID);
  } else {
    CURRENT_USER_ID = users[0]._id;
    console.log("User Loaded:", CURRENT_USER_ID);
  }
}
createUserIfNotExists();

// SERVE FRONTEND
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>Academic Tracker</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%);
            min-height: 100vh;
            color: #333;
            margin: 0;
            padding: 0;
        }
        .container { 
            max-width: 900px; 
            margin: 0 auto; 
            padding: 20px; 
        }
        .header { 
            text-align: center; 
            margin-bottom: 40px; 
            color: white;
        }
        .header h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
            text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        .status { 
            margin: 15px 0; 
            padding: 12px 20px; 
            border-radius: 25px; 
            font-weight: 500;
            display: inline-block;
        }
        .success { 
            background: rgba(212, 237, 218, 0.9); 
            color: #155724; 
            border: 1px solid #c3e6cb;
        }
        .error { 
            background: rgba(248, 215, 218, 0.9); 
            color: #721c24; 
            border: 1px solid #f5c6cb;
        }
        .add-section { 
            background: rgba(255,255,255,0.95); 
            padding: 25px; 
            border-radius: 15px; 
            margin-bottom: 30px; 
            box-shadow: 0 8px 32px rgba(0,0,0,0.1);
            backdrop-filter: blur(10px);
            display: flex;
            gap: 15px;
            align-items: center;
        }
        .add-section input { 
            flex: 1;
            padding: 15px 20px; 
            border: 2px solid #e1e5e9; 
            border-radius: 10px; 
            font-size: 16px;
            transition: all 0.3s ease;
        }
        .add-section input:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        .add-section button { 
            padding: 15px 30px; 
            background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); 
            color: white; 
            border: none; 
            border-radius: 10px; 
            cursor: pointer; 
            font-size: 16px;
            font-weight: 600;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
        }
        .add-section button:hover { 
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(99, 102, 241, 0.5);
        }
        .subject-card { 
            background: rgba(255,255,255,0.95); 
            margin-bottom: 25px; 
            padding: 25px; 
            border-radius: 15px; 
            box-shadow: 0 8px 32px rgba(0,0,0,0.1);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.2);
            transition: all 0.3s ease;
        }
        .subject-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 40px rgba(0,0,0,0.15);
        }
        .subject-header { 
            display: flex; 
            justify-content: space-between; 
            align-items: center; 
            margin-bottom: 20px; 
            padding-bottom: 15px;
            border-bottom: 2px solid #f8f9fa;
        }
        .subject-header h3 { 
            color: #2c3e50; 
            font-size: 1.4rem;
            font-weight: 600;
        }
        .progress-container {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        .progress { 
            background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); 
            color: white;
            padding: 8px 15px; 
            border-radius: 20px; 
            font-size: 13px;
            font-weight: 600;
            box-shadow: 0 2px 10px rgba(99, 102, 241, 0.4);
        }
        .worksheet { 
            margin: 10px 0; 
            padding: 15px; 
            background: #f8f9fa; 
            border-radius: 10px; 
            border-left: 4px solid #6366f1;
            transition: all 0.3s ease;
        }
        .worksheet:hover {
            background: #e9ecef;
            transform: translateX(5px);
        }
        .worksheet input[type="checkbox"] { 
            margin-right: 15px; 
            transform: scale(1.2);
            accent-color: #6366f1;
        }
        .worksheet label {
            display: flex;
            align-items: center;
            cursor: pointer;
            font-size: 15px;
        }
        .completed { 
            text-decoration: line-through; 
            color: #6c757d; 
            opacity: 0.7;
        }
        .add-worksheet { 
            margin-top: 20px; 
            display: flex;
            gap: 10px;
            align-items: center;
        }
        .add-worksheet input { 
            flex: 1;
            padding: 12px 15px; 
            border: 2px solid #e1e5e9; 
            border-radius: 8px; 
            font-size: 14px;
            transition: all 0.3s ease;
        }
        .add-worksheet input:focus {
            outline: none;
            border-color: #28a745;
            box-shadow: 0 0 0 3px rgba(40, 167, 69, 0.1);
        }
        .add-worksheet button { 
            padding: 12px 20px; 
            background: linear-gradient(135deg, #28a745 0%, #20c997 100%); 
            color: white; 
            border: none; 
            border-radius: 8px; 
            cursor: pointer; 
            font-weight: 600;
            transition: all 0.3s ease;
            box-shadow: 0 2px 10px rgba(40, 167, 69, 0.3);
        }
        .add-worksheet button:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 15px rgba(40, 167, 69, 0.4);
        }
        .delete-btn { 
            background: linear-gradient(135deg, #dc3545 0%, #c82333 100%); 
            color: white; 
            border: none; 
            padding: 8px 15px; 
            border-radius: 8px; 
            cursor: pointer; 
            font-weight: 600;
            transition: all 0.3s ease;
            box-shadow: 0 2px 10px rgba(220, 53, 69, 0.3);
        }
        .delete-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 15px rgba(220, 53, 69, 0.4);
        }
        .empty-state {
            text-align: center;
            padding: 60px 20px;
            color: rgba(255,255,255,0.8);
            font-size: 18px;
        }
        .empty-state .emoji {
            font-size: 4rem;
            margin-bottom: 20px;
            display: block;
        }
        @media (max-width: 768px) {
            .add-section {
                flex-direction: column;
                gap: 15px;
            }
            .add-section input {
                width: 100%;
            }
            .subject-header {
                flex-direction: column;
                gap: 15px;
                align-items: flex-start;
            }
            .progress-container {
                align-self: flex-end;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎓 Academic Tracker</h1>
            <div id="status" class="status">Loading...</div>
        </div>
        
        <div class="add-section">
            <input type="text" id="newSubject" placeholder="Enter subject name">
            <button onclick="addSubject()">Add Subject</button>
        </div>
        
        <div id="subjects"></div>
    </div>

    <script>
        let subjects = [];
        
        async function loadSubjects() {
            try {
                const response = await fetch('/api/subjects');
                subjects = await response.json();
                renderSubjects();
                document.getElementById('status').innerHTML = '✅ Connected';
                document.getElementById('status').className = 'status success';
            } catch (error) {
                document.getElementById('status').innerHTML = '❌ Error: ' + error.message;
                document.getElementById('status').className = 'status error';
            }
        }
        
        async function addSubject() {
            const input = document.getElementById('newSubject');
            const name = input.value.trim();
            if (!name) return;
            
            try {
                await fetch('/api/subjects', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name })
                });
                input.value = '';
                loadSubjects();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
        
        async function addWorksheet(subjectId) {
            const input = document.getElementById('worksheet-' + subjectId);
            const title = input.value.trim();
            if (!title) return;
            
            try {
                await fetch('/api/subjects/' + subjectId + '/worksheets', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title })
                });
                input.value = '';
                loadSubjects();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
        
        async function toggleWorksheet(subjectId, worksheetId, checked) {
            try {
                await fetch('/api/subjects/' + subjectId + '/worksheets/' + worksheetId, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ checked })
                });
                loadSubjects();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
        
        async function deleteSubject(subjectId) {
            if (!confirm('Delete this subject?')) return;
            try {
                await fetch('/api/subjects/' + subjectId, { method: 'DELETE' });
                loadSubjects();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
        
        function renderSubjects() {
            const container = document.getElementById('subjects');
            if (subjects.length === 0) {
                container.innerHTML = '<div class="empty-state"><span class="emoji">📚</span>No subjects added yet.<br>Add your first subject above to get started!</div>';
                return;
            }
            
            container.innerHTML = subjects.map(subject => {
                const completed = subject.worksheets.filter(w => w.checked).length;
                const total = subject.worksheets.length;
                const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
                
                return \`
                    <div class="subject-card">
                        <div class="subject-header">
                            <h3>📚 \${subject.name}</h3>
                            <div class="progress-container">
                                <span class="progress">\${progress}% (\${completed}/\${total})</span>
                                <button class="delete-btn" onclick="deleteSubject('\${subject._id}')" title="Delete Subject">🗑️</button>
                            </div>
                        </div>
                        
                        <div class="worksheets">
                            \${subject.worksheets.map(worksheet => \`
                                <div class="worksheet">
                                    <label>
                                        <input type="checkbox" \${worksheet.checked ? 'checked' : ''} 
                                               onchange="toggleWorksheet('\${subject._id}', '\${worksheet._id}', this.checked)">
                                        <span class="\${worksheet.checked ? 'completed' : ''}">\${worksheet.title}</span>
                                        \${worksheet.checked ? ' ✅' : ' ⏳'}
                                    </label>
                                </div>
                            \`).join('')}
                        </div>
                        
                        <div class="add-worksheet">
                            <input type="text" id="worksheet-\${subject._id}" placeholder="Add worksheet" 
                                   onkeypress="if(event.key==='Enter') addWorksheet('\${subject._id}')">
                            <button onclick="addWorksheet('\${subject._id}')">Add</button>
                        </div>
                    </div>
                \`;
            }).join('');
        }
        
        // Auto-submit on Enter
        document.getElementById('newSubject').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') addSubject();
        });
        
        // Load data on page load
        loadSubjects();
    </script>
</body>
</html>
  `);
});

// ADD SUBJECT
app.post('/api/subjects', async (req, res) => {
  try {
    const user = await User.findById(CURRENT_USER_ID);
    user.subjects.push({ name: req.body.name, worksheets: [] });
    await user.save();
    res.json(user.subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET SUBJECTS
app.get('/api/subjects', async (req, res) => {
  try {
    const user = await User.findById(CURRENT_USER_ID);
    res.json(user.subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD WORKSHEET
app.post('/api/subjects/:subjectId/worksheets', async (req, res) => {
  try {
    const user = await User.findById(CURRENT_USER_ID);
    const subject = user.subjects.id(req.params.subjectId);
    subject.worksheets.push({ title: req.body.title, checked: false });
    await user.save();
    res.json(subject.worksheets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE WORKSHEET STATUS
app.put('/api/subjects/:subjectId/worksheets/:worksheetId', async (req, res) => {
  try {
    const user = await User.findById(CURRENT_USER_ID);
    const subject = user.subjects.id(req.params.subjectId);
    const worksheet = subject.worksheets.id(req.params.worksheetId);
    worksheet.checked = req.body.checked;
    await user.save();
    res.json(worksheet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE SUBJECT
app.delete('/api/subjects/:subjectId', async (req, res) => {
  try {
    const user = await User.findById(CURRENT_USER_ID);
    user.subjects.pull({ _id: req.params.subjectId });
    await user.save();
    res.json(user.subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Open your browser and go to: http://localhost:5000');
  
  // Auto-open browser
  setTimeout(() => {
    const { exec } = require('child_process');
    exec('start http://localhost:5000');
  }, 1000);
});
