# 🌾 Bhoomi - Smart Agriculture Solutions

**Bhoomi** (meaning "Land" in Hindi) is a web application designed to empower farmers and connect them with consumers. The platform provides smart agriculture solutions, educational resources, and a marketplace for direct farmer-to-consumer interactions.

## 🚀 Features

### 🔐 Role-Based Authentication

- **Dual User Roles**: Separate interfaces for Farmers and Consumers
- **Secure Login System**: Role-specific authentication with database validation
- **Protected Routes**: Users can only access their designated dashboard
- **Smart Validation**: Prevents cross-role login attempts with helpful error messages

### 👨‍🌾 Farmer Features

- Dedicated farmer dashboard
- Access to agricultural resources and tutorials
- Crop management tools
- Direct connection to consumers

### 🛒 Consumer Features

- Dedicated consumer dashboard
- Browse products directly from farmers
- Access to fresh, locally-sourced produce
- Support local agriculture

### 🎨 Modern UI/UX

- Beautiful, earthy color scheme with green and soil tones
- Responsive design for all devices
- Smooth animations and transitions
- Custom 3D animated buttons
- Glassmorphism effects
- Professional theme toggle icon
- Borderless navigation buttons with subtle hover effects

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Backend**: Supabase (Authentication & Database)
- **Styling**: CSS3 with custom design system
- **State Management**: React Hooks

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account

## ⚙️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Bhoomi
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   VITE_SUPABASE_URL=your-supabase-project-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. **Set up Supabase Database**

   Create two tables in your Supabase project:

   **Farmers Table:**

   ```sql
   CREATE TABLE farmers (
     id UUID PRIMARY KEY REFERENCES auth.users(id),
     name TEXT NOT NULL,
     email TEXT NOT NULL,
     contact TEXT,
     gender TEXT,
     location TEXT,
     pincode TEXT,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

   **Consumers Table:**

   ```sql
   CREATE TABLE consumers (
     id UUID PRIMARY KEY REFERENCES auth.users(id),
     name TEXT NOT NULL,
     email TEXT NOT NULL,
     contact TEXT,
     gender TEXT,
     location TEXT,
     pincode TEXT,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

5. **Run the development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173/`

## 🔒 Authentication Flow

### How Role-Based Authentication Works

1. **User selects role** on the landing page:
   - "I am a Farmer" → Sets role to `farmer`
   - "I am a Consumer" → Sets role to `consumer`

2. **Login validation**:
   - User enters email and password
   - System authenticates with Supabase Auth
   - System validates user exists in the correct database table:
     - Farmer login → Checks `farmers` table
     - Consumer login → Checks `consumers` table

3. **Access control**:
   - ✅ If user exists in correct table → Login successful
   - ❌ If user doesn't exist in selected role's table → Login rejected with helpful error message

### Example Error Messages

- _"This email is not registered as a Farmer. Please use the 'I am a Consumer' option if you registered as a consumer."_
- _"This email is not registered as a Consumer. Please use the 'I am a Farmer' option if you registered as a farmer."_

## 📁 Project Structure

```
Bhoomi/
├── src/
│   ├── assets/          # Images, logos, and static assets
│   ├── components/      # React components
│   │   ├── common/      # Reusable components
│   │   │   ├── Header.tsx
│   │   │   ├── Header.css
│   │   │   └── ThemeToggle.tsx
│   │   ├── farmer/      # Farmer-specific components
│   │   │   ├── FarmerDashboard.tsx
│   │   │   └── FarmerDashboard.css
│   │   ├── consumer/    # Consumer-specific components
│   │   │   ├── ConsumerDashboard.tsx
│   │   │   └── ConsumerDashboard.css
│   │   ├── LandingPage.tsx
│   │   ├── LandingPage.css
│   │   ├── Login.tsx
│   │   ├── Login.css
│   │   ├── Register.tsx
│   │   ├── Register.css
│   │   ├── Loader.tsx
│   │   ├── AboutUs.tsx
│   │   └── AboutUs.css
│   ├── types/           # Shared TypeScript types
│   │   └── index.ts
│   ├── constants/       # Shared constants
│   │   └── index.ts
│   ├── supabaseClient.ts  # Supabase configuration
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── .env                 # Environment variables (not in git)
├── package.json
└── README.md
```

### Code Organization Benefits

✅ **Reusable Components**: Header and ThemeToggle components are used across multiple pages  
✅ **Shared Types**: Centralized TypeScript interfaces in `types/index.ts`  
✅ **Constants**: App-wide constants in `constants/index.ts`  
✅ **Role-Based Organization**: Farmer and consumer components in separate folders  
✅ **DRY Principle**: Eliminated 200+ lines of duplicate code  
✅ **Easy Maintenance**: Changes to header affect all pages automatically  
✅ **Scalability**: Easy to add new farmer or consumer features in their respective folders

## 🧪 Testing

### Manual Testing Checklist

- [ ] Register as a Farmer
- [ ] Register as a Consumer
- [ ] Login as Farmer through "I am a Farmer"
- [ ] Login as Consumer through "I am a Consumer"
- [ ] Try logging in as Farmer through "I am a Consumer" (should fail)
- [ ] Try logging in as Consumer through "I am a Farmer" (should fail)
- [ ] Verify error messages are clear and helpful
- [ ] Test logout functionality
- [ ] Verify dashboard access based on role

## 🚧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Features

When adding new features, make sure to:

1. Update this README with feature documentation
2. Test role-based access if the feature is role-specific
3. Update the database schema if needed
4. Document any new environment variables

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with React + TypeScript + Vite
- Powered by Supabase
- Designed for farmers and agricultural communities

---

**Made with ❤️ for farmers and sustainable agriculture**
