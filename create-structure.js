const fs = require("fs");
const path = require("path");

function createFile(filePath) {
    const fullPath = path.join(__dirname, filePath);

    fs.mkdirSync(path.dirname(fullPath), { recursive: true });

    if (!fs.existsSync(fullPath)) {
        fs.writeFileSync(fullPath, "");
        console.log("Created:", filePath);
    } else {
        console.log("Exists :", filePath);
    }
}

const files = [

/* ===========================
   ROOT FILES
=========================== */

"README.md",
".gitignore",
"package.json",

/* ===========================
   CLIENT
=========================== */

"client/package.json",
"client/vite.config.js",

"client/public/index.html",
"client/public/favicon.ico",

"client/src/App.jsx",
"client/src/main.jsx",
"client/src/App.css",
"client/src/index.css",

/* Assets */

"client/src/assets/images/.gitkeep",
"client/src/assets/icons/.gitkeep",
"client/src/assets/logo/.gitkeep",

/* Components */

"client/src/components/Navbar.jsx",
"client/src/components/Footer.jsx",
"client/src/components/Hero.jsx",
"client/src/components/SubjectCard.jsx",
"client/src/components/NoteCard.jsx",
"client/src/components/PremiumBadge.jsx",
"client/src/components/SearchBar.jsx",
"client/src/components/Loader.jsx",
"client/src/components/Button.jsx",
"client/src/components/Input.jsx",
"client/src/components/Modal.jsx",
"client/src/components/Sidebar.jsx",
"client/src/components/Breadcrumb.jsx",
"client/src/components/Pagination.jsx",
"client/src/components/ProtectedRoute.jsx",

/* Pages */

"client/src/pages/Home.jsx",
"client/src/pages/Login.jsx",
"client/src/pages/Register.jsx",
"client/src/pages/Dashboard.jsx",
"client/src/pages/Branch.jsx",
"client/src/pages/Semester.jsx",
"client/src/pages/Subject.jsx",
"client/src/pages/Notes.jsx",
"client/src/pages/PDFViewer.jsx",
"client/src/pages/Premium.jsx",
"client/src/pages/Payment.jsx",
"client/src/pages/Profile.jsx",
"client/src/pages/Contact.jsx",
"client/src/pages/About.jsx",
"client/src/pages/ForgotPassword.jsx",
"client/src/pages/ResetPassword.jsx",
"client/src/pages/NotFound.jsx",

/* Context */

"client/src/context/AuthContext.jsx",
"client/src/context/ThemeContext.jsx",

/* Services */

"client/src/services/api.js",
"client/src/services/authService.js",
"client/src/services/noteService.js",
"client/src/services/paymentService.js",

/* Utils */

"client/src/utils/helpers.js",
"client/src/utils/constants.js",
"client/src/utils/formatDate.js",
"client/src/utils/storage.js",
/* ===========================
   SERVER
=========================== */

"server/package.json",
"server/server.js",
"server/.env",
"server/.env.example",

/* Config */

"server/config/db.js",
"server/config/cloudinary.js",
"server/config/razorpay.js",

/* Controllers */

"server/controllers/authController.js",
"server/controllers/userController.js",
"server/controllers/noteController.js",
"server/controllers/paymentController.js",
"server/controllers/adminController.js",
"server/controllers/branchController.js",
"server/controllers/semesterController.js",
"server/controllers/subjectController.js",

/* Middleware */

"server/middleware/auth.js",
"server/middleware/admin.js",
"server/middleware/upload.js",
"server/middleware/errorHandler.js",

/* Models */

"server/models/User.js",
"server/models/Note.js",
"server/models/Branch.js",
"server/models/Semester.js",
"server/models/Subject.js",
"server/models/Payment.js",

/* Routes */

"server/routes/authRoutes.js",
"server/routes/userRoutes.js",
"server/routes/noteRoutes.js",
"server/routes/paymentRoutes.js",
"server/routes/adminRoutes.js",
"server/routes/branchRoutes.js",
"server/routes/semesterRoutes.js",
"server/routes/subjectRoutes.js",

/* Utils */

"server/utils/token.js",
"server/utils/sendEmail.js",
"server/utils/generateInvoice.js",

/* Uploads */

"server/uploads/pdf/.gitkeep",
"server/uploads/thumbnails/.gitkeep",

/* Logs */

"server/logs/.gitkeep",

/* Public */

"server/public/.gitkeep",

/* Temp */

"server/temp/.gitkeep",

/* Docs */

"server/docs/API.md",

/* Tests */

"server/tests/auth.test.js",
"server/tests/note.test.js",
"server/tests/payment.test.js",
/* ===========================
   ADMIN PANEL
=========================== */

"admin/package.json",

"admin/src/App.jsx",
"admin/src/main.jsx",

/* Components */

"admin/src/components/Navbar.jsx",
"admin/src/components/Sidebar.jsx",
"admin/src/components/Table.jsx",
"admin/src/components/Card.jsx",
"admin/src/components/Loader.jsx",
"admin/src/components/ProtectedAdmin.jsx",

/* Pages */

"admin/src/pages/Login.jsx",
"admin/src/pages/Dashboard.jsx",
"admin/src/pages/UploadNotes.jsx",
"admin/src/pages/ManageNotes.jsx",
"admin/src/pages/ManageUsers.jsx",
"admin/src/pages/ManageSubjects.jsx",
"admin/src/pages/ManageBranches.jsx",
"admin/src/pages/ManageSemesters.jsx",
"admin/src/pages/Payments.jsx",
"admin/src/pages/Analytics.jsx",
"admin/src/pages/Settings.jsx",

/* Services */

"admin/src/services/api.js",

/* Utils */

"admin/src/utils/helpers.js",

/* Styles */

"admin/src/index.css",

];

files.forEach(createFile);

console.log("\n========================================");
console.log("🎉 StudyHub Project Structure Created");
console.log("========================================");
console.log(`📂 Total Files Created: ${files.length}`);
console.log("✅ You can now start coding.");