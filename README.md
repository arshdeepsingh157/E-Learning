# E-Learn Hub (Frontend-Only)

Static e-learning platform built with React, Tailwind CSS, and Vite.

The app is fully frontend-only and simulates real-world platform behavior through localStorage and mock data.

## Tech Stack

- React (functional components + hooks)
- Tailwind CSS
- Vite
- React Router
- LocalStorage (session, progress, wishlist, enrollments, reviews, quizzes, tests, certificates)
- html2canvas + jsPDF (certificate PDF export)

## Quick Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Lint the project:

```bash
npm run lint
```

## Frontend Features

- Landing page with hero, features, testimonials, CTA
- Courses page with search + filters (category, level, price)
- Course detail page with curriculum, ratings, and local reviews
- Lesson player with embedded video and progress tracking
- Simulated authentication (signup/login/session in localStorage)
- User dashboard with enrolled courses, progress, wishlist, and stats
- Module quizzes (single-choice + multi-select)
- Timed final assessments with pass/fail logic and weak-area analysis
- Certificate preview + PDF download after passing assessment
- Advanced course progress (lessons + quiz average + test score)
- Floating AI chatbot simulation with FAQ + navigation assistance
- Dark/light theme toggle
- Toast notifications

## Folder Structure

```text
src/
	components/
		chatbot/
			ChatbotWidget.jsx
		common/
			Footer.jsx
			Modal.jsx
			Navbar.jsx
			ProgressBar.jsx
			ProtectedRoute.jsx
			ThemeToggle.jsx
			ToastContainer.jsx
		course/
			CertificatePreview.jsx
			CourseCard.jsx
			CourseFilters.jsx
			RatingStars.jsx
		quiz/
			QuestionComponent.jsx
			QuizCard.jsx
	context/
		AuthContext.jsx
		ThemeContext.jsx
		ToastContext.jsx
	data/
		courses.js
		mockUsers.js
		tests.json
		quizzes.json
	hooks/
		useLocalStorage.js
	layouts/
		MainLayout.jsx
	pages/
		CertificatePage.jsx
		CourseDetailPage.jsx
		CoursesPage.jsx
		DashboardPage.jsx
		HomePage.jsx
		LessonPage.jsx
		LoginPage.jsx
		NotFoundPage.jsx
		QuizPage.jsx
		SignupPage.jsx
		TestPage.jsx
	utils/
		certificate.js
		courseHelpers.js
		quizEngine.js
		storage.js
	App.jsx
	index.css
	main.jsx
```

## Key Files

- Routing and app shell: `src/App.jsx`
- Main providers setup: `src/main.jsx`
- Navbar component: `src/components/common/Navbar.jsx`
- Course card component: `src/components/course/CourseCard.jsx`
- Chatbot component: `src/components/chatbot/ChatbotWidget.jsx`
- Quiz page: `src/pages/QuizPage.jsx`
- Test page: `src/pages/TestPage.jsx`
- Certificate page: `src/pages/CertificatePage.jsx`
- Dashboard page: `src/pages/DashboardPage.jsx`
- Reusable question renderer: `src/components/quiz/QuestionComponent.jsx`
- Reusable quiz card: `src/components/quiz/QuizCard.jsx`
- Reusable progress bar: `src/components/common/ProgressBar.jsx`
- Certificate preview component: `src/components/course/CertificatePreview.jsx`
- Mock course data: `src/data/courses.js`
- Quiz data: `src/data/quizzes.json`
- Test data: `src/data/tests.json`
- Assessment utilities: `src/utils/quizEngine.js`
- Certificate generation utility: `src/utils/certificate.js`
- Local storage functions: `src/utils/storage.js`

## LocalStorage Schema

The app keeps assessment data per user so backend migration is straightforward later.

- `elearn_users`: array of user records
- `elearn_session`: active user session object
- `elearn_wishlist`: `{ [userId]: string[] }`
- `elearn_enrollments`: `{ [userId]: string[] }`
- `elearn_progress`: `{ [userId]: { [courseId]: { completedLessons: string[] } } }`
- `elearn_reviews`: `{ [courseId]: Review[] }`
- `elearn_quiz_results`: `{ [userId]: { [courseId]: { [quizId]: QuizAttempt[] } } }`
- `elearn_test_results`: `{ [userId]: { [courseId]: { attempts: TestAttempt[] } } }`
- `elearn_certificates`: `{ [userId]: { [courseId]: CertificateRecord } }`

## Demo Credentials

- Email: `demo@elearnhub.dev`
- Password: `demo1234`

These are seeded automatically from `src/data/mockUsers.js` if no users exist in localStorage.

## Future Full-Stack Extension Path

This structure is designed so you can replace localStorage with APIs later:

- Replace storage utility methods with API service calls.
- Keep page/component interfaces unchanged where possible.
- Introduce server auth + JWT while keeping AuthContext API stable.
- Move mock data to backend endpoints.
