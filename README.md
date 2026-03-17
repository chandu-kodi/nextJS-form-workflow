# Form Workflow App

A multi-step form application built with Next.js App Router, TypeScript, Material UI, and Zod for validation. This application demonstrates a comprehensive grievance/request submission workflow with draft saving, form validation, and server-side processing.

## Features

- **Multi-step Form**: 5-step form wizard with progress indicator
- **Real-time Validation**: Per-step validation using Zod schemas
- **Draft Saving**: Auto-save and restore form data using localStorage
- **Responsive Design**: Mobile-friendly Material UI components
- **Server Actions**: Next.js Server Actions for form submission
- **Type Safety**: Full TypeScript implementation
- **Clean Architecture**: Organized folder structure following Next.js App Router conventions

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: Material UI (MUI) v5
- **Validation**: Zod
- **Styling**: Material UI theme system
- **State Management**: React Context API

## Project Structure

```
form-workflow-app/
├── app/                          # Next.js App Router
│   ├── form/                     # Form pages
│   │   ├── page.tsx             # Main form page
│   │   └── success/             # Success page
│   │       └── page.tsx
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page (redirects to form)
├── src/
│   ├── components/              # React components
│   │   ├── FormContext.tsx      # Form state management
│   │   ├── FormNavigation.tsx   # Step navigation
│   │   ├── MultiStepForm.tsx    # Main form component
│   │   ├── Step1PersonalInfo.tsx
│   │   ├── Step2RequestDetails.tsx
│   │   ├── Step3AdditionalInfo.tsx
│   │   ├── Step4Agreement.tsx
│   │   └── Step5Review.tsx
│   ├── lib/                     # Utility libraries
│   │   ├── actions.ts           # Server actions
│   │   ├── theme.ts             # Material UI theme
│   │   └── validation.ts        # Zod schemas
│   └── types/                   # TypeScript types
│       └── form.ts
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## Form Steps

1. **Personal Information**: Name, email, phone
2. **Request Details**: Type, subject, description, priority
3. **Additional Information**: Department, attachments, contact preference
4. **Agreement**: Terms and conditions acceptance
5. **Review**: Complete review before submission

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd form-workflow-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Usage

1. **Start the Application**: Run `npm run dev`
2. **Navigate**: The home page redirects to the form (`/form`)
3. **Complete the Form**: Fill in each step with required information
4. **Navigate Steps**: Use Next/Back buttons or click on completed steps
5. **Save Draft**: Click "Save Draft" to preserve progress locally
6. **Review**: Review all information on the final step
7. **Submit**: Submit the form to receive a confirmation with reference number

## Key Features Explained

### Form Validation
- Each step has its own Zod validation schema
- Real-time validation feedback
- Cannot proceed to next step if current step has errors
- Final validation on submission

### Draft Management
- Automatic draft saving to localStorage
- Draft restoration on page reload
- Manual draft save button
- Draft cleared after successful submission

### Server Actions
- Form submission handled by Next.js Server Actions
- Simulated processing time (2 seconds)
- Reference number generation
- Success page redirect with parameters

### Responsive Design
- Mobile-first approach
- Adaptive layouts for different screen sizes
- Touch-friendly controls
- Material UI's responsive grid system

## Customization

### Adding New Steps
1. Create a new step component in `src/components/`
2. Add validation schema in `src/lib/validation.ts`
3. Update the steps array in `FormNavigation.tsx`
4. Add the step to `MultiStepForm.tsx` render logic

### Modifying Validation
Edit the schemas in `src/lib/validation.ts` to change validation rules, error messages, or add new fields.

### Styling
Customize the Material UI theme in `src/lib/theme.ts` to change colors, typography, and component styles.

## Production Deployment

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Start production server**:
   ```bash
   npm run start
   ```

3. **Deploy**: The application can be deployed to any platform that supports Next.js (Vercel, Netlify, AWS, etc.)

## Future Enhancements

- Database integration for persistent storage
- Email notifications for form submissions
- File upload functionality for attachments
- Admin dashboard for managing submissions
- Status tracking with reference numbers
- Multi-language support
- Advanced analytics and reporting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or issues, please open an issue on the repository or contact the development team.

---

**Built  using Next.js, TypeScript, and Material UI**
