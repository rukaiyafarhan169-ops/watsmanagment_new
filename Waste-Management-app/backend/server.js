const express = require('express');  
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb', type: 'application/json' }));
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/waste_Management_App', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected to waste_Management_App"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

const db = mongoose.connection;
db.on('error', (err) => console.error('MongoDB connection error event:', err));
db.once('open', () => console.log('✅ MongoDB connection is open'));

// ------------------ USER SCHEMA & ROUTES ------------------
const userSchema = new mongoose.Schema({
  fullName: String,
  nicNumber: String,
  phoneNumber: String,
  cityTown: String,
  streetVillage: String,
  houseNumber: String,
  postalCode: String,
  province: String,
  district: String,
  username: String,
  password: String,
});

const User = mongoose.model('User', userSchema);

// Signup
app.post('/signup', async (req, res) => {
  try {
    const exists = await User.findOne({ username: req.body.username });
    if (exists) return res.status(400).json({ message: 'Username already exists' });

    const user = new User(req.body);
    await user.save();
    console.log("✅ New user registered:", user.username);
    res.json({ message: 'Signup successful' });
  } catch (error) {
    console.error('❌ Signup error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Login
app.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({
      username: req.body.username,
      password: req.body.password,
    });

    if (!user) return res.status(401).json({ message: 'Invalid username or password' });

    console.log("✅ Login successful:", user.username);
    res.json({ message: 'Login successful' });
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// ------------------ COMPLAINT SCHEMA & ROUTES ------------------
const complaintSchema = new mongoose.Schema({
  complaintType: String,
  description: String,
  location: String,
  priority: String,
  contactName: String,
  contactInfo: String,
  imageUri: String, // base64 string will be stored here
  createdAt: { type: Date, default: Date.now },
});

const Complaint = mongoose.model('Complaint', complaintSchema);

// ✅ Updated Complaint Route to handle base64 image without Multer
app.post('/submit-complaint', async (req, res) => {
  try {
    const { complaintType, description, location, priority, contactName, contactInfo, image } = req.body;

    const newComplaint = new Complaint({
      complaintType,
      description,
      location,
      priority,
      contactName,
      contactInfo,
      imageUri: image || null, // base64 string from frontend
    });

    await newComplaint.save();
    console.log("✅ Complaint saved:", newComplaint);
    res.status(200).json({ message: 'Complaint submitted successfully' });
  } catch (error) {
    console.error('❌ Complaint submission error:', error);
    res.status(500).json({ error: 'Failed to submit complaint' });
  }
});

// ------------------ SPECIAL REQUEST SCHEMA ------------------
const specialRequestSchema = new mongoose.Schema({
  specialRequest: String,
  address: String,
  phone: String,
  collectionDate: String,
  collectionTime: String,
  createdAt: { type: Date, default: Date.now },
});

const SpecialRequest = mongoose.model('SpecialRequest', specialRequestSchema);

// Submit Special Request
app.post('/submit-special', async (req, res) => {
  try {
    const request = new SpecialRequest(req.body);
    await request.save();
    console.log("✅ Special request saved:", request);
    res.status(200).json({ message: 'Special request submitted successfully' });
  } catch (error) {
    console.error('❌ Special request submission error:', error);
    res.status(500).json({ error: 'Failed to submit request' });
  }
});

// ------------------ COMPOST REGISTRATION SCHEMA ------------------
const compostSchema = new mongoose.Schema({
  name: String,
  phone: String,
  address: String,
  compostType: String,
  weight: String,
  collectionDate: String,
  createdAt: { type: Date, default: Date.now },
});

const CompostRegistration = mongoose.model('CompostRegistration', compostSchema);

// Submit Compost Registration
app.post('/submit-compost', async (req, res) => {
  try {
    const compost = new CompostRegistration(req.body);
    await compost.save();
    console.log("✅ Compost registration saved:", compost);
    res.status(200).json({ message: 'Compost registration submitted successfully' });
  } catch (error) {
    console.error('❌ Compost registration submission error:', error);
    res.status(500).json({ error: 'Failed to submit compost registration' });
  }
});

// ------------------ USER SCHEMA SINHALESE ------------------
const usersSinSchema = new mongoose.Schema({
  නම: { type: String, required: true },
  ජා_හැ: { type: String, required: true },
  දුරකථන_අංකය: { type: String, required: true },
  ගෘහ_අංකය: { type: String, required: true },
  පින්_කේතය: { type: String, required: true },
  province: { type: String, required: true },
  district: { type: String, required: true },
  පරිශීලක_නම: { type: String, required: true, unique: true },
  මුරපදය: { type: String, required: true },
}, { versionKey: false });

const UsersSin = mongoose.model('usersSin', usersSinSchema);

app.post('/signup_si', async (req, res) => {
  console.log('Request to /signup_si:', req.body);
  try {
    const exists = await UsersSin.findOne({ පරිශීලක_නම: req.body.පරිශීලක_නම });
    if (exists) {
      return res.status(400).json({ message: 'පරිශීලක නාමය දැනටමත් පවතී' });
    }
    const newUser = new UsersSin(req.body);
    await newUser.save();
    console.log("✅ New user registered:", newUser.පරිශීලක_නම);
    res.json({ message: 'සයින් අප් සාර්ථකයි' });
  } catch (error) {
    console.error('❌ Signup error:', error);
    res.status(500).json({ message: error.message, error });
  }
});

// ------------------ LOGIN ROUTE SINHALESE ------------------
app.post('/login_si', async (req, res) => {
  try {
    const user = await UsersSin.findOne({
      පරිශීලක_නම: req.body.පරිශීලක_නම,
      මුරපදය: req.body.මුරපදය,
    });

    if (!user) {
      return res.status(401).json({ message: 'වලංගු පරිශීලක නාමයක් හෝ මුරපදයක් නොවේ' });
    }

    console.log("✅ Login successful:", user.පරිශීලක_නම);
    res.json({ message: 'ලොග් ඉන් සාර්ථකයි' });
  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({ message: error.message });
  }
});

// ------------------ TAMIL USERS SCHEMA ------------------
const usersTaSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  nicNumber: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  houseNumber: { type: String, required: true },
  postalCode: { type: String, required: true },
  province: { type: String, required: true },
  district: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { versionKey: false });

const UsersTa = mongoose.model("usersTa", usersTaSchema);

app.post("/signup_ta", async (req, res) => {
  console.log("✅ Incoming Tamil signup request:", req.body);
  try {
    const exists = await UsersTa.findOne({ username: req.body.username });
    if (exists) return res.status(400).json({ message: "இந்த பயனர் பெயர் ஏற்கனவே உள்ளது" });
    const newUser = new UsersTa(req.body);
    await newUser.save();
    console.log("✅ New Tamil user registered:", newUser.username);
    res.json({ message: "பதிவு வெற்றிகரமாக முடிந்தது" });
  } catch (error) {
    console.error("❌ Signup error (Tamil):", error);
    res.status(500).json({ message: error.message });
  }
});

app.post("/login_ta", async (req, res) => {
  try {
    const user = await UsersTa.findOne({
      username: req.body.username,
      password: req.body.password,
    });

    if (!user) return res.status(401).json({ message: "தவறான பயனர் பெயர் அல்லது கடவுச்சொல்" });

    console.log("✅ Tamil login success:", user.username);
    res.json({ message: "உள் நுழைவு வெற்றிகரமாக முடிந்தது" });
  } catch (error) {
    console.error("❌ Login error (Tamil):", error);
    res.status(500).json({ message: error.message });
  }
});

// ------------------ NOTIFICATIONS ------------------
const notificationSchema = new mongoose.Schema({
  title: String,
  message: String,
  town: String,
  createdAt: { type: Date, default: Date.now },
});

const Notification = mongoose.model("Notification", notificationSchema, "Notification");

app.get("/notifications", async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    console.log("Fetched notifications:", notifications);
    res.json(notifications);
  } catch (error) {
    console.error("❌ Error fetching notifications:", error);
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
});

// ------------------ USER FETCH ------------------
app.get('/user/:username', async (req, res) => {
  try {
    const username = req.params.username;
    const users = await User.findOne({ username });
    if (!users) return res.status(404).json({ message: 'User not found' });
    res.json(users);
  } catch (error) {
    console.error('❌ Fetch user error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// ------------------ START SERVER ------------------
app.listen(PORT, () => {
  console.log(` Server running on http://192.168.8.152:${PORT}`);
});
