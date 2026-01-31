# 🎤 Academic Tracker - Viva Questions & Answers

## Technical Questions

### Q1: What is the architecture of your project?
**A:** Three-tier architecture:
- **Frontend**: React.js PWA with responsive design
- **Backend**: Node.js with Express.js RESTful API
- **Database**: MongoDB with Mongoose ODM

### Q2: Why did you choose MongoDB over SQL databases?
**A:** 
- Flexible schema for nested data (subjects → worksheets)
- JSON-like documents match JavaScript objects
- Easy to scale horizontally
- No complex joins needed for our use case

### Q3: How does your mobile app work?
**A:** Progressive Web App (PWA):
- Service worker for offline functionality
- Web App Manifest for installation
- Responsive CSS for mobile optimization
- Works on both Android and iOS

### Q4: Explain your API design.
**A:** RESTful API following standard conventions:
- `GET /api/subjects` - Retrieve data
- `POST /api/subjects` - Create new subject
- `PUT /api/subjects/:id/worksheets/:id` - Update worksheet
- Proper HTTP status codes and error handling

### Q5: How do you handle CORS?
**A:** Custom middleware in Express:
```javascript
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
```

## Functional Questions

### Q6: What problem does your app solve?
**A:** Helps students track academic progress by:
- Organizing subjects systematically
- Managing worksheets/assignments
- Visual progress tracking with percentages
- Mobile accessibility for on-the-go updates

### Q7: Who is your target audience?
**A:** 
- Students (school/college)
- Teachers for assignment tracking
- Parents monitoring child's progress
- Anyone needing task organization

### Q8: How do you ensure data persistence?
**A:** 
- MongoDB stores all data permanently
- Auto-reconnection on server restart
- User data loaded automatically
- Real-time updates to database

## Implementation Questions

### Q9: How did you implement real-time updates?
**A:** 
- Frontend makes API calls on every action
- Database updates immediately
- UI refreshes after successful operations
- Error handling for failed requests

### Q10: What security measures did you implement?
**A:** 
- Input validation on both frontend and backend
- Error handling to prevent crashes
- CORS configuration for controlled access
- MongoDB injection prevention through Mongoose

### Q11: How is your app scalable?
**A:** 
- Modular code structure
- Separate frontend/backend
- Database can handle multiple users
- API can support mobile apps, web apps, etc.

### Q12: What testing did you perform?
**A:** 
- Manual API testing with Thunder Client
- Frontend functionality testing
- Mobile responsiveness testing
- Cross-browser compatibility
- Error scenario testing

## Project Management Questions

### Q13: What challenges did you face?
**A:** 
- CORS configuration for frontend-backend communication
- MongoDB connection setup
- Mobile responsive design
- Service worker implementation for PWA

### Q14: How long did the project take?
**A:** 
- Planning: 1 day
- Backend development: 2 days
- Frontend development: 2 days
- Mobile optimization: 1 day
- Testing & documentation: 1 day

### Q15: What would you improve?
**A:** 
- User authentication system
- Multiple user support
- Due dates and reminders
- Progress analytics and charts
- Dark mode theme
- Push notifications

## Demo Script

### Q16: Can you demonstrate the app?
**A:** 
1. Show backend running on port 5000
2. Open React app on localhost:3000
3. Add subject "Mathematics"
4. Add worksheets "Algebra", "Geometry"
5. Check/uncheck to show progress updates
6. Show mobile view and PWA installation
7. Demonstrate offline functionality

### Q17: What technologies did you learn?
**A:** 
- Full-stack JavaScript development
- RESTful API design
- MongoDB database operations
- React.js frontend framework
- Progressive Web App concepts
- Mobile-first responsive design

**Preparation Tip**: Practice the demo multiple times and be ready to explain any part of the code! 🚀