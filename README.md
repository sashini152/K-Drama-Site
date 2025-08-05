# Angular TypeScript Application

A comprehensive Angular TypeScript application with authentication, user management, and modern UI design.

## Features

### 🔐 Authentication System
- **Login/Register**: Complete authentication flow with form validation
- **Route Protection**: Auth guards to protect private routes
- **Session Management**: Local storage-based session handling
- **Mock Authentication**: Simulated API calls for demonstration

### 📊 Dashboard
- **Statistics Cards**: Display key metrics and data
- **Recent Activities**: Show latest user activities
- **Quick Actions**: Easy access to common functions
- **Responsive Design**: Works on all device sizes

### 👥 User Management
- **CRUD Operations**: Create, Read, Update, Delete users
- **Search & Filter**: Find users by name, email, or role
- **Role Management**: Admin and User roles
- **Status Tracking**: Active/Inactive user status
- **Modal Forms**: Clean interface for user operations

### 🎨 Modern UI/UX
- **Responsive Design**: Mobile-first approach
- **Modern Styling**: Clean, professional appearance
- **Smooth Animations**: Enhanced user experience
- **Accessibility**: Proper focus management and ARIA support

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd sashini
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

## Usage

### Login Credentials
For testing purposes, use these credentials:
- **Email**: `admin@example.com`
- **Password**: `password123`

### Application Flow

1. **Login Page** (`/login`)
   - Enter credentials to access the application
   - Form validation ensures proper input
   - Error handling for invalid credentials

2. **Registration Page** (`/register`)
   - Create new user accounts
   - Password confirmation validation
   - Automatic login after successful registration

3. **Dashboard** (`/dashboard`)
   - Overview of application statistics
   - Recent activity feed
   - Quick action buttons
   - Navigation to other sections

4. **User Management** (`/users`)
   - View all users in a table format
   - Search and filter functionality
   - Add new users via modal form
   - Edit existing user information
   - Delete users with confirmation

### Features in Detail

#### Authentication
- **Login Form**: Email and password validation
- **Registration Form**: Name, email, password, and confirmation
- **Session Persistence**: Login state maintained across browser sessions
- **Route Guards**: Protected routes redirect to login if not authenticated

#### User Management
- **User Table**: Displays user information with sorting and filtering
- **Add User**: Modal form with validation
- **Edit User**: Pre-populated form for updating user data
- **Delete User**: Confirmation dialog before deletion
- **Search**: Real-time search across name, email, and role fields

#### Dashboard Features
- **Statistics Cards**: Total users, active users, new users, revenue
- **Activity Feed**: Recent user actions and system events
- **Quick Actions**: Direct access to common functions
- **Responsive Layout**: Adapts to different screen sizes

## Project Structure

```
src/
├── app/
│   ├── dashboard/           # Dashboard component
│   ├── login/              # Login component
│   ├── register/           # Registration component
│   ├── users/              # User management component
│   ├── services/           # Application services
│   │   ├── auth.service.ts # Authentication service
│   │   └── user.service.ts # User management service
│   ├── guards/             # Route guards
│   │   └── auth.guard.ts   # Authentication guard
│   ├── app.component.ts    # Main app component
│   ├── app.routes.ts       # Application routes
│   └── app.config.ts       # App configuration
├── styles.css              # Global styles
└── main.ts                 # Application entry point
```

## Technologies Used

- **Angular 20**: Latest version with standalone components
- **TypeScript**: Type-safe development
- **RxJS**: Reactive programming for async operations
- **Angular Forms**: Reactive forms with validation
- **Angular Router**: Client-side routing
- **CSS3**: Modern styling with Flexbox and Grid
- **Local Storage**: Session management

## Development

### Available Scripts

- `npm start`: Start development server
- `npm run build`: Build for production
- `npm run test`: Run unit tests
- `npm run watch`: Build in watch mode

### Code Organization

- **Components**: Standalone Angular components
- **Services**: Injectable services for data management
- **Guards**: Route protection and authentication
- **Interfaces**: TypeScript interfaces for type safety
- **Styles**: Component-specific and global CSS

## Customization

### Adding New Features

1. **Create Component**: Use Angular CLI or create manually
2. **Add Route**: Update `app.routes.ts` with new route
3. **Create Service**: Add service for data management
4. **Update Navigation**: Add links in dashboard or navigation

### Styling

- **Component Styles**: Each component has its own CSS file
- **Global Styles**: `styles.css` for application-wide styling
- **CSS Variables**: Consistent color scheme and spacing
- **Responsive Design**: Mobile-first approach

## Security Features

- **Route Guards**: Protect private routes
- **Form Validation**: Client-side input validation
- **Session Management**: Secure session handling
- **Mock Authentication**: Simulated secure login process

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and demonstration purposes.

## Support

For questions or issues, please refer to the Angular documentation or create an issue in the repository.
