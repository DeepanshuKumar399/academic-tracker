const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/academic_tracker')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Schema
const UserSchema = new mongoose.Schema({
  name: String,
  subjects: [{
    name: String,
    worksheets: [{
      title: String,
      checked: Boolean
    }]
  }]
});

const User = mongoose.model('User', UserSchema);

let CURRENT_USER_ID = null;

async function createUserIfNotExists() {
  const users = await User.find();
  if (users.length === 0) {
    const user = await User.create({ name: "Deepanshu", subjects: [] });
    CURRENT_USER_ID = user._id;
  } else {
    CURRENT_USER_ID = users[0]._id;
  }
}
createUserIfNotExists();

// Frontend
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
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        .container { max-width: 800px; margin: 0 auto; }
        .header { text-align: center; margin-bottom: 30px; color: white; }
        .header h1 { font-size: 2.5rem; margin-bottom: 15px; }
        .status { 
            display: inline-block;
            padding: 10px 20px; 
            border-radius: 25px; 
            font-weight: 500;
            background: rgba(255,255,255,0.2);
            backdrop-filter: blur(10px);
        }
        .add-section { 
            background: rgba(255,255,255,0.95); 
            padding: 25px; 
            border-radius: 15px; 
            margin-bottom: 30px; 
            display: flex;
            gap: 15px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }
        .add-section input { 
            flex: 1;
            padding: 15px; 
            border: 2px solid #e1e5e9; 
            border-radius: 10px; 
            font-size: 16px;
        }
        .add-section button { 
            padding: 15px 30px; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
            color: white; 
            border: none; 
            border-radius: 10px; 
            font-weight: 600;
            cursor: pointer;
        }
        .subject-card { 
            background: rgba(255,255,255,0.95); 
            margin-bottom: 20px; 
            padding: 25px; 
            border-radius: 15px; 
            box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }
        .subject-header { 
            display: flex; 
            justify-content: space-between; 
            align-items: center; 
            margin-bottom: 20px; 
            padding-bottom: 15px;
            border-bottom: 2px solid #f0f0f0;
        }
        .subject-header h3 { color: #333; font-size: 1.3rem; }
        .progress-container { display: flex; align-items: center; gap: 15px; }
        .progress { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
            color: white;
            padding: 8px 15px; 
            border-radius: 20px; 
            font-size: 13px;
            font-weight: 600;
        }
        .worksheet { 
            margin: 10px 0; 
            padding: 15px; 
            background: #f8f9fa; 
            border-radius: 10px; 
            border-left: 4px solid #667eea;
        }
        .worksheet label { display: flex; align-items: center; cursor: pointer; }
        .worksheet input { margin-right: 15px; transform: scale(1.2); }
        .completed { text-decoration: line-through; opacity: 0.6; }
        .add-worksheet { 
            margin-top: 20px; 
            display: flex;
            gap: 10px;
        }
        .add-worksheet input { 
            flex: 1;
            padding: 12px; 
            border: 2px solid #e1e5e9; 
            border-radius: 8px;
        }
        .add-worksheet button { 
            padding: 12px 20px; 
            background: #28a745; 
            color: white; 
            border: none; 
            border-radius: 8px; 
            cursor: pointer;
        }
        .delete-btn { 
            background: #dc3545; 
            color: white; 
            border: none; 
            padding: 8px 15px; 
            border-radius: 8px; 
            cursor: pointer;
        }
        .empty-state {
            text-align: center;
            padding: 60px 20px;
            color: rgba(255,255,255,0.9);
            font-size: 18px;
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
            <input type="text" id="newSubject" placeholder="Enter subject name (e.g., Mathematics, Physics)">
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
                document.getElementById('status').innerHTML = '✅ Connected to backend';
            } catch (error) {
                document.getElementById('status').innerHTML = '❌ Error: ' + error.message;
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
            
            // Check if input is a number
            const num = parseInt(title);
            if (!isNaN(num) && num > 0) {
                // Auto-generate multiple worksheets
                for (let i = 1; i <= num; i++) {
                    try {
                        await fetch('/api/subjects/' + subjectId + '/worksheets', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ title: `Worksheet ${i}` })
                        });
                    } catch (error) {
                        alert('Error: ' + error.message);
                        return;
                    }
                }
            } else {
                // Add single worksheet with custom name
                try {
                    await fetch('/api/subjects/' + subjectId + '/worksheets', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ title })
                    });
                } catch (error) {
                    alert('Error: ' + error.message);
                    return;
                }
            }
            
            input.value = '';
            loadSubjects();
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
            if (!confirm('Delete this subject and all its worksheets?')) return;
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
                container.innerHTML = '<div class="empty-state">📚<br><br>No subjects added yet.<br>Add your first subject above!</div>';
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
                                <button class="delete-btn" onclick="deleteSubject('\${subject._id}')">Delete</button>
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
                            <input type="text" id="worksheet-\${subject._id}" placeholder="Add worksheet or enter number (e.g., 10)" 
                                   onkeypress="if(event.key==='Enter') addWorksheet('\${subject._id}')">
                            <button onclick="addWorksheet('\${subject._id}')">Add</button>
                        </div>
                    </div>
                \`;
            }).join('');
        }
        
        document.getElementById('newSubject').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') addSubject();
        });
        
        loadSubjects();
    </script>
</body>
</html>
  `);
});

// API Routes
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

app.get('/api/subjects', async (req, res) => {
  try {
    const user = await User.findById(CURRENT_USER_ID);
    res.json(user.subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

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
  console.log('Open: http://localhost:5000');
  
  setTimeout(() => {
    const { exec } = require('child_process');
    exec('start http://localhost:5000');
  }, 1000);
});